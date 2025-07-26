"""
Middleware для аутентификации в webapp-bot-service
Проверяет сессии через основной Core API
"""

from fastapi import Request, HTTPException, status
import httpx
import logging
from typing import Optional, Dict, Any

from config.settings import settings

logger = logging.getLogger(__name__)

class AuthMiddleware:
    """Middleware для проверки аутентификации через Core API"""
    
    def __init__(self):
        self.core_api_url = settings.CORE_API_URL
        
    async def verify_session(self, request: Request) -> Optional[Dict[str, Any]]:
        """Проверяет сессию пользователя через Core API"""
        try:
            # Получаем токен сессии из cookies или заголовков
            session_token = request.cookies.get("session_token")
            admin_token = request.cookies.get("admin_token")
            
            # Проверяем заголовок Authorization
            auth_header = request.headers.get("authorization")
            if auth_header and auth_header.startswith("Bearer "):
                bearer_token = auth_header[7:]
                if bearer_token.startswith("admin_"):
                    admin_token = bearer_token
                else:
                    session_token = bearer_token
            
            if not session_token and not admin_token:
                logger.debug("🔍 Токен авторизации не найден")
                return None
            
            # Проверяем сессию через Core API
            async with httpx.AsyncClient() as client:
                headers = {}
                cookies = {}
                
                if session_token:
                    cookies["session_token"] = session_token
                    logger.debug(f"🔑 Проверяем user session: {session_token[:10]}...")
                    
                if admin_token:
                    cookies["admin_token"] = admin_token
                    logger.debug(f"👑 Проверяем admin session: {admin_token[:10]}...")
                
                # Обращаемся к Core API для проверки авторизации
                response = await client.get(
                    f"{self.core_api_url}/auth/check",
                    cookies=cookies,
                    headers=headers,
                    timeout=10.0
                )
                
                if response.status_code == 200:
                    user_data = response.json()
                    logger.debug(f"✅ Авторизация успешна: User ID {user_data.get('user_id')}")
                    return user_data
                else:
                    logger.debug(f"❌ Авторизация не удалась: {response.status_code}")
                    return None
                    
        except Exception as e:
            logger.error(f"❌ Ошибка проверки авторизации: {e}")
            return None
    
    async def get_current_user(self, request: Request) -> Dict[str, Any]:
        """Получает текущего пользователя или выбрасывает исключение"""
        user_data = await self.verify_session(request)
        
        if not user_data:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Требуется авторизация. Войдите в систему."
            )
        
        return user_data

# Глобальный экземпляр middleware
auth_middleware = AuthMiddleware()

# Функция-dependency для FastAPI
async def get_current_user_dependency(request: Request) -> Dict[str, Any]:
    """FastAPI Dependency для получения текущего пользователя"""
    return await auth_middleware.get_current_user(request)

# Опциональная проверка (не выбрасывает исключение)
async def get_optional_user(request: Request) -> Optional[Dict[str, Any]]:
    """Получает пользователя если авторизован, иначе None"""
    return await auth_middleware.verify_session(request) 