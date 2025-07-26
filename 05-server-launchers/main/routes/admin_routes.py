"""
👑 Роуты админской панели TeleShop Constructor
Выделены из secure_api.py для модульности
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

# Импорты shared модулей
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(os.path.dirname(os.path.dirname(current_dir)), "config")
sys.path.insert(0, config_path)

from shared.models.shop import Shop
from shared.utils.database import get_db

# Локальные импорты
from .models import BotCreate, BotResponse
from .utils import get_admin_token

router = APIRouter()

@router.get("/admin/bots", response_model=List[BotResponse])
async def get_all_bots_admin(
    request: Request,
    db: AsyncSession = Depends(get_db)
):
    """👑 АДМИН: Получить ВСЕ боты всех пользователей"""
    # Проверяем админский токен
    admin_token = await get_admin_token(request)
    
    result = await db.execute(select(Shop))
    all_shops = result.scalars().all()
    
    print(f"👑 Админ запросил все боты: {len(all_shops)}")
    
    return [
        BotResponse(
            id=shop.id,
            shop_name=shop.name,
            description=shop.description,
            bot_token=shop.bot_token,
            bot_username=shop.bot_username,
            is_active=shop.is_bot_active,
            user_id=shop.user_id,
            created_at=shop.created_at,
            updated_at=shop.updated_at
        )
        for shop in all_shops
    ]

@router.get("/admin/stats")
async def get_admin_stats(
    admin_token: str = Depends(get_admin_token),
    db: AsyncSession = Depends(get_db)
):
    """👑 АДМИН: Получить общую статистику системы"""
    
    # Считаем общую статистику
    shops_result = await db.execute(select(Shop))
    all_shops = shops_result.scalars().all()
    
    active_bots = len([shop for shop in all_shops if shop.is_bot_active])
    
    stats = {
        "total_bots": len(all_shops),
        "active_bots": active_bots,
        "inactive_bots": len(all_shops) - active_bots,
        "admin_access": True,
        "system_status": "operational"
    }
    
    print(f"👑 Админ запросил системную статистику")
    return stats 