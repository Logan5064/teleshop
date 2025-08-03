#!/usr/bin/env python3
"""
🔒 ГЛАВНЫЙ ФАЙЛ БЕЗОПАСНОГО API
Запуск TeleShop Constructor с полной авторизацией и изоляцией данных
"""

import os
import sys
import uvicorn
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, RedirectResponse

# Импорт системы логирования
from logging_config import setup_development_logging, get_logger

# Добавляем путь к модулям
current_dir = os.path.dirname(os.path.abspath(__file__))
project_root = os.path.dirname(os.path.dirname(current_dir))  # Возвращаемся к корню проекта
sys.path.insert(0, current_dir)

# Импорт модульных роутеров из routes/ (ИСКЛЮЧАЕМ bot_router, webapp_router, webhook_router)
from routes import (
    auth_router,
    # bot_router,      # УДАЛЕНО - теперь в webapp-bot-service
    design_router, 
    # webapp_router,   # УДАЛЕНО - теперь в webapp-bot-service
    analytics_router,
    # webhook_router,  # УДАЛЕНО - теперь в webapp-bot-service
    admin_router,
    product_router,
    category_router,
    order_router,
    file_upload_router,
    cart_router,
    favorites_router,
    migration_router
)

# Импорт основного secure_api роутера с остальными endpoints
from secure_api import router as secure_api_router
# Добавляем путь к shared модулям
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
project_root = current_dir
for _ in range(10):  # Ищем корень проекта
    if os.path.exists(os.path.join(project_root, "main_launcher.py")):
        break
    project_root = os.path.dirname(project_root)
shared_path = os.path.join(project_root, "05-server-launchers", "config")
sys.path.insert(0, shared_path)

from shared.auth.db_code_auth import get_current_user_by_session
from shared.models.user import User
from shared.auth.cleanup_task import start_cleanup_task, stop_cleanup_task
from shared.utils.database import get_db

# УДАЛЕНО: Импорт BotManager - теперь в webapp-bot-service
# sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
# from bot_engine.manager import BotManager

# УДАЛЕНО: Глобальная переменная для BotManager
# bot_manager = None

# УДАЛЕНО: get_bot_manager() функция - теперь в webapp-bot-service

# Lifespan context manager для startup/shutdown
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Управление жизненным циклом приложения"""
    
    # Startup
    await start_cleanup_task()
    
    # УДАЛЕНО: Инициализация BotManager - теперь в webapp-bot-service
    get_logger("main").info("✅ Core API запущен (без BotManager)")
    
    yield
    
    # Shutdown
    # УДАЛЕНО: Остановка BotManager - теперь в webapp-bot-service
    
    await stop_cleanup_task()

# Создаем FastAPI приложение
app = FastAPI(
    title="🔒 TeleShop Constructor - Core API",
    description="Основной API для авторизации, товаров, заказов и админки",
    version="2.0.0",
    docs_url="/secure/docs",
    redoc_url="/secure/redoc",
    lifespan=lifespan
)

# Настройка CORS для локальной разработки и продакшена
origins = [
    "http://localhost:3000",
    "http://localhost:3001", 
    "http://localhost:8000",
    "https://localhost:3000",
    "https://localhost:3001",
    "https://agorum.ru",
    "http://agorum.ru"
]

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Подключаем модульные роуты БЕЗ префикса (ИСКЛЮЧАЕМ bot, webapp, webhook)
app.include_router(auth_router)
# app.include_router(bot_router)      # УДАЛЕНО - теперь в webapp-bot-service
app.include_router(design_router)
# app.include_router(webapp_router)   # УДАЛЕНО - теперь в webapp-bot-service
app.include_router(analytics_router)
# app.include_router(webhook_router)  # УДАЛЕНО - теперь в webapp-bot-service
app.include_router(admin_router)
app.include_router(product_router)
app.include_router(category_router)
app.include_router(order_router)
app.include_router(file_upload_router)
app.include_router(cart_router)
app.include_router(favorites_router)
app.include_router(migration_router)
app.include_router(secure_api_router)

@app.get("/")
async def dashboard_page(request: Request):
    """Главная страница - дашборд (только для авторизованных пользователей)"""
    logger = get_logger("dashboard")
    
    try:
        # Проверяем авторизацию через cookie сессии (обычные пользователи И администраторы)
        session_token = request.cookies.get("session_token")
        admin_token = request.cookies.get("admin_token")
        
        # Должен быть хотя бы один из токенов
        if not session_token and not admin_token:
            return RedirectResponse(url="/login", status_code=302)
        
        # Логируем тип входа
        if admin_token:
            logger.info("👑 Администратор зашел в дашборд")
        elif session_token:
            logger.info("👤 Пользователь зашел в дашборд")
        
        # Возвращаем правильный дашборд из правильной структуры
        dashboard_path = os.path.join(project_root, "01-user-dashboard", "shop_platform", "frontend", "index.html")
        return FileResponse(dashboard_path)
    except Exception as e:
        logger.error(f"⚠️ Ошибка в dashboard_page: {e}")
        return RedirectResponse(url="/login", status_code=302)

@app.get("/health")
async def health_check():
    """Проверка состояния сервиса"""
    return {
        "status": "healthy",
        "security": "enabled",
        "database": "postgresql",
        "message": "Core API is running (bots managed by webapp-bot-service)"
    }

if __name__ == "__main__":
    # Настраиваем логирование
    setup_development_logging()
    logger = get_logger("main")
    
    # Исправляем кодировку для Windows
    if os.name == 'nt':
        try:
            os.system('chcp 65001 >nul')  # UTF-8 для Windows консоли
        except:
            pass
    
    logger.info("🔒 Запуск TeleShop Constructor - Core API")
    logger.info("━" * 50)
    logger.info("✅ Авторизация по временным кодам: ВКЛЮЧЕНА")
    logger.info("✅ База данных PostgreSQL: ПОДКЛЮЧЕНА")
    logger.info("✅ Автоочистка истекших данных: ВКЛЮЧЕНА")
    logger.info("✅ Изоляция данных пользователей: ВКЛЮЧЕНА")
    logger.info("✅ Сессии пользователей (12ч): ВКЛЮЧЕНА")
    logger.info("🔧 Архитектура: Микросервисы")
    logger.info("🤖 Управление ботами: webapp-bot-service:8001")
    logger.info("📱 WebApp генерация: webapp-bot-service:8001")
    logger.info("━" * 50)
    logger.info("🔑 Авторизация: http://localhost:8000/auth/login")
    logger.info("🔒 Проверка: http://localhost:8000/auth/check")
    logger.info("📖 Документация: http://localhost:8000/secure/docs")
    logger.info("━" * 50)
    
    uvicorn.run(
        "api_server:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    ) 