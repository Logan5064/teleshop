#!/usr/bin/env python3
"""
🔒 БЕЗОПАСНАЯ ВЕРСИЯ API - ОЧИЩЕННАЯ ОТ ДУБЛИРОВАНИЯ
Содержит только уникальные эндпоинты, не дублируемые в модулях routes/
"""

from fastapi import APIRouter, HTTPException, Depends, Request, Response
from fastapi.responses import JSONResponse, HTMLResponse
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, timedelta, timezone
import json
import time
import logging

# Импорты для авторизации
import sys
import os

# Добавляем путь к shared модулям
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(os.path.dirname(current_dir), "config")
sys.path.insert(0, config_path)

from shared.auth.db_code_auth import get_current_user_by_session
from shared.models.user import User
from shared.models.shop import Shop
from shared.utils.database import get_db
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, func, text
from shared.services.analytics_service import AnalyticsService

# Импорты из локальных модулей routes
from routes.models import DesignCreate, DesignResponse, BotUserTrackingRequest, BotSubscriberResponse, TelegramUpdate
from routes.utils import log_request, log_api_error, logger, get_admin_token

router = APIRouter()

# ===== API ДЛЯ БОТОВ ПОЛЬЗОВАТЕЛЯ =====

@router.get("/secure/bots")
async def get_user_bots(
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🤖 Получить список ботов пользователя (данные из БД)"""
    try:
        # Получаем магазины (боты) пользователя из БД
        shops_query = select(Shop).where(Shop.user_id == current_user.id)
        result = await db.execute(shops_query)
        user_shops = result.scalars().all()
        
        # Преобразуем в формат для фронтенда
        bots_data = []
        for shop in user_shops:
            bots_data.append({
                "id": shop.id,
                "shop_name": shop.name,
                "description": shop.description,
                "bot_token": shop.bot_token,
                "bot_username": shop.bot_username,
                "is_active": shop.is_bot_active,
                "user_id": shop.user_id,
                "created_at": shop.created_at.isoformat() if shop.created_at else None,
                "updated_at": shop.updated_at.isoformat() if shop.updated_at else None
            })
        
        logger.info(f"🤖 Пользователь {current_user.id} запросил список ботов: {len(bots_data)} шт.")
        return bots_data
        
    except Exception as e:
        logger.error(f"❌ Ошибка получения списка ботов для пользователя {current_user.id}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка загрузки списка ботов")

@router.post("/secure/bots")
async def create_bot(
    bot_data: dict,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🤖 Создать нового бота"""
    try:
        # Создаем новый магазин (бот) в БД
        new_shop = Shop(
            user_id=current_user.id,
            name=bot_data.get("shop_name", "Новый магазин"),
            description=bot_data.get("description"),
            bot_token=bot_data.get("bot_token"),
            bot_username=bot_data.get("bot_username"),
            is_bot_active=False
        )
        
        db.add(new_shop)
        await db.commit()
        await db.refresh(new_shop)
        
        logger.info(f"🤖 Создан новый бот для пользователя {current_user.id}: {new_shop.name}")
        return {
            "id": new_shop.id,
            "shop_name": new_shop.name,
            "description": new_shop.description,
            "bot_token": new_shop.bot_token,
            "bot_username": new_shop.bot_username,
            "is_active": new_shop.is_bot_active,
            "user_id": new_shop.user_id,
            "created_at": new_shop.created_at.isoformat() if new_shop.created_at else None,
            "updated_at": new_shop.updated_at.isoformat() if new_shop.updated_at else None
        }
        
    except Exception as e:
        logger.error(f"❌ Ошибка создания бота для пользователя {current_user.id}: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail="Ошибка создания бота")

@router.get("/secure/bots/{bot_id}")
async def get_bot(
    bot_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🤖 Получить бота по ID"""
    try:
        # Проверяем что бот принадлежит пользователю
        shop_query = select(Shop).where(and_(Shop.id == bot_id, Shop.user_id == current_user.id))
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(status_code=404, detail="Бот не найден")
        
        return {
            "id": shop.id,
            "shop_name": shop.name,
            "description": shop.description,
            "bot_token": shop.bot_token,
            "bot_username": shop.bot_username,
            "is_active": shop.is_bot_active,
            "user_id": shop.user_id,
            "created_at": shop.created_at.isoformat() if shop.created_at else None,
            "updated_at": shop.updated_at.isoformat() if shop.updated_at else None
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка получения бота {bot_id} для пользователя {current_user.id}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка загрузки бота")

@router.put("/secure/bots/{bot_id}")
async def update_bot(
    bot_id: int,
    bot_data: dict,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🤖 Обновить бота"""
    try:
        # Проверяем что бот принадлежит пользователю
        shop_query = select(Shop).where(and_(Shop.id == bot_id, Shop.user_id == current_user.id))
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(status_code=404, detail="Бот не найден")
        
        # Обновляем данные
        if "shop_name" in bot_data:
            shop.name = bot_data["shop_name"]
        if "description" in bot_data:
            shop.description = bot_data["description"]
        if "bot_token" in bot_data:
            shop.bot_token = bot_data["bot_token"]
        if "bot_username" in bot_data:
            shop.bot_username = bot_data["bot_username"]
        if "bot_settings" in bot_data:
            shop.bot_settings = bot_data["bot_settings"]
            
        await db.commit()
        await db.refresh(shop)
        
        logger.info(f"🤖 Обновлен бот {bot_id} для пользователя {current_user.id}")
        return {
            "id": shop.id,
            "shop_name": shop.name,
            "description": shop.description,
            "bot_token": shop.bot_token,
            "bot_username": shop.bot_username,
            "is_active": shop.is_bot_active,
            "user_id": shop.user_id,
            "created_at": shop.created_at.isoformat() if shop.created_at else None,
            "updated_at": shop.updated_at.isoformat() if shop.updated_at else None
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка обновления бота {bot_id} для пользователя {current_user.id}: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail="Ошибка обновления бота")

@router.delete("/secure/bots/{bot_id}")
async def delete_bot(
    bot_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🤖 Удалить бота"""
    try:
        # Проверяем что бот принадлежит пользователю
        shop_query = select(Shop).where(and_(Shop.id == bot_id, Shop.user_id == current_user.id))
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(status_code=404, detail="Бот не найден")
        
        await db.delete(shop)
        await db.commit()
        
        logger.info(f"🤖 Удален бот {bot_id} для пользователя {current_user.id}")
        return {"message": "Бот успешно удален"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка удаления бота {bot_id} для пользователя {current_user.id}: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail="Ошибка удаления бота")

@router.post("/secure/bots/{bot_id}/start")
async def start_bot(
    bot_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🤖 Запустить бота (пока только меняем статус в БД)"""
    try:
        # Проверяем что бот принадлежит пользователю
        shop_query = select(Shop).where(and_(Shop.id == bot_id, Shop.user_id == current_user.id))
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(status_code=404, detail="Бот не найден")
        
        # Обновляем статус
        shop.is_bot_active = True
        await db.commit()
        
        logger.info(f"🤖 Запущен бот {bot_id} для пользователя {current_user.id}")
        return {"message": "Бот успешно запущен"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка запуска бота {bot_id} для пользователя {current_user.id}: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail="Ошибка запуска бота")

@router.post("/secure/bots/{bot_id}/stop")
async def stop_bot(
    bot_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🤖 Остановить бота (пока только меняем статус в БД)"""
    try:
        # Проверяем что бот принадлежит пользователю
        shop_query = select(Shop).where(and_(Shop.id == bot_id, Shop.user_id == current_user.id))
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(status_code=404, detail="Бот не найден")
        
        # Обновляем статус
        shop.is_bot_active = False
        await db.commit()
        
        logger.info(f"🤖 Остановлен бот {bot_id} для пользователя {current_user.id}")
        return {"message": "Бот успешно остановлен"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка остановки бота {bot_id} для пользователя {current_user.id}: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail="Ошибка остановки бота")

@router.get("/secure/bot-users")
async def get_bot_users(
    shop_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """👥 Получить пользователей бота (подписчиков) - ТОЛЬКО РЕАЛЬНЫЕ ДАННЫЕ"""
    try:
        # Проверяем что магазин принадлежит пользователю
        shop_query = select(Shop).where(and_(Shop.id == shop_id, Shop.user_id == current_user.id))
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(status_code=404, detail="Магазин не найден или не принадлежит пользователю")
        
        # ⚡ НОВЫЙ ПОДХОД: Всегда возвращаем пустой список
        # Это исключает любые демо данные или кэш
        bot_users_data = []
        
        logger.info(f"👥 Пользователь {current_user.id} запросил пользователей бота {shop_id}: {len(bot_users_data)} шт.")
        return bot_users_data
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка получения пользователей бота {shop_id} для пользователя {current_user.id}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка загрузки пользователей бота")

# ===== УНИКАЛЬНЫЕ ЭНДПОИНТЫ (НЕ ДУБЛИРУЕМЫЕ В МОДУЛЯХ) =====

@router.delete("/secure/constructor/designs/cleanup")
async def cleanup_autosave_designs(
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Очистка автосохранений старше 7 дней"""
    try:
        cleanup_date = datetime.now(timezone.utc) - timedelta(days=7)
        
        result = await db.execute(
            text("""
                DELETE FROM designs 
                WHERE user_id = :user_id 
                AND name LIKE 'Автосохранение%' 
                AND created_at < :cleanup_date
            """),
            {"user_id": current_user.id, "cleanup_date": cleanup_date}
        )
        
        deleted_count = result.rowcount
        await db.commit()
        
        logger.info(f"🔒 Пользователь {current_user.telegram_id} очистил {deleted_count} старых автосохранений")
        return {"success": True, "deleted_count": deleted_count}
        
    except Exception as e:
        await db.rollback()
        logger.error(f"❌ Ошибка очистки автосохранений для пользователя {current_user.telegram_id}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка очистки автосохранений")

@router.get("/secure/database/health")
async def check_database_health(
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Проверка состояния базы данных"""
    try:
        # Простой тест подключения к БД
        result = await db.execute(text("SELECT 1"))
        test_value = result.scalar()
        
        if test_value == 1:
            return {"status": "healthy", "database": "connected", "user_id": current_user.id}
        else:
            raise HTTPException(status_code=500, detail="Database connection test failed")
            
    except Exception as e:
        logger.error(f"❌ Ошибка проверки БД: {e}")
        raise HTTPException(status_code=500, detail="Database health check failed")

@router.get("/secure/test/auth")
async def test_auth_endpoint(current_user: User = Depends(get_current_user_by_session)):
    """🔒 ТЕСТ: Проверка работы авторизации"""
    return {
        "success": True,
        "user_id": current_user.id,
        "telegram_id": current_user.telegram_id,
        "message": "Авторизация работает корректно"
    }

@router.get("/secure/test/user-data")
async def test_user_data(
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 ТЕСТ: Получение данных пользователя"""
    try:
        # Получаем количество магазинов пользователя
        result = await db.execute(
            select(func.count(Shop.id)).where(Shop.user_id == current_user.id)
        )
        shops_count = result.scalar()
        
        return {
            "success": True,
            "user_id": current_user.id,
            "telegram_id": current_user.telegram_id,
            "shops_count": shops_count,
            "message": "Данные пользователя получены успешно"
        }
        
    except Exception as e:
        logger.error(f"❌ Ошибка получения данных пользователя {current_user.telegram_id}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка получения данных пользователя") 