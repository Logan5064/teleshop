"""
🎨 Роуты конструктора и дизайнов TeleShop Constructor
Выделены из secure_api.py для модульности
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, text
from datetime import datetime, timezone
import json

# Импорты shared модулей
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(os.path.dirname(os.path.dirname(current_dir)), "config")
sys.path.insert(0, config_path)

from shared.auth.db_code_auth import get_current_user_by_session
from shared.models.user import User
from shared.models.shop import Shop
from shared.utils.database import get_db

# Локальные импорты
from .models import DesignCreate, DesignResponse
from .utils import log_request, log_api_error, logger

router = APIRouter()

# 🌐 ПУБЛИЧНЫЙ ENDPOINT для WebApp
@router.get("/public/constructor/design/{shop_id}")
async def get_public_design(
    shop_id: int,
    db: AsyncSession = Depends(get_db)
):
    """🌐 ПУБЛИЧНЫЙ: Получить дизайн магазина для WebApp (без авторизации)"""
    try:
        logger.info(f"🌐 Публичный запрос дизайна для магазина {shop_id}")
        
        # Получаем последний дизайн активного магазина
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.design_data, d.created_at, d.updated_at,
                       s.name as shop_name, s.is_bot_active
                FROM designs d
                JOIN shops s ON d.shop_id = s.id
                WHERE d.shop_id = :shop_id 
                AND s.is_bot_active = true
                ORDER BY d.created_at DESC
                LIMIT 1
            """),
            {"shop_id": shop_id}
        )
        
        design_row = result.fetchone()
        
        if not design_row:
            logger.warning(f"⚠️ Активный дизайн для магазина {shop_id} не найден")
            return {
                "shop_id": shop_id,
                "active": False,
                "blocks_data": [],
                "theme_color": "#ff6b35",
                "background_color": "#ffffff",
                "shop_name": f"Shop {shop_id}"
            }
        
        # Парсим design_data
        if isinstance(design_row.design_data, str):
            design_data = json.loads(design_row.design_data)
        else:
            design_data = design_row.design_data
        
        logger.info(f"✅ Публичный дизайн для магазина {shop_id} найден: {len(design_data.get('blocks_data', []))} блоков")
        
        return {
            "shop_id": shop_id,
            "active": True,
            "blocks_data": design_data.get('blocks_data', []),
            "theme_color": design_data.get('primary_color', '#ff6b35'),
            "background_color": design_data.get('secondary_color', '#ffffff'),
            "shop_name": design_row.shop_name,
            "design_id": design_row.id
        }
        
    except Exception as e:
        logger.error(f"❌ Ошибка получения публичного дизайна для магазина {shop_id}: {e}")
        # Возвращаем пустой дизайн вместо ошибки
        return {
            "shop_id": shop_id,
            "active": False,
            "blocks_data": [],
            "theme_color": "#ff6b35", 
            "background_color": "#ffffff",
            "shop_name": f"Shop {shop_id}",
            "error": str(e)
        }

# 🆕 НОВЫЙ ENDPOINT: Публичный для demo режима
@router.post("/public/constructor/designs/demo", response_model=DesignResponse)
async def create_demo_design(
    design_data: DesignCreate,
    db: AsyncSession = Depends(get_db)
):
    """🌐 ПУБЛИЧНЫЙ: Создать demo дизайн без авторизации"""
    try:
        logger.info(f"🧪 DEMO: Создание дизайна для shop_id={design_data.shop_id}")
        
        # Создаем demo дизайн в БД (user_id = NULL для demo)
        insert_query = text("""
            INSERT INTO designs (
                user_id, shop_id, name, description, design_data, 
                is_template, is_public, created_at, updated_at
            ) VALUES (
                NULL, :shop_id, :name, :description, :design_data,
                :is_template, :is_public, :created_at, :updated_at
            ) RETURNING id, created_at, updated_at
        """)
        
        design_json = {
            "theme_name": design_data.theme_name,
            "primary_color": design_data.primary_color,
            "secondary_color": design_data.secondary_color,
            "font_family": design_data.font_family,
            "blocks_data": design_data.blocks_data,
            "is_active": design_data.is_active,
            "page_settings": design_data.page_settings  # Настройки страниц ✅
        }
        
        result = await db.execute(insert_query, {
            "shop_id": design_data.shop_id,
            "name": design_data.name or f"Demo дизайн",
            "description": design_data.description or f"Создан в demo режиме",
            "design_data": json.dumps(design_json),
            "is_template": design_data.is_template,
            "is_public": True,  # Demo дизайны публичные
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc)
        })
        
        design_row = result.fetchone()
        if design_row:
            design_id = design_row[0]
            created_at = design_row[1]
            updated_at = design_row[2]
        else:
            raise HTTPException(status_code=500, detail="Ошибка создания demo дизайна")
        
        await db.commit()
        
        logger.info(f"🧪 DEMO: Создан дизайн {design_id} для shop_id={design_data.shop_id}")
        
        return DesignResponse(
            id=design_id,
            shop_id=design_data.shop_id,
            user_id=0,  # demo пользователь
            theme_name=design_data.theme_name,
            primary_color=design_data.primary_color,
            secondary_color=design_data.secondary_color,
            font_family=design_data.font_family,
            blocks_data=design_data.blocks_data,
            is_active=design_data.is_active,
            created_at=created_at,
            updated_at=updated_at
        )
        
    except Exception as e:
        await db.rollback()
        logger.error(f"❌ Ошибка создания demo дизайна: {e}")
        raise HTTPException(status_code=500, detail="Ошибка создания demo дизайна")

@router.post("/secure/constructor/designs", response_model=DesignResponse)
async def create_design_secure(
    design_data: DesignCreate,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Создать дизайн ТОЛЬКО для своего магазина"""
    try:
        # Проверяем, что shop_id принадлежит пользователю
        result = await db.execute(
            select(Shop).where(
                and_(Shop.id == design_data.shop_id, Shop.user_id == current_user.id)
            )
        )
        shop = result.scalar_one_or_none()
        
        if not shop:
            logger.warning(f"⚠️ Пользователь {current_user.telegram_id} пытался создать дизайн для чужого магазина {design_data.shop_id}")
            raise HTTPException(status_code=403, detail="У вас нет доступа к этому магазину")
        
        # Создаем новый дизайн в БД
        insert_query = text("""
            INSERT INTO designs (
                user_id, shop_id, name, description, design_data, 
                is_template, is_public, created_at, updated_at
            ) VALUES (
                :user_id, :shop_id, :name, :description, :design_data,
                :is_template, :is_public, :created_at, :updated_at
            ) RETURNING id, created_at, updated_at
        """)
        
        design_json = {
            "theme_name": design_data.theme_name,
            "primary_color": design_data.primary_color,
            "secondary_color": design_data.secondary_color,
            "font_family": design_data.font_family,
            "blocks_data": design_data.blocks_data,
            "is_active": design_data.is_active,
            "page_settings": design_data.page_settings  # Настройки страниц ✅
        }
        
        result = await db.execute(insert_query, {
            "user_id": current_user.id,
            "shop_id": design_data.shop_id,
            "name": design_data.name or f"Дизайн для {shop.name}",
            "description": design_data.description or f"Создан пользователем {current_user.telegram_id}",
            "design_data": json.dumps(design_json),
            "is_template": design_data.is_template,
            "is_public": False,
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc)
        })
        
        design_row = result.fetchone()
        if design_row:
            design_id = design_row[0]
            created_at = design_row[1]
            updated_at = design_row[2]
        else:
            raise HTTPException(status_code=500, detail="Ошибка создания дизайна в БД")
        
        await db.commit()
        
        logger.info(f"🔒 Пользователь {current_user.telegram_id} создал дизайн {design_id} для магазина {design_data.shop_id} в БД")
        
        return DesignResponse(
            id=design_id,
            shop_id=design_data.shop_id,
            user_id=current_user.id,
            theme_name=design_data.theme_name,
            primary_color=design_data.primary_color,
            secondary_color=design_data.secondary_color,
            font_family=design_data.font_family,
            blocks_data=design_data.blocks_data,
            is_active=design_data.is_active,
            created_at=created_at,
            updated_at=updated_at
        )
        
    except HTTPException as e:
        await db.rollback()
        raise e
    except Exception as e:
        await db.rollback()
        # 🔧 ИСПРАВЛЕНО: избегаем дополнительных обращений к БД в except блоке ✅
        logger.error(f"❌ Ошибка создания дизайна для пользователя (shop_id={design_data.shop_id}): {e}")
        raise HTTPException(status_code=500, detail="Ошибка создания дизайна")

@router.put("/secure/constructor/designs/{design_id}", response_model=DesignResponse)
async def update_design_secure(
    design_id: int,
    design_data: DesignCreate,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Обновить дизайн ТОЛЬКО если он принадлежит пользователю"""
    try:
        # Проверяем, что дизайн принадлежит пользователю
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.user_id, s.user_id as shop_owner_id
                FROM designs d
                JOIN shops s ON d.shop_id = s.id
                WHERE d.id = :design_id AND d.user_id = :user_id
            """),
            {"design_id": design_id, "user_id": current_user.id}
        )
        design = result.fetchone()
        
        if not design:
            logger.warning(f"⚠️ Пользователь {current_user.telegram_id} пытался обновить чужой дизайн {design_id}")
            raise HTTPException(status_code=404, detail="Дизайн не найден или у вас нет к нему доступа")
        
        # Обновляем дизайн в БД
        design_json = {
            "theme_name": design_data.theme_name,
            "primary_color": design_data.primary_color,
            "secondary_color": design_data.secondary_color,
            "font_family": design_data.font_family,
            "blocks_data": design_data.blocks_data,
            "is_active": design_data.is_active,
            "page_settings": design_data.page_settings  # Настройки страниц ✅
        }
        
        update_query = text("""
            UPDATE designs 
            SET design_data = :design_data, 
                name = :name,
                description = :description,
                is_template = :is_template,
                updated_at = :updated_at
            WHERE id = :design_id AND user_id = :user_id
            RETURNING created_at, updated_at
        """)
        
        result = await db.execute(update_query, {
            "design_id": design_id,
            "user_id": current_user.id,
            "design_data": json.dumps(design_json),
            "name": design_data.name or f"Дизайн {design_id}",
            "description": design_data.description or f"Обновлен пользователем {current_user.telegram_id}",
            "is_template": design_data.is_template,
            "updated_at": datetime.now(timezone.utc)
        })
        
        time_data = result.fetchone()
        if not time_data:
            raise HTTPException(status_code=500, detail="Ошибка обновления дизайна в БД")
        
        await db.commit()
        
        logger.info(f"🔒 Пользователь {current_user.telegram_id} обновил дизайн {design_id} для магазина {design.shop_id}")
        
        return DesignResponse(
            id=design_id,
            shop_id=design.shop_id,
            user_id=current_user.id,
            theme_name=design_data.theme_name,
            primary_color=design_data.primary_color,
            secondary_color=design_data.secondary_color,
            font_family=design_data.font_family,
            blocks_data=design_data.blocks_data,
            is_active=design_data.is_active,
            created_at=time_data[0],
            updated_at=time_data[1]
        )
        
    except HTTPException as e:
        await db.rollback()
        raise e
    except Exception as e:
        await db.rollback()
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        logger.error(f"❌ Ошибка обновления дизайна {design_id} для пользователя {user_info}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка обновления дизайна")

@router.get("/secure/constructor/designs", response_model=List[DesignResponse])
async def get_user_designs(
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Получить ТОЛЬКО дизайны текущего пользователя из БД"""
    try:
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.user_id, d.design_data, d.created_at, d.updated_at
                FROM designs d
                WHERE d.user_id = :user_id AND d.is_template = false
                ORDER BY d.created_at DESC
            """),
            {"user_id": current_user.id}
        )
        
        designs = result.fetchall()
        design_responses = []
        
        for design in designs:
            # Безопасный парсинг JSON данных
            if isinstance(design.design_data, str):
                design_data = json.loads(design.design_data)
            else:
                design_data = design.design_data  # Уже dict
            
            design_responses.append(DesignResponse(
                id=design.id,
                shop_id=design.shop_id,
                user_id=design.user_id,
                theme_name=design_data.get("theme_name", "custom"),
                primary_color=design_data.get("primary_color", "#ff6b35"),
                secondary_color=design_data.get("secondary_color", "#2d2d2d"),
                font_family=design_data.get("font_family", "system-ui"),
                blocks_data=design_data.get("blocks_data", []),
                is_active=design_data.get("is_active", True),
                created_at=design.created_at,
                updated_at=design.updated_at
            ))
        
        logger.info(f"🔒 Пользователь {current_user.telegram_id} запросил свои дизайны из БД: {len(design_responses)}")
        return design_responses
        
    except Exception as e:
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        logger.error(f"❌ Ошибка получения дизайнов для пользователя {user_info}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка получения дизайнов")

@router.get("/secure/constructor/templates", response_model=List[DesignResponse])
async def get_user_templates(
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Получить ТОЛЬКО шаблоны текущего пользователя из БД"""
    try:
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.user_id, d.design_data, d.created_at, d.updated_at
                FROM designs d
                WHERE d.user_id = :user_id AND d.is_template = true
                ORDER BY d.created_at DESC
            """),
            {"user_id": current_user.id}
        )
        
        templates = result.fetchall()
        template_responses = []
        
        for template in templates:
            # Безопасный парсинг JSON данных
            if isinstance(template.design_data, str):
                design_data = json.loads(template.design_data)
            else:
                design_data = template.design_data  # Уже dict
            
            template_responses.append(DesignResponse(
                id=template.id,
                shop_id=template.shop_id,
                user_id=template.user_id,
                theme_name=design_data.get("theme_name", "custom"),
                primary_color=design_data.get("primary_color", "#ff6b35"),
                secondary_color=design_data.get("secondary_color", "#2d2d2d"),
                font_family=design_data.get("font_family", "system-ui"),
                blocks_data=design_data.get("blocks_data", []),
                is_active=design_data.get("is_active", True),
                created_at=template.created_at,
                updated_at=template.updated_at
            ))
        
        logger.info(f"🔒 Пользователь {current_user.telegram_id} запросил свои шаблоны из БД: {len(template_responses)}")
        return template_responses
        
    except Exception as e:
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        logger.error(f"❌ Ошибка получения шаблонов для пользователя {user_info}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка получения шаблонов")

@router.get("/secure/constructor/designs/active")
async def get_active_design(
    user_name: str,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Получить активный дизайн пользователя"""
    try:
        # Получаем активный дизайн для пользователя
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.user_id, d.design_data, d.created_at, d.updated_at, s.name as shop_name
                FROM designs d
                JOIN shops s ON d.shop_id = s.id
                WHERE d.user_id = :user_id 
                AND JSON_EXTRACT(d.design_data, '$.is_active') = true
                ORDER BY d.updated_at DESC
                LIMIT 1
            """),
            {"user_id": current_user.id}
        )
        
        design = result.fetchone()
        
        if design:
            # Безопасный парсинг JSON данных
            if isinstance(design.design_data, str):
                design_data = json.loads(design.design_data)
            else:
                design_data = design.design_data  # Уже dict
            
            logger.info(f"🔒 Пользователь {current_user.telegram_id} получил активный дизайн {design.id}")
            
            return DesignResponse(
                id=design.id,
                shop_id=design.shop_id,
                user_id=design.user_id,
                theme_name=design_data.get("theme_name", "custom"),
                primary_color=design_data.get("primary_color", "#ff6b35"),
                secondary_color=design_data.get("secondary_color", "#2d2d2d"),
                font_family=design_data.get("font_family", "system-ui"),
                blocks_data=design_data.get("blocks_data", []),
                is_active=design_data.get("is_active", True),
                created_at=design.created_at,
                updated_at=design.updated_at
            )
        else:
            # Если нет активного дизайна, возвращаем пустой шаблон
            logger.info(f"🔒 Пользователь {current_user.telegram_id} не имеет активного дизайна, возвращаем пустой")
            return DesignResponse(
                id=0,
                shop_id=0,
                user_id=current_user.id,
                theme_name="custom",
                primary_color="#ff6b35",
                secondary_color="#2d2d2d",
                font_family="system-ui",
                blocks_data=[],
                is_active=False,
                created_at=datetime.now(timezone.utc),
                updated_at=datetime.now(timezone.utc)
            )
            
    except Exception as e:
        logger.error(f"❌ Ошибка получения активного дизайна для пользователя {current_user.telegram_id}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка получения активного дизайна")

# ВРЕМЕННЫЙ ENDPOINT БЕЗ АВТОРИЗАЦИИ ДЛЯ ТЕСТИРОВАНИЯ
@router.get("/test/designs/shop/{shop_id}")
async def get_shop_designs_test(
    shop_id: int,
    db: AsyncSession = Depends(get_db)
):
    """🧪 ТЕСТ: Получить дизайны для магазина без авторизации"""
    try:
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.user_id, d.name, d.description, d.design_data, d.created_at, d.updated_at
                FROM designs d
                WHERE d.shop_id = :shop_id
                ORDER BY d.updated_at DESC
            """),
            {"shop_id": shop_id}
        )
        
        designs = result.fetchall()
        design_responses = []
        
        for design in designs:
            if isinstance(design.design_data, str):
                design_data = json.loads(design.design_data)
            else:
                design_data = design.design_data
            
            design_responses.append({
                "id": design.id,
                "shop_id": design.shop_id,
                "user_id": design.user_id,
                "name": design.name,
                "description": design.description or "",
                "theme_name": design_data.get("theme_name", "custom"),
                "primary_color": design_data.get("primary_color", "#ff6b35"),
                "secondary_color": design_data.get("secondary_color", "#2d2d2d"),
                "font_family": design_data.get("font_family", "system-ui"),
                "blocks_data": design_data.get("blocks_data", []),
                "is_active": design_data.get("is_active", True),
                "created_at": design.created_at,
                "updated_at": design.updated_at
            })
        
        return {"designs": design_responses, "count": len(design_responses)}
        
    except Exception as e:
        logger.error(f"❌ Ошибка получения дизайнов для магазина {shop_id}: {e}")
        return {"error": str(e), "designs": [], "count": 0}

@router.get("/secure/constructor/designs/shop/{shop_id}", response_model=List[DesignResponse])
async def get_shop_designs(
    shop_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Получить дизайны для конкретного магазина пользователя"""
    try:
        # Проверяем, что магазин принадлежит пользователю
        result = await db.execute(
            select(Shop).where(
                and_(Shop.id == shop_id, Shop.user_id == current_user.id)
            )
        )
        shop = result.scalar_one_or_none()
        
        if not shop:
            logger.warning(f"⚠️ Пользователь {current_user.telegram_id} пытался получить дизайны чужого магазина {shop_id}")
            raise HTTPException(status_code=403, detail="У вас нет доступа к этому магазину")
        
        # Получаем дизайны для магазина
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.user_id, d.name, d.description, d.design_data, d.created_at, d.updated_at
                FROM designs d
                WHERE d.shop_id = :shop_id AND d.user_id = :user_id AND d.is_template = false
                ORDER BY d.updated_at DESC
            """),
            {"shop_id": shop_id, "user_id": current_user.id}
        )
        
        designs = result.fetchall()
        design_responses = []
        
        for design in designs:
            # Безопасный парсинг JSON данных
            if isinstance(design.design_data, str):
                design_data = json.loads(design.design_data)
            else:
                design_data = design.design_data  # Уже dict
            
            design_responses.append(DesignResponse(
                id=design.id,
                shop_id=design.shop_id,
                user_id=design.user_id,
                name=design.name,
                description=design.description,
                theme_name=design_data.get("theme_name", "custom"),
                primary_color=design_data.get("primary_color", "#ff6b35"),
                secondary_color=design_data.get("secondary_color", "#2d2d2d"),
                font_family=design_data.get("font_family", "system-ui"),
                blocks_data=design_data.get("blocks_data", []),
                is_active=design_data.get("is_active", True),
                page_settings=design_data.get("page_settings"),  # Настройки страниц ✅
                created_at=design.created_at,
                updated_at=design.updated_at
            ))
        
        logger.info(f"🔒 Пользователь {current_user.telegram_id} получил {len(design_responses)} дизайнов для магазина {shop_id}")
        return design_responses
        
    except HTTPException as e:
        raise e
    except Exception as e:
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        logger.error(f"❌ Ошибка получения дизайнов магазина {shop_id} для пользователя {user_info}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка получения дизайнов магазина")

@router.delete("/secure/constructor/designs/{design_id}")
async def delete_design_secure(
    design_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Удалить дизайн ТОЛЬКО если он принадлежит пользователю"""
    try:
        # Проверяем, что дизайн принадлежит пользователю
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.name
                FROM designs d
                WHERE d.id = :design_id AND d.user_id = :user_id
            """),
            {"design_id": design_id, "user_id": current_user.id}
        )
        design = result.fetchone()
        
        if not design:
            logger.warning(f"⚠️ Пользователь {current_user.telegram_id} пытался удалить чужой дизайн {design_id}")
            raise HTTPException(status_code=404, detail="Дизайн не найден или у вас нет к нему доступа")
        
        # Удаляем дизайн
        await db.execute(
            text("DELETE FROM designs WHERE id = :design_id AND user_id = :user_id"),
            {"design_id": design_id, "user_id": current_user.id}
        )
        
        await db.commit()
        
        logger.info(f"🔒 Пользователь {current_user.telegram_id} удалил дизайн {design_id} '{design.name}' для магазина {design.shop_id}")
        
        return {"success": True, "message": f"Дизайн '{design.name}' успешно удален"}
        
    except HTTPException as e:
        await db.rollback()
        raise e
    except Exception as e:
        await db.rollback()
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        logger.error(f"❌ Ошибка удаления дизайна {design_id} для пользователя {user_info}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка удаления дизайна")

@router.post("/secure/constructor/designs/{design_id}/duplicate", response_model=DesignResponse)
async def duplicate_design_secure(
    design_id: int,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🔒 БЕЗОПАСНО: Дублировать дизайн ТОЛЬКО если он принадлежит пользователю"""
    try:
        # Получаем оригинальный дизайн
        result = await db.execute(
            text("""
                SELECT d.id, d.shop_id, d.user_id, d.name, d.description, d.design_data
                FROM designs d
                WHERE d.id = :design_id AND d.user_id = :user_id
            """),
            {"design_id": design_id, "user_id": current_user.id}
        )
        original_design = result.fetchone()
        
        if not original_design:
            logger.warning(f"⚠️ Пользователь {current_user.telegram_id} пытался дублировать чужой дизайн {design_id}")
            raise HTTPException(status_code=404, detail="Дизайн не найден или у вас нет к нему доступа")
        
        # Создаем копию дизайна
        new_name = f"{original_design.name} (копия)"
        new_description = f"Копия дизайна '{original_design.name}'"
        
        insert_query = text("""
            INSERT INTO designs (
                user_id, shop_id, name, description, design_data, 
                is_template, is_public, created_at, updated_at
            ) VALUES (
                :user_id, :shop_id, :name, :description, :design_data,
                false, false, :created_at, :updated_at
            ) RETURNING id, created_at, updated_at
        """)
        
        result = await db.execute(insert_query, {
            "user_id": current_user.id,
            "shop_id": original_design.shop_id,
            "name": new_name,
            "description": new_description,
            "design_data": original_design.design_data,
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc)
        })
        
        new_design = result.fetchone()
        if not new_design:
            raise HTTPException(status_code=500, detail="Ошибка создания копии дизайна")
        
        await db.commit()
        
        # Парсим данные дизайна для ответа
        if isinstance(original_design.design_data, str):
            design_data = json.loads(original_design.design_data)
        else:
            design_data = original_design.design_data
        
        logger.info(f"🔒 Пользователь {current_user.telegram_id} создал копию дизайна {design_id} -> {new_design[0]}")
        
        return DesignResponse(
            id=new_design[0],
            shop_id=original_design.shop_id,
            user_id=current_user.id,
            name=new_name,
            description=new_description,
            theme_name=design_data.get("theme_name", "custom"),
            primary_color=design_data.get("primary_color", "#ff6b35"),
            secondary_color=design_data.get("secondary_color", "#2d2d2d"),
            font_family=design_data.get("font_family", "system-ui"),
            blocks_data=design_data.get("blocks_data", []),
            is_active=design_data.get("is_active", True),
            created_at=new_design[1],
            updated_at=new_design[2]
        )
        
    except HTTPException as e:
        await db.rollback()
        raise e
    except Exception as e:
        await db.rollback()
        user_info = f"ID:{current_user.id}|TG:{current_user.telegram_id}"
        logger.error(f"❌ Ошибка дублирования дизайна {design_id} для пользователя {user_info}: {e}")
        raise HTTPException(status_code=500, detail="Ошибка дублирования дизайна") 