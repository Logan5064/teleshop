"""
Pydantic модели для работы с ботами
"""

from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime

class BotStatusResponse(BaseModel):
    """Ответ со статусом бота"""
    shop_id: int
    is_active: bool
    bot_username: Optional[str]
    bot_token_preview: Optional[str]  # Первые 10 символов токена
    status: str  # "running", "stopped", "error"
    last_activity: Optional[datetime]
    error_message: Optional[str]

class BotStatsResponse(BaseModel):
    """Статистика всех ботов"""
    total_bots: int
    active_bots: int
    inactive_bots: int
    error_bots: int
    bots: List[BotStatusResponse]

class BotHealthResponse(BaseModel):
    """Состояние здоровья ботов"""
    status: str  # "healthy", "degraded", "unhealthy"
    total_bots: int
    healthy_bots: int
    unhealthy_bots: int
    issues: List[str]

class BotStartRequest(BaseModel):
    """Запрос на запуск бота"""
    shop_id: int
    force_restart: bool = False

class BotStopRequest(BaseModel):
    """Запрос на остановку бота"""
    shop_id: int
    reason: Optional[str] = None 