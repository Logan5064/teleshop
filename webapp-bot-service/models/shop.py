from sqlalchemy import Column, Integer, String, Text, Boolean, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from config.database import Base

class Shop(Base):
    """Упрощенная модель магазина для webapp-bot сервиса"""
    __tablename__ = "shops"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    
    # Telegram Bot настройки
    bot_token = Column(String, nullable=True)
    bot_username = Column(String, nullable=True)
    bot_webhook_url = Column(String, nullable=True)
    is_bot_active = Column(Boolean, default=False)
    bot_settings = Column(JSON, nullable=True)
    
    # Настройки магазина
    domain_slug = Column(String, unique=True, nullable=True)
    is_published = Column(Boolean, default=False)
    published_at = Column(DateTime)
    currency = Column(String, default="USD")
    language = Column(String, default="ru")
    seo_settings = Column(JSON)
    integrations = Column(JSON)
    blocks_structure = Column(JSON)  # Блочная структура
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now()) 