"""
🛍️ Order API Routes для TeleShop Constructor
Модуль для работы с заказами магазинов
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, text
from typing import List
from datetime import datetime, timezone
import logging

# Импорты из shared модулей (сохраняем все пути как в других модулях)
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(os.path.dirname(os.path.dirname(current_dir)), "config")
sys.path.insert(0, config_path)

from shared.auth.db_code_auth import get_current_user_by_session
from shared.models.user import User
from shared.models.shop import Shop
from shared.utils.database import get_db

# Импорты моделей из локального файла
from .models import OrderResponse
from .utils import log_request, log_api_error

# Настройка логирования
logger = logging.getLogger("order_routes")

# Создаем роутер
router = APIRouter()

@router.get("/secure/orders", response_model=List[OrderResponse])
async def get_shop_orders(
    shop_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🛍️ Получить все заказы магазина (бота)"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Проверяем что магазин принадлежит пользователю
        shop_query = select(Shop).where(
            and_(Shop.id == shop_id, Shop.user_id == current_user.id)
        )
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(
                status_code=404,
                detail="Магазин не найден или не принадлежит пользователю"
            )
        
        logger.info(f"🛍️ Запрос заказов для магазина {shop_id} пользователя {current_user.id}")
        
        # Получаем заказы из БД используя SQL запрос  
        orders_query = text("""
            SELECT id, shop_id, user_telegram_id, total_amount, currency, status, 
                   items, customer_name, customer_phone, delivery_address, notes, created_at, updated_at
            FROM orders 
            WHERE shop_id = :shop_id
            ORDER BY created_at DESC
        """)
        
        result = await db.execute(orders_query, {"shop_id": shop_id})
        orders = result.fetchall()
        
        logger.info(f"🛍️ Найдено заказов для магазина {shop_id}: {len(orders)}")
        
        return [
            OrderResponse(
                id=order[0],
                shop_id=order[1],
                customer_telegram_id=order[2],
                total_amount=float(order[3]) if order[3] else 0.0,
                status=order[5] if order[5] else "pending",
                created_at=order[11] if order[11] else datetime.now(timezone.utc),
                updated_at=order[12] if order[12] else datetime.now(timezone.utc)
            )
            for order in orders
        ]
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/orders", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка получения заказов")

@router.get("/secure/orders/{order_id}", response_model=OrderResponse)
async def get_order(
    order_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🛍️ Получить конкретный заказ"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Здесь будет запрос к таблице orders с проверкой принадлежности магазина пользователю
        # Пока возвращаем 404, так как таблица orders не заполнена
        
        logger.info(f"🛍️ Запрос заказа {order_id} для пользователя {current_user.id}")
        
        raise HTTPException(
            status_code=404,
            detail="Заказ не найден"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/orders", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка получения заказа")

@router.put("/secure/orders/{order_id}/status")
async def update_order_status(
    order_id: int,
    status: str,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🛍️ Обновить статус заказа"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Здесь будет логика обновления статуса заказа
        # Пока возвращаем 404, так как таблица orders не заполнена
        
        logger.info(f"🛍️ Обновление статуса заказа {order_id} для пользователя {current_user.id}")
        
        raise HTTPException(
            status_code=404,
            detail="Заказ не найден"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/orders", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка обновления статуса заказа")

@router.get("/secure/orders/stats")
async def get_orders_stats(
    shop_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🛍️ Получить статистику заказов магазина"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Проверяем что магазин принадлежит пользователю
        shop_query = select(Shop).where(
            and_(Shop.id == shop_id, Shop.user_id == current_user.id)
        )
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(
                status_code=404,
                detail="Магазин не найден или не принадлежит пользователю"
            )
        
        logger.info(f"🛍️ Запрос статистики заказов для магазина {shop_id} пользователя {current_user.id}")
        
        # Возвращаем пустую статистику, так как таблица orders не заполнена
        return {
            "total_orders": 0,
            "pending_orders": 0,
            "completed_orders": 0,
            "cancelled_orders": 0,
            "total_revenue": 0.0,
            "orders_today": 0,
            "revenue_today": 0.0,
            "last_updated": datetime.now(timezone.utc).isoformat()
        }
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/orders/stats", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка получения статистики заказов") 