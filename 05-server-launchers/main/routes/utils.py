"""
🛠️ Общие утилиты для TeleShop Constructor API
Вынесены из secure_api.py для переиспользования
"""

import logging
import traceback
import time
import httpx
from fastapi import Request
from typing import Optional

# ===== НАСТРОЙКА ЛОГИРОВАНИЯ =====

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger("secure_api")

# ===== ФУНКЦИИ ЛОГИРОВАНИЯ =====

def log_request(request: Request, user_info: str = "unknown"):
    """Логирование входящих запросов"""
    try:
        ip = request.client.host if hasattr(request, 'client') else "unknown"
        user_agent = request.headers.get("User-Agent", "unknown")
        method = request.method
        url = str(request.url)
        
        logger.info(f"🌐 {method} {url} | User: {user_info} | IP: {ip} | UA: {user_agent[:50]}...")
    except Exception as e:
        logger.error(f"❌ Ошибка логирования запроса: {e}")

def log_auth_success(user_id: int, telegram_id: str, session_type: str, request: Request):
    """Логирование успешной авторизации"""
    try:
        ip = request.client.host if hasattr(request, 'client') else "unknown"
        logger.info(f"✅ AUTH SUCCESS | User ID: {user_id} | Telegram: {telegram_id} | Type: {session_type} | IP: {ip}")
    except Exception as e:
        logger.error(f"❌ Ошибка логирования успешной авторизации: {e}")

def log_auth_error(error_type: str, details: str, request: Request):
    """Логирование ошибок авторизации"""
    try:
        ip = request.client.host if hasattr(request, 'client') else "unknown"
        user_agent = request.headers.get("User-Agent", "unknown")
        logger.error(f"❌ AUTH ERROR | Type: {error_type} | Details: {details} | IP: {ip} | UA: {user_agent[:50]}...")
    except Exception as e:
        logger.error(f"❌ Ошибка логирования ошибки авторизации: {e}")

def log_api_error(endpoint: str, error: Exception, user_info: str, request: Request):
    """Логирование ошибок API"""
    try:
        ip = request.client.host if hasattr(request, 'client') else "unknown"
        error_trace = traceback.format_exc()
        logger.error(f"❌ API ERROR | Endpoint: {endpoint} | User: {user_info} | IP: {ip}")
        logger.error(f"   Error: {str(error)}")
        logger.error(f"   Traceback: {error_trace}")
    except Exception as e:
        logger.error(f"❌ Ошибка логирования ошибки API: {e}")

# ===== УТИЛИТЫ ДЛЯ TELEGRAM API =====

async def get_bot_info_from_telegram(bot_token: str) -> Optional[dict]:
    """Получить информацию о боте из Telegram API"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"https://api.telegram.org/bot{bot_token}/getMe")
            data = response.json()
            
            if data.get("ok"):
                bot_info = data["result"]
                logger.info(f"✅ Получена информация о боте: @{bot_info.get('username', 'NO_USERNAME')}")
                return bot_info
            else:
                logger.error(f"❌ Ошибка Telegram API: {data.get('description', 'Unknown error')}")
                return None
    except Exception as e:
        logger.error(f"❌ Ошибка запроса к Telegram API: {e}")
        return None

async def set_telegram_webhook(bot_token: str, webhook_url: str) -> bool:
    """Установить webhook для бота через Telegram API"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"https://api.telegram.org/bot{bot_token}/setWebhook",
                json={"url": webhook_url}
            )
            data = response.json()
            
            if data.get("ok"):
                logger.info(f"✅ Webhook установлен для бота | URL: {webhook_url}")
                return True
            else:
                logger.error(f"❌ Ошибка установки webhook: {data.get('description', 'Unknown error')}")
                return False
    except Exception as e:
        logger.error(f"❌ Ошибка запроса установки webhook: {e}")
        return False

async def delete_telegram_webhook(bot_token: str) -> bool:
    """Удалить webhook для бота через Telegram API"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"https://api.telegram.org/bot{bot_token}/deleteWebhook"
            )
            data = response.json()
            
            if data.get("ok"):
                logger.info(f"✅ Webhook удален для бота")
                return True
            else:
                logger.error(f"❌ Ошибка удаления webhook: {data.get('description', 'Unknown error')}")
                return False
    except Exception as e:
        logger.error(f"❌ Ошибка запроса удаления webhook: {e}")
        return False

# ===== АДМИНСКИЕ ТОКЕНЫ =====

# Временное хранилище админских токенов (в продакшн можно перенести в Redis)
admin_tokens = {}

def verify_admin_token(token: str) -> bool:
    """Проверка админского токена"""
    if not token or not token.startswith("admin_"):
        return False
    
    try:
        # Извлекаем временную метку из токена
        parts = token.split("_")
        if len(parts) < 3:
            return False
        
        timestamp = int(parts[1])
        current_time = int(time.time())
        
        # Проверяем что токен не истек (12 часов = 43200 секунд)
        if current_time - timestamp > 43200:
            return False
        
        return True
    except:
        return False 

# ===== УТИЛИТЫ ДЛЯ АДМИНСКОЙ АВТОРИЗАЦИИ =====

async def get_admin_token(request: Request) -> str:
    """Извлекает и проверяет админский токен"""
    # Проверяем заголовок Authorization
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header[7:]
        if verify_admin_token(token):
            return token
    
    # Проверяем cookies
    token = request.cookies.get("admin_token")
    if token and verify_admin_token(token):
        return token
    
    from fastapi import HTTPException
    raise HTTPException(
        status_code=401, 
        detail="Требуется админская авторизация. Войдите с паролем администратора."
    ) 