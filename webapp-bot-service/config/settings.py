"""
Настройки WebApp-Bot Service
"""

import os
from typing import Optional
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    """Настройки приложения"""
    
    # Service Configuration
    SERVICE_HOST: str = "0.0.0.0"
    SERVICE_PORT: int = 8001
    LOG_LEVEL: str = "INFO"
    
    # Database - используем ту же БД что и основной сервис
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        "postgresql+asyncpg://cloud_user:u61e%26ke%26!Ty1@ladixoofilad.beget.app:5432/default_db"
    )
    
    # Redis Cache
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://teleshop-redis:6379/0")
    REDIS_TTL: int = 3600  # 1 час кэш по умолчанию
    
    # Core API Integration
    CORE_API_URL: str = os.getenv("CORE_API_URL", "http://teleshop-backend:8000")
    CORE_API_TIMEOUT: int = 30
    
    # Telegram Bot API
    TELEGRAM_BOT_API_URL: str = "https://api.telegram.org"
    
    # Test Mode - для тестирования с тестовыми ботами Telegram
    TEST_MODE: bool = os.getenv("TEST_MODE", "false").lower() == "true"
    
    # Security
    SECRET_KEY: Optional[str] = os.getenv("SECRET_KEY")
    
    class Config:
        env_file = ".env"
        case_sensitive = True

# Глобальный экземпляр настроек
settings = Settings() 