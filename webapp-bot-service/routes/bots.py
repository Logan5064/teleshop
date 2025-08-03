"""
API Routes для управления ботами
С аутентификацией через Core API middleware
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Dict, Any
import logging

from config.database import get_async_session
from services.bot_service import BotService
from models.bot import BotStatusResponse, BotStatsResponse
from middleware.auth_middleware import get_current_user_dependency

router = APIRouter()
logger = logging.getLogger(__name__)

# === НОВЫЕ РОУТЫ ДЛЯ СОВМЕСТИМОСТИ С ФРОНТЕНДОМ ===

@router.get("", response_model=List[Dict[str, Any]])
async def get_all_bots(
    request: Request,
    current_user: Dict[str, Any] = Depends(get_current_user_dependency),
    db: AsyncSession = Depends(get_async_session)
):
    """Получить все боты пользователя (совместимость с /secure/bots)"""
    try:
        user_id = current_user.get("user_id")
        logger.info(f"🔄 Запрос всех ботов для пользователя {user_id}")
        
        # Пока используем mock данные но с проверкой авторизации
        # TODO: Заменить на реальные данные из БД
        
        mock_bots = [
            {
                "id": 4,
                "shop_name": "Тестовый магазин 1",
                "description": "Описание тестового магазина",
                "bot_token": "7655803759:AAFcBYMRslC7_9er8C0yjydqgeYroKtSIyM",
                "bot_username": "@test_shop_bot",
                "is_active": True,
                "user_id": user_id,
                "created_at": "2025-01-15T10:00:00Z",
                "updated_at": "2025-01-21T17:00:00Z",
                "status": "running",
                "uptime": 86400
            },
            {
                "id": 6,
                "shop_name": "Тестовый магазин 2", 
                "description": "Второй тестовый магазин",
                "bot_token": "7775308818:AAGIecsgPyx583pzzkpdjMpFg4U7gR1brU4",
                "bot_username": "@amerikosia_bot",
                "is_active": True,
                "user_id": user_id,
                "created_at": "2025-01-10T15:30:00Z",
                "updated_at": "2025-01-21T17:00:00Z", 
                "status": "running",
                "uptime": 172800
            },
            {
                "id": 7,
                "shop_name": "Тестовый бот Telegram Test", 
                "description": "Бот из тестовой среды Telegram для проверки шаблонов",
                "bot_token": "2200973945:AAFze3cxk8YSmpJQAorsKdrUVcqwUw3Bldc",
                "bot_username": "@tessttst_bot",
                "is_active": True,
                "user_id": user_id,
                "created_at": "2025-01-26T14:30:00Z",
                "updated_at": "2025-01-26T14:30:00Z", 
                "status": "stopped",
                "uptime": 0
            }
        ]
        
        logger.info(f"✅ Возвращаем {len(mock_bots)} ботов для пользователя {user_id}")
        return mock_bots
        
    except Exception as e:
        logger.error(f"❌ Ошибка получения списка ботов: {e}")
        raise HTTPException(status_code=500, detail="Ошибка получения списка ботов")

@router.post("/{bot_id}/start")
async def start_bot(
    bot_id: int,
    request: Request,
    current_user: Dict[str, Any] = Depends(get_current_user_dependency),
    db: AsyncSession = Depends(get_async_session)
):
    """Запустить бота (совместимость с /secure/bots/{id}/start)"""
    try:
        user_id = current_user.get("user_id")
        logger.info(f"🚀 Пользователь {user_id} запускает бота {bot_id}")
        bot_service = BotService(db)
        await bot_service.start_bot(bot_id)
        return {"message": f"Бот {bot_id} успешно запущен"}
    except Exception as e:
        logger.error(f"❌ Ошибка запуска бота {bot_id}: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{bot_id}/stop")
async def stop_bot(
    bot_id: int,
    request: Request,
    current_user: Dict[str, Any] = Depends(get_current_user_dependency),
    db: AsyncSession = Depends(get_async_session)
):
    """Остановить бота (совместимость с /secure/bots/{id}/stop)"""
    try:
        user_id = current_user.get("user_id")
        logger.info(f"🛑 Пользователь {user_id} останавливает бота {bot_id}")
        bot_service = BotService(db)
        await bot_service.stop_bot(bot_id)
        return {"message": f"Бот {bot_id} успешно остановлен"}
    except Exception as e:
        logger.error(f"❌ Ошибка остановки бота {bot_id}: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/{bot_id}")
async def update_bot(
    bot_id: int,
    request: Request,
    current_user: Dict[str, Any] = Depends(get_current_user_dependency),
    db: AsyncSession = Depends(get_async_session)
):
    """Обновить настройки бота (совместимость с /secure/bots/{id})"""
    try:
        user_id = current_user.get("user_id")
        update_data = await request.json()
        
        logger.info(f"🔧 Пользователь {user_id} обновляет настройки бота {bot_id}")
        logger.info(f"📝 Данные обновления: {update_data}")
        
        bot_service = BotService(db)
        result = await bot_service.update_bot_settings(bot_id, update_data, user_id)
        
        logger.info(f"✅ Настройки бота {bot_id} успешно обновлены")
        return result
        
    except Exception as e:
        logger.error(f"❌ Ошибка обновления бота {bot_id}: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# === СТАРЫЕ РОУТЫ (ОРИГИНАЛЬНЫЕ) ===

@router.get("/{shop_id}/status", response_model=BotStatusResponse)
async def get_bot_status(
    shop_id: int,
    db: AsyncSession = Depends(get_async_session)
):
    """Получить статус бота для магазина"""
    try:
        bot_service = BotService(db)
        status = await bot_service.get_bot_status(shop_id)
        return status
    except Exception as e:
        logger.error(f"Ошибка получения статуса бота {shop_id}: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/health")
async def get_bots_health(
    db: AsyncSession = Depends(get_async_session)
):
    """Проверить состояние всех активных ботов"""
    try:
        bot_service = BotService(db)
        health = await bot_service.get_all_bots_health()
        return health
    except Exception as e:
        logger.error(f"❌ Ошибка проверки состояния ботов: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/stats", response_model=BotStatsResponse)
async def get_bots_stats(
    db: AsyncSession = Depends(get_async_session)
):
    """Получить статистику всех ботов"""
    try:
        bot_service = BotService(db)
        stats = await bot_service.get_bots_stats()
        return stats
    except Exception as e:
        logger.error(f"❌ Ошибка получения статистики ботов: {e}")
        raise HTTPException(status_code=500, detail=str(e)) 

# === ВРЕМЕННЫЙ ТЕСТОВЫЙ РОУТ ===

@router.get("/test")
async def test_bots_endpoint():
    """Простой тест эндпоинта без сложных импортов"""
    return {
        "status": "success",
        "message": "WebApp-Bot Service API работает!",
        "service": "webapp-bot-service",
        "port": 8001,
        "hot_reload": "active"
    }

# === WEBHOOK ДЛЯ ТЕСТОВОГО БОТА ===

@router.post("/webhook/test")
async def test_bot_webhook(request: Request):
    """Простой webhook для тестового бота"""
    try:
        data = await request.json()
        logger.info(f"🧪 Получен webhook от тестового бота: {data}")
        
        # Простая обработка команды /start
        if "message" in data and "text" in data["message"]:
            text = data["message"]["text"]
            chat_id = data["message"]["chat"]["id"]
            
            if text == "/start":
                # Отправляем ответ через тестовый API
                import aiohttp
                
                url = f"https://api.telegram.org/bot2200973945:AAFze3cxk8YSmpJQAorsKdrUVcqwUw3Bldc/test/sendMessage"
                response_data = {
                    "chat_id": chat_id,
                    "text": "🧪 Привет! Это тестовый бот TeleShop!\n\nТестовый режим активен ✅"
                }
                
                async with aiohttp.ClientSession() as session:
                    async with session.post(url, json=response_data) as response:
                        if response.status == 200:
                            logger.info(f"🧪 Ответ отправлен в тестовый чат {chat_id}")
                        else:
                            logger.error(f"❌ Ошибка отправки в тестовый API: {response.status}")
        
        return {"ok": True}
        
    except Exception as e:
        logger.error(f"❌ Ошибка webhook тестового бота: {e}")
        return {"ok": False} 