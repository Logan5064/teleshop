"""
📊 Роуты аналитики TeleShop Constructor
Выделены из secure_api.py для модульности
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text

# Импорты shared модулей
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(os.path.dirname(os.path.dirname(current_dir)), "config")
sys.path.insert(0, config_path)

from shared.auth.db_code_auth import get_current_user_by_session
from shared.models.user import User
from shared.utils.database import get_db
from shared.services.analytics_service import AnalyticsService

# Локальные импорты
from .models import BotUserTrackingRequest, BotSubscriberResponse
from .utils import log_request

router = APIRouter()

@router.post("/secure/analytics/track-user")
async def track_bot_user(
    tracking_data: BotUserTrackingRequest,
    request: Request,
    current_user: User = Depends(get_current_user_by_session)
):
    """📊 Отследить пользователя бота"""
    try:
        # Получаем IP если не передан
        ip_address = tracking_data.ip_address or request.client.host
        
        # Отслеживаем пользователя
        user_data = await AnalyticsService.track_bot_user(
            shop_id=1,  # TODO: получать shop_id из данных пользователя
            telegram_id=tracking_data.telegram_id,
            username=tracking_data.username,
            first_name=tracking_data.first_name,
            last_name=tracking_data.last_name,
            ip_address=ip_address,
            user_agent=tracking_data.user_agent or request.headers.get("user-agent")
        )
        
        return {
            "success": True,
            "message": "Пользователь отслежен",
            "data": user_data
        }
        
    except Exception as e:
        print(f"❌ Ошибка отслеживания пользователя: {e}")
        raise HTTPException(status_code=500, detail="Ошибка отслеживания")

@router.get("/secure/analytics/dashboard")
async def get_user_analytics(
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Аналитика ТОЛЬКО для текущего пользователя"""
    try:
        # Получаем статистику пользователя из БД
        
        # Количество магазинов/ботов
        bots_query = text("SELECT COUNT(*) FROM shops WHERE user_id = :user_id")
        result = await db.execute(bots_query, {"user_id": current_user.id})
        total_bots = result.scalar() or 0
        
        # Количество активных ботов
        active_bots_query = text("SELECT COUNT(*) FROM shops WHERE user_id = :user_id AND is_bot_active = true")
        result = await db.execute(active_bots_query, {"user_id": current_user.id})
        active_bots = result.scalar() or 0
        
        # Количество дизайнов
        designs_query = text("SELECT COUNT(*) FROM designs WHERE user_id = :user_id")
        result = await db.execute(designs_query, {"user_id": current_user.id})
        total_designs = result.scalar() or 0
        
        # Количество товаров
        products_query = text("""
            SELECT COUNT(*) FROM products p 
            JOIN shops s ON p.shop_id = s.id 
            WHERE s.user_id = :user_id
        """)
        result = await db.execute(products_query, {"user_id": current_user.id})
        total_products = result.scalar() or 0
        
        # Количество заказов
        orders_query = text("""
            SELECT COUNT(*) FROM orders o 
            JOIN shops s ON o.shop_id = s.id 
            WHERE s.user_id = :user_id
        """)
        result = await db.execute(orders_query, {"user_id": current_user.id})
        total_orders = result.scalar() or 0
        
        return {
            "total_bots": total_bots,
            "active_bots": active_bots,
            "total_designs": total_designs,
            "total_products": total_products,
            "total_orders": total_orders,
            "user_id": current_user.id,
            "telegram_id": current_user.telegram_id
        }
        
    except Exception as e:
        print(f"❌ Ошибка получения аналитики: {e}")
        return {
            "total_bots": 0,
            "active_bots": 0,
            "total_designs": 0,
            "total_products": 0,
            "total_orders": 0,
            "user_id": current_user.id,
            "telegram_id": current_user.telegram_id
        } 

@router.get("/secure/analytics")
async def get_shop_analytics(
    shop_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Аналитика для конкретного магазина"""
    try:
        from datetime import datetime
        
        # Проверяем что магазин принадлежит пользователю
        shop_query = text("SELECT id FROM shops WHERE id = :shop_id AND user_id = :user_id")
        result = await db.execute(shop_query, {"shop_id": shop_id, "user_id": current_user.id})
        shop = result.fetchone()
        
        if not shop:
            return {
                "error": "Магазин не найден или не принадлежит пользователю",
                "shop_id": shop_id,
                "total_orders": 0,
                "total_revenue": 0.0,
                "total_customers": 0,
                "active_products": 0,
                "orders_today": 0,
                "revenue_today": 0.0,
                "last_updated": datetime.now().isoformat()
            }
        
        # Получаем статистику для конкретного магазина
        
        # Количество товаров в магазине (активных)
        products_query = text("SELECT COUNT(*) FROM products WHERE shop_id = :shop_id AND is_available = true")
        result = await db.execute(products_query, {"shop_id": shop_id})
        active_products = result.scalar() or 0
        
        # Общее количество заказов
        orders_query = text("SELECT COUNT(*) FROM orders WHERE shop_id = :shop_id")
        result = await db.execute(orders_query, {"shop_id": shop_id})
        total_orders = result.scalar() or 0
        
        # Заказы за сегодня
        orders_today_query = text("""
            SELECT COUNT(*) FROM orders 
            WHERE shop_id = :shop_id 
            AND DATE(created_at) = CURRENT_DATE
        """)
        result = await db.execute(orders_today_query, {"shop_id": shop_id})
        orders_today = result.scalar() or 0
        
        # Количество клиентов (подписчиков бота)
        customers_query = text("SELECT COUNT(*) FROM bot_subscribers WHERE shop_id = :shop_id AND is_active = true")
        result = await db.execute(customers_query, {"shop_id": shop_id})
        total_customers = result.scalar() or 0
        
        # Общая выручка (завершенные заказы)
        revenue_query = text("SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE shop_id = :shop_id AND status = 'completed'")
        result = await db.execute(revenue_query, {"shop_id": shop_id})
        total_revenue = float(result.scalar() or 0)
        
        # Выручка за сегодня
        revenue_today_query = text("""
            SELECT COALESCE(SUM(total_amount), 0) FROM orders 
            WHERE shop_id = :shop_id 
            AND status = 'completed'
            AND DATE(created_at) = CURRENT_DATE
        """)
        result = await db.execute(revenue_today_query, {"shop_id": shop_id})
        revenue_today = float(result.scalar() or 0)
        
        # Время последнего обновления
        last_updated = datetime.now().isoformat()
        
        return {
            "shop_id": shop_id,
            "total_orders": total_orders,
            "total_revenue": total_revenue,
            "total_customers": total_customers,
            "active_products": active_products,
            "orders_today": orders_today,
            "revenue_today": revenue_today,
            "last_updated": last_updated
        }
        
    except Exception as e:
        print(f"❌ Ошибка получения аналитики магазина {shop_id}: {e}")
        from datetime import datetime
        return {
            "error": f"Ошибка получения аналитики: {str(e)}",
            "shop_id": shop_id,
            "total_orders": 0,
            "total_revenue": 0.0,
            "total_customers": 0,
            "active_products": 0,
            "orders_today": 0,
            "revenue_today": 0.0,
            "last_updated": datetime.now().isoformat()
        } 

@router.get("/secure/bot-users")
async def get_bot_users(
    shop_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """👥 Получить пользователей бота по shop_id"""
    try:
        log_request(request, f"bot_users_request:shop_id:{shop_id}")
        
        # Проверяем что магазин принадлежит пользователю
        shop_query = text("SELECT id FROM shops WHERE id = :shop_id AND user_id = :user_id")
        result = await db.execute(shop_query, {"shop_id": shop_id, "user_id": current_user.id})
        shop = result.fetchone()
        
        if not shop:
            raise HTTPException(status_code=404, detail="Магазин не найден или не принадлежит пользователю")
        
        # TODO: Когда будет реальная интеграция с ботами, заменить на:
        # users_query = text("SELECT * FROM bot_users WHERE shop_id = :shop_id ORDER BY first_seen DESC")
        # result = await db.execute(users_query, {"shop_id": shop_id})
        # users = result.fetchall()
        
        # Пока возвращаем мок данные для тестирования интерфейса
        from datetime import datetime, timedelta
        
        mock_users = [
            {
                "id": 1,
                "shop_id": shop_id,
                "telegram_user_id": "123456789",
                "username": "john_doe",
                "first_name": "Иван",
                "last_name": "Петров",
                "language_code": "ru",
                "is_active": True,
                "is_blocked": False,
                "first_seen": (datetime.now() - timedelta(days=7)).isoformat(),
                "last_interaction": (datetime.now() - timedelta(hours=2)).isoformat(),
                "source": "telegram",
                "updated_at": datetime.now().isoformat()
            },
            {
                "id": 2,
                "shop_id": shop_id,
                "telegram_user_id": "987654321", 
                "username": "maria_shop",
                "first_name": "Мария",
                "last_name": "Сидорова",
                "language_code": "ru",
                "is_active": True,
                "is_blocked": False,
                "first_seen": (datetime.now() - timedelta(days=3)).isoformat(),
                "last_interaction": (datetime.now() - timedelta(minutes=30)).isoformat(),
                "source": "telegram",
                "updated_at": datetime.now().isoformat()
            },
            {
                "id": 3,
                "shop_id": shop_id,
                "telegram_user_id": "555666777",
                "username": None,
                "first_name": "Александр",
                "last_name": None,
                "language_code": "ru",
                "is_active": False,
                "is_blocked": True,
                "first_seen": (datetime.now() - timedelta(days=10)).isoformat(),
                "last_interaction": (datetime.now() - timedelta(days=8)).isoformat(),
                "source": "telegram",
                "updated_at": datetime.now().isoformat()
            },
            {
                "id": 4,
                "shop_id": shop_id,
                "telegram_user_id": "111222333",
                "username": "elena_buyer",
                "first_name": "Елена",
                "last_name": "Козлова",
                "language_code": "ru",
                "is_active": True,
                "is_blocked": False,
                "first_seen": (datetime.now() - timedelta(days=1)).isoformat(),
                "last_interaction": (datetime.now() - timedelta(hours=6)).isoformat(),
                "source": "telegram",
                "updated_at": datetime.now().isoformat()
            }
        ]
        
        print(f"✅ Возвращаем {len(mock_users)} пользователей для магазина {shop_id}")
        return mock_users
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Ошибка получения пользователей бота shop_id={shop_id}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка получения пользователей")