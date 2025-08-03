from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class SubscriberBase(BaseModel):
    """Базовая схема подписчика"""
    shop_id: int
    telegram_user_id: str
    username: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    language_code: Optional[str] = "ru"
    is_active: bool = True
    source: Optional[str] = "webapp"

class SubscriberCreate(SubscriberBase):
    """Схема для создания подписчика"""
    pass

class SubscriberUpdate(BaseModel):
    """Схема для обновления подписчика"""
    username: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    language_code: Optional[str] = None
    is_active: Optional[bool] = None
    is_blocked: Optional[bool] = None
    source: Optional[str] = None

class SubscriberResponse(BaseModel):
    """Схема ответа с данными подписчика"""
    id: int
    shop_id: int
    telegram_user_id: str
    username: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    language_code: Optional[str] = None
    is_active: bool
    is_blocked: bool
    last_interaction: Optional[datetime] = None
    interaction_count: int
    orders_count: int
    total_spent: int
    source: Optional[str] = None
    first_seen: datetime
    updated_at: datetime

    class Config:
        from_attributes = True