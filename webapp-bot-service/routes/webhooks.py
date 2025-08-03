"""
API Routes для Telegram Webhooks
Обработка входящих обновлений от Telegram
"""

from fastapi import APIRouter, HTTPException, Request
from typing import Dict, Any
import logging

from services.bot_service import BotService

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/webhook/{shop_id}")
async def telegram_webhook(
    shop_id: int,
    request: Request
):
    """
    Обработка Telegram webhook для конкретного бота
    Перенаправляет обновления в соответствующий экземпляр бота
    """
    try:
        # Получаем raw данные для отладки
        raw_body = await request.body()
        logger.debug(f"📨 Raw webhook body для магазина {shop_id}: {raw_body}")
        
        # Парсим JSON из raw данных
        try:
            import json
            update_data = json.loads(raw_body.decode('utf-8'))
        except Exception as json_error:
            logger.error(f"❌ Ошибка парсинга JSON для магазина {shop_id}: {json_error}")
            logger.error(f"Raw body: {raw_body.decode('utf-8', errors='ignore')}")
            raise HTTPException(status_code=400, detail=f"Invalid JSON: {json_error}")
        
        logger.debug(f"📨 Получен webhook для магазина {shop_id}: {update_data}")
        
        # Получаем сервис ботов
        bot_service = BotService(None)  # БД не нужна для обработки webhook
        
        # Обрабатываем обновление через соответствующий бот
        result = await bot_service.process_telegram_update(shop_id, update_data)
        
        if result:
            logger.info(f"✅ Webhook для магазина {shop_id} обработан успешно")
            return {"status": "ok"}
        else:
            logger.warning(f"⚠️ Бот для магазина {shop_id} не найден или не активен")
            raise HTTPException(status_code=404, detail=f"Bot for shop {shop_id} not found")
            
    except Exception as e:
        logger.error(f"❌ Ошибка обработки webhook для магазина {shop_id}: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/webhook/{shop_id}/info")
async def webhook_info(shop_id: int):
    """
    Получить информацию о webhook для бота
    """
    try:
        bot_service = BotService(None)
        info = await bot_service.get_webhook_info(shop_id)
        
        return {
            "shop_id": shop_id,
            "webhook_url": f"/telegram/webhook/{shop_id}",
            "bot_info": info
        }
        
    except Exception as e:
        logger.error(f"❌ Ошибка получения информации о webhook для магазина {shop_id}: {e}")
        raise HTTPException(status_code=500, detail=str(e)) 