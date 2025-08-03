"""
Сервис управления ботами
Интеграция с BotManager и обработка операций
"""

import logging
from typing import Dict, List, Optional, Any
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException

from services.core_api_client import core_api_client
from models.bot import BotStatusResponse, BotStatsResponse, BotHealthResponse

logger = logging.getLogger(__name__)

class BotService:
    """Сервис управления ботами"""
    
    def __init__(self, db: Optional[AsyncSession]):
        self.db = db
    
    def _get_bot_manager(self):
        """Получить BotManager из глобального состояния"""
        try:
            from main import get_bot_manager
            return get_bot_manager()
        except Exception as e:
            logger.error(f"❌ Не удалось получить BotManager: {e}")
            return None
    
    async def get_bot_status(self, shop_id: int) -> BotStatusResponse:
        """Получить статус бота для магазина"""
        try:
            # Проверяем активность магазина через Core API
            is_shop_active = await core_api_client.validate_shop_active(shop_id)
            if not is_shop_active:
                return BotStatusResponse(
                    shop_id=shop_id,
                    is_active=False,
                    status="inactive_shop",
                    error_message="Shop is not active"
                )
            
            # Получаем статус из BotManager
            bot_manager = self._get_bot_manager()
            if bot_manager:
                bot_instance = bot_manager.get_bot(shop_id)
                if bot_instance:
                    return BotStatusResponse(
                        shop_id=shop_id,
                        is_active=bot_instance.is_running,
                        bot_username=bot_instance.username,
                        bot_token_preview=bot_instance.token[:10] + "..." if bot_instance.token else None,
                        status="running" if bot_instance.is_running else "stopped",
                        last_activity=bot_instance.last_activity
                    )
            
            # Если бот не найден в BotManager
            return BotStatusResponse(
                shop_id=shop_id,
                is_active=False,
                status="not_running",
                error_message="Bot not found in manager"
            )
            
        except Exception as e:
            logger.error(f"❌ Ошибка получения статуса бота {shop_id}: {e}")
            raise
    
    async def start_bot(self, shop_id: int) -> Dict[str, Any]:
        """Запустить бота для магазина"""
        try:
            # Получаем конфигурацию бота через Core API
            bot_config = await core_api_client.get_bot_config(shop_id)
            
            # Запуск через BotManager
            bot_manager = self._get_bot_manager()
            if bot_manager:
                result = await bot_manager.start_bot(
                    bot_config.get("bot_token"), 
                    shop_id
                )
                
                if result:
                    logger.info(f"✅ Бот для магазина {shop_id} запущен")
                    return {
                        "status": "success",
                        "message": f"Bot for shop {shop_id} started successfully",
                        "shop_id": shop_id
                    }
                else:
                    raise Exception("Failed to start bot")
            else:
                raise Exception("BotManager not available")
            
        except Exception as e:
            logger.error(f"❌ Ошибка запуска бота {shop_id}: {e}")
            raise
    
    async def stop_bot(self, shop_id: int) -> Dict[str, Any]:
        """Остановить бота для магазина"""
        try:
            # Остановка через BotManager
            bot_manager = self._get_bot_manager()
            if bot_manager:
                result = await bot_manager.stop_bot(shop_id)
                
                logger.info(f"🛑 Бот для магазина {shop_id} остановлен")
                return {
                    "status": "success",
                    "message": f"Bot for shop {shop_id} stopped successfully",
                    "shop_id": shop_id
                }
            else:
                raise Exception("BotManager not available")
            
        except Exception as e:
            logger.error(f"❌ Ошибка остановки бота {shop_id}: {e}")
            raise
    
    async def get_all_bots_health(self) -> BotHealthResponse:
        """Проверить состояние всех активных ботов"""
        try:
            bot_manager = self._get_bot_manager()
            if bot_manager:
                all_bots = bot_manager.get_all_bots()
                total_bots = len(all_bots)
                healthy_bots = sum(1 for bot in all_bots.values() if bot.is_running)
                unhealthy_bots = total_bots - healthy_bots
                
                status = "healthy" if unhealthy_bots == 0 else "degraded" if healthy_bots > 0 else "unhealthy"
                
                return BotHealthResponse(
                    status=status,
                    total_bots=total_bots,
                    healthy_bots=healthy_bots,
                    unhealthy_bots=unhealthy_bots,
                    issues=[] if unhealthy_bots == 0 else [f"{unhealthy_bots} bots not running"]
                )
            else:
                return BotHealthResponse(
                    status="unhealthy",
                    total_bots=0,
                    healthy_bots=0,
                    unhealthy_bots=0,
                    issues=["BotManager not available"]
                )
            
        except Exception as e:
            logger.error(f"❌ Ошибка проверки состояния ботов: {e}")
            raise
    
    async def get_bots_stats(self) -> BotStatsResponse:
        """Получить статистику всех ботов"""
        try:
            bot_manager = self._get_bot_manager()
            if bot_manager:
                all_bots = bot_manager.get_all_bots()
                
                bots_list = []
                active_bots = 0
                inactive_bots = 0
                error_bots = 0
                
                for shop_id, bot_instance in all_bots.items():
                    if bot_instance.is_running:
                        active_bots += 1
                        status = "running"
                    else:
                        inactive_bots += 1
                        status = "stopped"
                    
                    bots_list.append(BotStatusResponse(
                        shop_id=shop_id,
                        is_active=bot_instance.is_running,
                        bot_username=bot_instance.username,
                        bot_token_preview=bot_instance.token[:10] + "..." if bot_instance.token else None,
                        status=status,
                        last_activity=bot_instance.last_activity
                    ))
                
                return BotStatsResponse(
                    total_bots=len(all_bots),
                    active_bots=active_bots,
                    inactive_bots=inactive_bots,
                    error_bots=error_bots,
                    bots=bots_list
                )
            else:
                return BotStatsResponse(
                    total_bots=0,
                    active_bots=0,
                    inactive_bots=0,
                    error_bots=0,
                    bots=[]
                )
            
        except Exception as e:
            logger.error(f"❌ Ошибка получения статистики ботов: {e}")
            raise
    
    async def process_telegram_update(self, shop_id: int, update_data: Dict[str, Any]) -> bool:
        """Обработать Telegram обновление через соответствующий бот"""
        try:
            bot_manager = self._get_bot_manager()
            if bot_manager:
                bot_instance = bot_manager.get_bot(shop_id)
                if bot_instance:
                    await bot_instance.process_update(update_data)
                    return True
            
            logger.warning(f"⚠️ Бот для магазина {shop_id} не найден")
            return False
            
        except Exception as e:
            logger.error(f"❌ Ошибка обработки обновления для бота {shop_id}: {e}")
            return False
    
    async def get_webhook_info(self, shop_id: int) -> Dict[str, Any]:
        """Получить информацию о webhook для бота"""
        try:
            bot_manager = self._get_bot_manager()
            if bot_manager:
                bot_instance = bot_manager.get_bot(shop_id)
                if bot_instance:
                    return {
                        "shop_id": shop_id,
                        "webhook_configured": True,
                        "webhook_url": f"/telegram/webhook/{shop_id}",
                        "status": "active",
                        "bot_username": bot_instance.username
                    }
            
            return {
                "shop_id": shop_id,
                "webhook_configured": False,
                "webhook_url": f"/telegram/webhook/{shop_id}",
                "status": "inactive"
            }
            
        except Exception as e:
            logger.error(f"❌ Ошибка получения информации о webhook {shop_id}: {e}")
            raise

    async def update_bot_settings(self, bot_id: int, update_data: Dict[str, Any], user_id: int) -> Dict[str, Any]:
        """Обновить настройки бота в базе данных"""
        try:
            from models.shop import Shop
            from sqlalchemy import select, update
            
            logger.info(f"🔧 Обновление настроек бота {bot_id} для пользователя {user_id}")
            
            # Проверяем, что бот принадлежит пользователю
            stmt = select(Shop).where(Shop.id == bot_id, Shop.user_id == user_id)
            result = await self.db.execute(stmt)
            shop = result.scalar_one_or_none()
            
            if not shop:
                raise HTTPException(status_code=404, detail="Бот не найден или не принадлежит пользователю")
            
            # Обновляем настройки
            update_stmt = update(Shop).where(Shop.id == bot_id).values(**update_data)
            await self.db.execute(update_stmt)
            await self.db.commit()
            
            logger.info(f"✅ Настройки бота {bot_id} успешно обновлены в БД")
            
            # Возвращаем обновленные данные
            await self.db.refresh(shop)
            return {
                "id": shop.id,
                "name": shop.name,
                "bot_settings": shop.bot_settings,
                "updated_at": shop.updated_at.isoformat() if shop.updated_at else None
            }
            
        except Exception as e:
            logger.error(f"❌ Ошибка обновления настроек бота {bot_id}: {e}")
            await self.db.rollback()
            raise 