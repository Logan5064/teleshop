"""
🔐 Роуты авторизации TeleShop Constructor  
Выделены из secure_api.py - содержат логику аутентификации
"""

from fastapi import APIRouter, HTTPException, Depends, Request, Response
from fastapi.responses import JSONResponse
from datetime import datetime, timezone
import traceback

# Импорты shared модулей (сохраняем все пути из secure_api.py)
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(os.path.dirname(os.path.dirname(current_dir)), "config")
sys.path.insert(0, config_path)

from shared.auth.db_code_auth import get_current_user_by_session, DatabaseCodeAuth, get_auth_stats
from shared.models.user import User
from shared.utils.database import get_db
from shared.auth.admin_auth import AdminSessionManager
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_
from datetime import datetime
from typing import Optional

# Локальные импорты
from .models import LoginRequest, AdminLoginRequest
from .utils import log_request, log_auth_success, log_auth_error, log_api_error, logger
from shared.models.auth_models import TelegramUserProfile

router = APIRouter()

# ===== ЭНДПОИНТЫ АВТОРИЗАЦИИ ПО КОДАМ =====

@router.post("/auth/login")
async def login_with_code(
    request: Request,
    login_data: LoginRequest,
    response: Response,
    db: AsyncSession = Depends(get_db)
):
    """🔑 Авторизация по временному коду из Telegram бота"""
    # Логируем входящий запрос
    log_request(request, "login_attempt")
    
    code = login_data.code
    if not code:
        log_auth_error("missing_code", "Код авторизации не предоставлен", request)
        raise HTTPException(status_code=400, detail="Код не предоставлен")
    
    # Получаем IP и User-Agent для детального логирования
    ip_address = request.client.host if hasattr(request, 'client') else None
    user_agent = request.headers.get("User-Agent")
    
    logger.info(f"🔑 LOGIN ATTEMPT | Code: {code} | IP: {ip_address} | UA: {user_agent[:50] if user_agent else 'unknown'}...")
    
    try:
        # Проверяем код и создаем сессию
        session_token = await DatabaseCodeAuth.verify_code_and_create_session(
            code=code,
            db=db,
            ip_address=ip_address,
            user_agent=user_agent
        )
        
        # Получаем информацию о пользователе для логирования
        session_data = await DatabaseCodeAuth.verify_session(session_token, db)
        if session_data:
            log_auth_success(
                user_id=session_data["user_id"],
                telegram_id=session_data["telegram_id"],
                session_type="user_code_auth",
                request=request
            )
        
        # Устанавливаем cookie с токеном сессии (24 часа)
        response.set_cookie(
            key="session_token",
            value=session_token,
            max_age=24 * 60 * 60,  # 24 часа
            httponly=True,
            secure=True,  # True для HTTPS
            samesite="lax"
            # domain убран - пусть браузер сам определяет
        )
        
        logger.info(f"✅ LOGIN SUCCESS | Session created | Token: {session_token[:20]}... | Expires: 24h")
        
        return {
            "success": True,
            "session_token": session_token,
            "message": "Авторизация успешна",
            "expires_in": 24 * 60 * 60  # 24 часа в секундах
        }
        
    except HTTPException as e:
        error_detail = str(e.detail) if hasattr(e, 'detail') else str(e)
        log_auth_error("http_exception", f"Code: {code} | Error: {error_detail}", request)
        logger.error(f"❌ LOGIN FAILED | Code: {code} | Status: {e.status_code} | Detail: {error_detail}")
        raise e
    except Exception as e:
        error_detail = str(e)
        error_trace = traceback.format_exc()
        log_auth_error("unexpected_error", f"Code: {code} | Error: {error_detail}", request)
        logger.error(f"❌ LOGIN CRITICAL ERROR | Code: {code} | Error: {error_detail}")
        logger.error(f"   Traceback: {error_trace}")
        raise HTTPException(status_code=500, detail="Внутренняя ошибка сервера")

@router.post("/auth/admin-login")
async def admin_login(
    request: Request,
    admin_data: AdminLoginRequest,
    response: Response,
    db: AsyncSession = Depends(get_db)
):
    """👑 Админская авторизация с проверкой логина и пароля в БД"""
    # Логируем попытку админского входа
    log_request(request, f"admin_login_attempt:{admin_data.login}")
    
    if not admin_data.login or not admin_data.password:
        log_auth_error("missing_admin_credentials", "Логин или пароль не предоставлены", request)
        raise HTTPException(status_code=400, detail="Логин и пароль обязательны")
    
    # Получаем IP и User-Agent для детального логирования
    ip_address = request.client.host if hasattr(request, 'client') else None
    user_agent = request.headers.get("User-Agent")
    
    logger.info(f"👑 ADMIN LOGIN ATTEMPT | Login: {admin_data.login} | IP: {ip_address} | UA: {user_agent[:50] if user_agent else 'unknown'}...")
    
    try:
        # Создаем админскую сессию в БД (проверяет логин и пароль)
        admin_token = await AdminSessionManager.create_admin_session(
            login=admin_data.login,
            password=admin_data.password,
            db=db,
            ip_address=ip_address,
            user_agent=user_agent,
            session_info={
                "login_time": datetime.now(timezone.utc).isoformat(),
                "login_method": "database_auth"
            }
        )
        
        # Логируем успешный админский вход
        log_auth_success(
            user_id=0,  # Админский ID
            telegram_id=f"admin:{admin_data.login}",
            session_type="admin_database_auth",
            request=request
        )
        
        # Устанавливаем cookie с админским токеном (12 часов)
        response.set_cookie(
            key="admin_token",
            value=admin_token,
            max_age=12 * 60 * 60,  # 12 часов
            httponly=True,
            secure=True,  # True для HTTPS
            samesite="lax"
            # domain убран - пусть браузер сам определяет
        )
        
        logger.info(f"✅ ADMIN LOGIN SUCCESS | Login: {admin_data.login} | Token: {admin_token[:20]}... | Expires: 12h")
        
        return {
            "success": True,
            "admin_token": admin_token,
            "login": admin_data.login,
            "message": "Административный доступ предоставлен",
            "expires_in": 12 * 60 * 60,  # 12 часов в секундах
            "profile_type": "admin_database",
            "note": "Админская сессия сохранена в БД и автоматически удалится через 12 часов"
        }
        
    except HTTPException as e:
        error_detail = str(e.detail) if hasattr(e, 'detail') else str(e)
        log_auth_error("admin_http_exception", f"Login: {admin_data.login} | Error: {error_detail}", request)
        logger.error(f"❌ ADMIN LOGIN FAILED | Login: {admin_data.login} | Status: {e.status_code} | Detail: {error_detail}")
        raise e
    except Exception as e:
        error_detail = str(e)
        error_trace = traceback.format_exc()
        log_auth_error("admin_unexpected_error", f"Login: {admin_data.login} | Error: {error_detail}", request)
        logger.error(f"❌ ADMIN LOGIN CRITICAL ERROR | Login: {admin_data.login} | Error: {error_detail}")
        logger.error(f"   Traceback: {error_trace}")
        raise HTTPException(status_code=500, detail="Внутренняя ошибка сервера")

@router.post("/auth/logout")
async def logout(
    request: Request,
    response: Response,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🚪 Выход из системы"""
    # Получаем токен
    session_token = request.cookies.get("session_token") or request.cookies.get("admin_token")
    
    if session_token and session_token.startswith("admin_"):
        # Админская сессия
        await AdminSessionManager.logout_admin_session(session_token, db)
        response.delete_cookie("admin_token")
    else:
        # Пользовательская сессия
        if session_token:
            await DatabaseCodeAuth.logout_session(session_token, db)
        response.delete_cookie("session_token")
    
    return {"success": True, "message": "Выход выполнен успешно"}

@router.get("/auth/check")
async def check_auth(request: Request, current_user: User = Depends(get_current_user_by_session)):
    """✅ Проверка авторизации"""
    try:
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        log_request(request, user_info)
        
        logger.info(f"✅ AUTH CHECK SUCCESS | User: {user_info} | Username: {current_user.username}")
        
        return {
            "authenticated": True,
            "user_id": current_user.id,
            "telegram_id": current_user.telegram_id,
            "username": current_user.username,
            "message": "Авторизация активна"
        }
    except Exception as e:
        log_api_error("/auth/check", e, "unknown", request)
        raise HTTPException(status_code=500, detail="Ошибка проверки авторизации")

@router.get("/auth/stats")
async def auth_statistics(db: AsyncSession = Depends(get_db)):
    """📊 Статистика авторизации (для отладки)"""
    stats = await get_auth_stats(db)
    return {
        "auth_system": "temporary_codes_database",
        "code_lifetime_minutes": 30,
        "session_lifetime_hours": 12,
        "database": "postgresql",
        "stats": stats
    }

@router.get("/auth/admin-session")
async def check_admin_session(
    request: Request,
    db: AsyncSession = Depends(get_db)
):
    """🔐 Проверка админской сессии"""
    try:
        # Получаем токен из cookies
        admin_token = request.cookies.get("admin_token")
        
        if not admin_token:
            return {
                "authenticated": False,
                "message": "Админский токен не найден"
            }
        
        # Проверяем админскую сессию
        admin_info = await AdminSessionManager.get_admin_session_info(admin_token, db)
        
        if not admin_info:
            return {
                "authenticated": False,
                "message": "Админская сессия недействительна"
            }
        
        logger.info(f"✅ ADMIN SESSION CHECK SUCCESS | Login: {admin_info.get('login')} | Profile: {admin_info.get('profile_type')}")
        
        return {
            "authenticated": True,
            "login": admin_info.get("login"),
            "profile_type": admin_info.get("profile_type"),
            "expires_in": admin_info.get("expires_in"),
            "first_name": admin_info.get("first_name"),
            "last_name": admin_info.get("last_name"),
            "email": admin_info.get("email"),
            "message": "Админская сессия активна"
        }
        
    except Exception as e:
        logger.error(f"❌ ADMIN SESSION CHECK ERROR | Error: {str(e)}")
        return {
            "authenticated": False,
            "message": "Ошибка проверки админской сессии"
        }

@router.get("/secure/auth/me")
async def get_current_user_data(
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Получить данные текущего пользователя"""
    try:
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        log_request(request, user_info)
        
        return {
            "id": current_user.id,
            "telegram_id": current_user.telegram_id,
            "username": current_user.username,
            "first_name": current_user.first_name,
            "last_name": current_user.last_name,
            "is_active": current_user.is_active,
            "subscription_plan": current_user.subscription_plan,
            "created_at": current_user.created_at
        }
    except Exception as e:
        log_api_error("/secure/auth/me", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка при получении данных пользователя") 

@router.get("/auth/telegram-profile")
async def get_telegram_profile(
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Получить Telegram профиль пользователя"""
    try:
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        logger.info(f"📱 Запрос Telegram профиля: {user_info}")
        
        # Получаем профиль из базы
        result = await db.execute(
            select(TelegramUserProfile).where(
                TelegramUserProfile.user_id == current_user.id
            )
        )
        profile = result.scalar_one_or_none()
        
        if not profile:
            return None
            
        return {
            "id": profile.id,
            "user_id": profile.user_id,
            "telegram_id": profile.telegram_id,
            "username": profile.username,
            "first_name": profile.first_name,
            "last_name": profile.last_name,
            "language_code": profile.language_code,
            "is_premium": profile.is_premium,
            "photo_url": profile.photo_url,
            "bio": profile.bio,
            "first_seen": profile.first_seen,
            "last_seen": profile.last_seen,
            "total_logins": profile.total_logins
        }
    except Exception as e:
        logger.error(f"❌ Ошибка получения Telegram профиля: {e}")
        raise HTTPException(status_code=500, detail="Ошибка при получении Telegram профиля") 