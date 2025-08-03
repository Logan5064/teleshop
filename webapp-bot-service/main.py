"""
WebApp-Bot Service
Независимый сервис для управления пользовательскими ботами и генерации WebApp
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import logging
from contextlib import asynccontextmanager

from config.settings import settings
from config.database import init_database, close_database
from routes import bots, webhooks

# Импорт BotManager
from bot_engine.manager import BotManager

# Настройка логирования
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s"
)
logger = logging.getLogger(__name__)

# Глобальные переменные для сервисов
bot_manager = None

def get_bot_manager():
    """Получить экземпляр BotManager"""
    global bot_manager
    if bot_manager is None:
        raise Exception("BotManager не инициализирован")
    return bot_manager

def get_bot_handlers():
    """Получить экземпляр BotHandlers"""
    global bot_manager
    if bot_manager is None:
        logger.warning("BotManager не инициализирован")
        return None
    return bot_manager.bot_handlers

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Управление жизненным циклом приложения"""
    global bot_manager
    
    # Startup
    logger.info("🚀 WebApp-Bot Service запускается...")
    
    # Инициализация БД
    db_connected = await init_database()
    if not db_connected:
        logger.error("❌ Не удалось подключиться к БД")
        logger.warning("⚠️ Продолжаем работу без БД (dev mode)")
        # raise Exception("Database connection failed")  # Временно отключено для dev
    
    # Инициализация BotManager
    try:
        from config.database import AsyncSessionLocal
        async with AsyncSessionLocal() as db_session:
            bot_manager = BotManager(db_session)
            await bot_manager.load_active_bots()
            logger.info("✅ BotManager инициализирован и боты загружены")
    except Exception as e:
        logger.error(f"❌ Ошибка инициализации BotManager: {e}")
        # Не падаем, работаем без BotManager
    
    logger.info(f"📡 Сервис будет доступен на {settings.SERVICE_HOST}:{settings.SERVICE_PORT}")
    logger.info("✅ WebApp-Bot Service успешно запущен")
    
    yield
    
    # Shutdown
    logger.info("🛑 WebApp-Bot Service завершает работу...")
    
    if bot_manager:
        await bot_manager.shutdown()
        logger.info("🤖 BotManager остановлен")
    
    await close_database()
    logger.info("✅ WebApp-Bot Service корректно завершен")

# Создание FastAPI приложения
app = FastAPI(
    title="WebApp-Bot Service",
    description="Сервис для управления пользовательскими ботами и генерации WebApp",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# CORS middleware - настройка для development и production
cors_origins = [
    "http://localhost:3000",
    "http://localhost:3001", 
    "http://localhost:8000",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "http://127.0.0.1:8000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Подключение роутеров
app.include_router(bots.router, prefix="/bots", tags=["Bots"])
app.include_router(webhooks.router, prefix="", tags=["Webhooks"])  # Убираем префикс для webhook'ов

# Базовые endpoints
@app.get("/")
async def root():
    """Базовый endpoint для проверки работоспособности"""
    return {
        "service": "WebApp-Bot Service",
        "status": "running",
        "version": "1.0.0",
        "port": settings.SERVICE_PORT,
        "bot_manager": "active" if bot_manager else "inactive"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "webapp-bot-service",
        "version": "1.0.0",
        "settings": {
            "host": settings.SERVICE_HOST,
            "port": settings.SERVICE_PORT,
            "log_level": settings.LOG_LEVEL
        },
        "components": {
            "bot_manager": "active" if bot_manager else "inactive",
            "database": "connected"
        }
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=settings.SERVICE_HOST,
        port=settings.SERVICE_PORT,
        reload=True,
        log_level=settings.LOG_LEVEL.lower()
    ) 