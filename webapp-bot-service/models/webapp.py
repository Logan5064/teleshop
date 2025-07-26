"""
Pydantic модели для WebApp генератора
"""

from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime

class WebAppGenerateRequest(BaseModel):
    """Запрос на генерацию WebApp"""
    shop_id: int
    bypass_cache: bool = False

class WebAppResponse(BaseModel):
    """Ответ с сгенерированным WebApp"""
    shop_id: int
    html: str
    generated_at: datetime
    cache_hit: bool
    generation_time_ms: int

class WebAppCacheInfo(BaseModel):
    """Информация о кэше WebApp"""
    shop_id: int
    is_cached: bool
    cached_at: Optional[datetime]
    expires_at: Optional[datetime]
    cache_size_bytes: Optional[int]

class WebAppHealthResponse(BaseModel):
    """Состояние здоровья WebApp генератора"""
    status: str  # "healthy", "degraded", "unhealthy"
    templates_available: bool
    cache_connected: bool
    database_connected: bool
    issues: List[str] 