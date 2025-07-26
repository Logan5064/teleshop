"""
HTTP клиент для связи с основным FastAPI сервисом
Получение данных через REST API
"""

import httpx
import logging
from typing import Dict, List, Optional, Any
from datetime import datetime

from config.settings import settings

logger = logging.getLogger(__name__)

class CoreAPIClient:
    """Клиент для обращения к основному FastAPI сервису"""
    
    def __init__(self):
        self.base_url = settings.CORE_API_URL
        self.timeout = settings.CORE_API_TIMEOUT
        self.client = httpx.AsyncClient(
            base_url=self.base_url,
            timeout=self.timeout,
            headers={
                "User-Agent": "WebApp-Bot-Service/1.0",
                "Accept": "application/json"
            }
        )
    
    async def get_design_data(self, shop_id: int) -> Dict[str, Any]:
        """Получить дизайн магазина через публичный endpoint"""
        try:
            # 🌐 ИСПОЛЬЗУЕМ ПУБЛИЧНЫЙ ENDPOINT без авторизации
            response = await self.client.get(f"/public/constructor/design/{shop_id}")
            response.raise_for_status()
            
            design_data = response.json()
            
            logger.info(f"🌐 Публичный дизайн магазина {shop_id}: активен={design_data.get('active', False)}, блоков={len(design_data.get('blocks_data', []))}")
            
            return design_data
            
        except httpx.HTTPError as e:
            logger.error(f"❌ Ошибка получения публичного дизайна магазина {shop_id}: {e}")
            # Возвращаем пустую структуру вместо exception
            return {
                'shop_id': shop_id,
                'active': False,
                'blocks_data': [],
                'theme_color': '#ff6b35',
                'background_color': '#ffffff'
            }
    
    async def get_products(self, shop_id: int, limit: int = 100) -> List[Dict[str, Any]]:
        """Получить товары магазина"""
        try:
            response = await self.client.get(
                f"/products",
                params={"shop_id": shop_id, "limit": limit}
            )
            response.raise_for_status()
            
            data = response.json()
            logger.info(f"🛍️ Получено {len(data)} товаров для магазина {shop_id}")
            return data
            
        except httpx.HTTPError as e:
            logger.error(f"❌ Ошибка получения товаров магазина {shop_id}: {e}")
            raise Exception(f"Failed to get products: {e}")
    

    
    async def get_bot_config(self, shop_id: int) -> Dict[str, Any]:
        """Получить конфигурацию бота для магазина"""
        try:
            response = await self.client.get(f"/bots/{shop_id}/config")
            response.raise_for_status()
            
            data = response.json()
            logger.info(f"🤖 Получена конфигурация бота для магазина {shop_id}")
            return data
            
        except httpx.HTTPError as e:
            logger.error(f"❌ Ошибка получения конфигурации бота {shop_id}: {e}")
            raise Exception(f"Failed to get bot config: {e}")
    
    async def notify_design_change(self, shop_id: int) -> bool:
        """Уведомить основной сервис об изменении дизайна"""
        try:
            response = await self.client.post(
                f"/designs/shop/{shop_id}/changed",
                json={"changed_at": datetime.now().isoformat()}
            )
            response.raise_for_status()
            
            logger.info(f"📢 Уведомление об изменении дизайна магазина {shop_id} отправлено")
            return True
            
        except httpx.HTTPError as e:
            logger.error(f"❌ Ошибка уведомления об изменении дизайна {shop_id}: {e}")
            return False
    
    async def close(self):
        """Закрыть HTTP клиент"""
        await self.client.aclose()
        logger.info("🔌 HTTP клиент для Core API закрыт")

# Глобальный экземпляр клиента
core_api_client = CoreAPIClient() 