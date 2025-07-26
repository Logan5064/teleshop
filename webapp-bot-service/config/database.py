"""
Подключение к базе данных для WebApp-Bot Service
"""

from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import text
import logging

from .settings import settings

logger = logging.getLogger(__name__)

# Создание async engine
engine = create_async_engine(
    settings.DATABASE_URL,
    echo=False,  # Отключаем SQL логи для производительности
    future=True,
    pool_pre_ping=True,
    pool_recycle=300,
)

# Создание session maker
AsyncSessionLocal = sessionmaker(
    engine, 
    class_=AsyncSession, 
    expire_on_commit=False
)

# Базовый класс для моделей
Base = declarative_base()

async def get_async_session() -> AsyncSession:
    """Получить асинхронную сессию БД"""
    async with AsyncSessionLocal() as session:
        try:
            yield session
        except Exception as e:
            logger.error(f"Database session error: {e}")
            await session.rollback()
            raise
        finally:
            await session.close()

async def init_database():
    """Инициализация подключения к БД"""
    try:
        async with engine.begin() as conn:
            # Проверяем подключение с правильным синтаксисом SQLAlchemy
            await conn.execute(text("SELECT 1"))
        logger.info("✅ Подключение к базе данных успешно установлено")
        return True
    except Exception as e:
        logger.error(f"❌ Ошибка подключения к базе данных: {e}")
        return False

async def close_database():
    """Закрытие подключения к БД"""
    await engine.dispose()
    logger.info("🔌 Подключение к базе данных закрыто") 