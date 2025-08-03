#!/usr/bin/env python3
"""
🌍 Роуты для работы с категориями товаров
"""

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import and_
from typing import List, Optional
import logging

# Добавляем путь к shared модулям
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
shared_path = os.path.join(current_dir, "..", "..", "config")
sys.path.insert(0, shared_path)

from shared.auth.db_code_auth import get_current_user_by_session
from shared.models.user import User
from shared.models.shop import Shop
from shared.models.category import ShopCategory
from shared.utils.database import get_db
from routes.models import (
    CategoryCreate, CategoryResponse, CategoryTreeResponse, 
    CategoryUpdateRequest, CategoryImageUpload
)

# Настройка логирования
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter()

# ===== УТИЛИТАРНЫЕ ФУНКЦИИ =====

def build_category_tree(categories: List[ShopCategory]) -> List[CategoryTreeResponse]:
    """Построение дерева категорий из плоского списка"""
    
    print(f"🔍 BUILD_CATEGORY_TREE: Всего категорий: {len(categories)}")
    for cat in categories:
        parent_info = f" → parent: {cat.parent_id}" if cat.parent_id else " (корневая)"
        print(f"   📂 ID:{cat.id} '{cat.name}' level:{cat.level}{parent_info}")
    
    def build_tree_recursive(parent_id: Optional[int] = None) -> List[CategoryTreeResponse]:
        children = []
        print(f"🔄 Ищу детей для parent_id: {parent_id}")
        
        for category in categories:
            if category.parent_id == parent_id:
                print(f"   ✅ Найден ребенок: ID:{category.id} '{category.name}' для parent_id:{parent_id}")
                
                tree_item = CategoryTreeResponse(
                    id=category.id,
                    name=category.name,
                    description=category.description,
                    image_url=category.image_url,
                    level=category.level,
                    products_count=category.products_count,
                    is_active=category.is_active,
                    children=build_tree_recursive(category.id)
                )
                children.append(tree_item)
            
        print(f"📊 Для parent_id:{parent_id} найдено детей: {len(children)}")
        return children
    
    result = build_tree_recursive()
    print(f"🌳 ИТОГОВОЕ ДЕРЕВО: {len(result)} корневых элементов")
    
    # Печатаем структуру дерева для отладки
    def print_tree_structure(items, level=0):
        for item in items:
            indent = "  " * level
            children_count = len(item.children) if item.children else 0
            print(f"   {indent}🔸 {item.name} (ID: {item.id}, children: {children_count})")
            if item.children:
                print_tree_structure(item.children, level + 1)
    
    print("📋 СТРУКТУРА ДЕРЕВА:")
    print_tree_structure(result)
    
    return result

def calculate_category_level(parent_id: Optional[int], categories: List[ShopCategory]) -> int:
    """Рассчитать уровень категории на основе родительской"""
    if parent_id is None:
        return 1
    
    parent = next((c for c in categories if c.id == parent_id), None)
    return parent.level + 1 if parent else 1

def validate_category_hierarchy(parent_id: Optional[int], categories: List[ShopCategory]) -> bool:
    """Проверить, что иерархия не превышает 3 уровня"""
    if parent_id is None:
        return True
    
    parent = next((c for c in categories if c.id == parent_id), None)
    return parent.level < 3 if parent else True

# ===== РОУТЫ =====

@router.get("/secure/categories/tree", response_model=List[CategoryTreeResponse])
async def get_categories_tree(
    shop_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Получить иерархическое дерево категорий"""
    
    logger.info(f"🌳 ЗАПРОС ДЕРЕВА КАТЕГОРИЙ | shop_id: {shop_id} | user_id: {current_user.id} | telegram_id: {current_user.telegram_id}")
    
    # Проверяем права доступа к магазину
    shop_query = select(Shop).where(and_(Shop.id == shop_id, Shop.user_id == current_user.id))
    result = await db.execute(shop_query)
    shop = result.scalars().first()
    
    if not shop:
        logger.error(f"❌ ДОСТУП ЗАПРЕЩЕН | shop_id: {shop_id} не принадлежит user_id: {current_user.id}")
        raise HTTPException(
            status_code=404,
            detail="Магазин не найден или не принадлежит пользователю"
        )
    
    logger.info(f"✅ ДОСТУП РАЗРЕШЕН | shop: {shop.name}")
    
    # Получаем все категории магазина (включая неактивные)
    categories_query = select(ShopCategory).where(
        ShopCategory.shop_id == shop_id
    ).order_by(ShopCategory.level, ShopCategory.position, ShopCategory.name)
    
    result = await db.execute(categories_query)
    categories = result.scalars().all()
    
    logger.info(f"📊 НАЙДЕНО КАТЕГОРИЙ | всего: {len(categories)} активных")
    
    # Логируем каждую категорию для отладки
    for cat in categories:
        parent_info = f" → parent: {cat.parent_id}" if cat.parent_id else ""
        logger.info(f"   📂 ID:{cat.id} '{cat.name}' level:{cat.level}{parent_info}")
    
    # Строим дерево
    tree = build_category_tree(list(categories))
    
    logger.info(f"🌳 ПОСТРОЕНО ДЕРЕВО | корневых элементов: {len(tree)}")
    
    # Логируем структуру дерева
    def log_tree(items, level=0):
        for item in items:
            indent = "  " * level
            children_count = len(item.children) if item.children else 0
            logger.info(f"   {indent}🔸 {item.name} (ID: {item.id}, children: {children_count})")
            if item.children:
                log_tree(item.children, level + 1)
    
    log_tree(tree)
    
    logger.info(f"✅ ВОЗВРАЩАЕМ ДЕРЕВО | JSON size: {len(str(tree))} chars")
    return tree

@router.get("/secure/categories", response_model=List[CategoryResponse])
async def get_shop_categories(
    shop_id: int,
    parent_id: Optional[int] = None,
    all_categories: bool = False,
    request: Request = None,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Получить список категорий магазина"""
    
    logger.info(f"📂 Запрос категорий для магазина {shop_id}, parent_id={parent_id}")
    
    # Проверяем права доступа к магазину
    shop_query = select(Shop).where(and_(Shop.id == shop_id, Shop.user_id == current_user.id))
    result = await db.execute(shop_query)
    shop = result.scalars().first()
    
    if not shop:
        logger.error(f"❌ Магазин {shop_id} не найден или не принадлежит пользователю {current_user.id}")
        raise HTTPException(
            status_code=404,
            detail="Магазин не найден или не принадлежит пользователю"
        )
    
    # Формируем условия запроса (включая неактивные категории)
    query_conditions = [
        ShopCategory.shop_id == shop_id
    ]
    
    # Фильтруем по родительской категории
    if not all_categories:
        if parent_id is not None:
            query_conditions.append(ShopCategory.parent_id == parent_id)
        else:
            query_conditions.append(ShopCategory.parent_id.is_(None))
    # Если all_categories=True, не добавляем фильтр по parent_id
    
    categories_query = select(ShopCategory).where(and_(*query_conditions)).order_by(
        ShopCategory.position, ShopCategory.name
    )
    
    result = await db.execute(categories_query)
    categories = result.scalars().all()
    
    logger.info(f"📂 Найдено категорий для магазина {shop_id} (parent_id={parent_id}): {len(categories)}")
    
    # Преобразуем в формат ответа
    response_categories = []
    for category in categories:
        response_categories.append(CategoryResponse(
            id=category.id,
            name=category.name,
            description=category.description,
            shop_id=category.shop_id,
            parent_id=category.parent_id,
            level=category.level,
            image_url=category.image_url,
            image_storage_id=category.image_storage_id,
            is_active=category.is_active,
            position=category.position,
            products_count=category.products_count,
            children_count=category.children_count,
            created_at=category.created_at,
            updated_at=category.updated_at,
            can_have_children=category.can_have_children(),
            full_path=[]  # Temporary fix: avoid async DB call in sync context
        ))
    
    return response_categories

@router.post("/secure/categories", response_model=CategoryResponse)
async def create_category(
    category_data: CategoryCreate,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Создать новую категорию"""
    
    logger.info(f"📝 Создание категории: {category_data.name} для магазина {category_data.shop_id}")
    
    # Проверяем права доступа к магазину
    shop_query = select(Shop).where(
        and_(Shop.id == category_data.shop_id, Shop.user_id == current_user.id)
    )
    result = await db.execute(shop_query)
    shop = result.scalars().first()
    
    if not shop:
        logger.error(f"❌ Магазин {category_data.shop_id} не найден или не принадлежит пользователю {current_user.id}")
        raise HTTPException(
            status_code=404,
            detail="Магазин не найден или не принадлежит пользователю"
        )
    
    # Получаем все категории для валидации
    categories_query = select(ShopCategory).where(ShopCategory.shop_id == category_data.shop_id)
    result = await db.execute(categories_query)
    existing_categories = result.scalars().all()
    
    # Проверяем ограничения иерархии
    if not validate_category_hierarchy(category_data.parent_id, existing_categories):
        logger.error(f"❌ Попытка создать категорию с нарушением иерархии (>3 уровней)")
        raise HTTPException(
            status_code=400,
            detail="Максимальная глубина иерархии - 3 уровня"
        )
    
    # Рассчитываем уровень категории
    level = calculate_category_level(category_data.parent_id, existing_categories)
    
    # Создаем категорию
    new_category = ShopCategory(
        name=category_data.name,
        description=category_data.description,
        shop_id=category_data.shop_id,
        parent_id=category_data.parent_id,
        level=level,
        is_active=category_data.is_active,
        position=0,  # По умолчанию
        products_count=0,
        children_count=0
    )
    
    db.add(new_category)
    await db.commit()
    await db.refresh(new_category)
    
    logger.info(f"✅ Создана категория ID:{new_category.id} '{new_category.name}'")
    
    # Возвращаем созданную категорию
    return CategoryResponse(
        id=new_category.id,
        name=new_category.name,
        description=new_category.description,
        shop_id=new_category.shop_id,
        parent_id=new_category.parent_id,
        level=new_category.level,
        image_url=new_category.image_url,
        image_storage_id=new_category.image_storage_id,
        is_active=new_category.is_active,
        position=new_category.position,
        products_count=new_category.products_count,
        children_count=new_category.children_count,
        created_at=new_category.created_at,
        updated_at=new_category.updated_at,
        can_have_children=new_category.can_have_children(),
        full_path=[]  # Temporary fix: avoid async DB call in sync context
    )

@router.get("/secure/categories/{category_id}", response_model=CategoryResponse)
async def get_category(
    category_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Получить категорию по ID"""
    
    logger.info(f"🔍 Запрос категории ID:{category_id}")
    
    # Ищем категорию
    category_query = select(ShopCategory).where(ShopCategory.id == category_id)
    result = await db.execute(category_query)
    category = result.scalars().first()
    
    if not category:
        logger.error(f"❌ Категория ID:{category_id} не найдена")
        raise HTTPException(status_code=404, detail="Категория не найдена")
    
    # Проверяем права доступа к магазину
    shop_query = select(Shop).where(and_(Shop.id == category.shop_id, Shop.user_id == current_user.id))
    result = await db.execute(shop_query)
    shop = result.scalars().first()
    
    if not shop:
        logger.error(f"❌ Нет доступа к магазину ID:{category.shop_id} для пользователя {current_user.id}")
        raise HTTPException(
            status_code=403,
            detail="Нет доступа к этой категории"
        )
    
    logger.info(f"✅ Найдена категория ID:{category_id} '{category.name}'")
    
    return CategoryResponse(
        id=category.id,
        name=category.name,
        description=category.description,
        shop_id=category.shop_id,
        parent_id=category.parent_id,
        level=category.level,
        image_url=category.image_url,
        image_storage_id=category.image_storage_id,
        is_active=category.is_active,
        position=category.position,
        products_count=category.products_count,
        children_count=category.children_count,
        created_at=category.created_at,
        updated_at=category.updated_at,
        can_have_children=category.can_have_children(),
        full_path=[]  # Temporary fix: avoid async DB call in sync context
    )

@router.put("/secure/categories/{category_id}", response_model=CategoryResponse)
async def update_category(
    category_id: int,
    category_data: CategoryUpdateRequest,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Обновить категорию"""
    
    logger.info(f"📝 Обновление категории ID:{category_id}")
    
    # Ищем категорию
    category_query = select(ShopCategory).where(ShopCategory.id == category_id)
    result = await db.execute(category_query)
    category = result.scalars().first()
    
    if not category:
        logger.error(f"❌ Категория ID:{category_id} не найдена")
        raise HTTPException(status_code=404, detail="Категория не найдена")
    
    # Проверяем права доступа к магазину
    shop_query = select(Shop).where(and_(Shop.id == category.shop_id, Shop.user_id == current_user.id))
    result = await db.execute(shop_query)
    shop = result.scalars().first()
    
    if not shop:
        logger.error(f"❌ Нет доступа к магазину ID:{category.shop_id} для пользователя {current_user.id}")
        raise HTTPException(
            status_code=403,
            detail="Нет доступа к этой категории"
        )
    
    # Обновляем поля
    if category_data.name is not None:
        category.name = category_data.name
    if category_data.description is not None:
        category.description = category_data.description
    if category_data.is_active is not None:
        category.is_active = category_data.is_active
    
    await db.commit()
    await db.refresh(category)
    
    logger.info(f"✅ Обновлена категория ID:{category_id} '{category.name}'")
    
    return CategoryResponse(
        id=category.id,
        name=category.name,
        description=category.description,
        shop_id=category.shop_id,
        parent_id=category.parent_id,
        level=category.level,
        image_url=category.image_url,
        image_storage_id=category.image_storage_id,
        is_active=category.is_active,
        position=category.position,
        products_count=category.products_count,
        children_count=category.children_count,
        created_at=category.created_at,
        updated_at=category.updated_at,
        can_have_children=category.can_have_children(),
        full_path=[]  # Temporary fix: avoid async DB call in sync context
    )

@router.delete("/secure/categories/{category_id}")
async def delete_category(
    category_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Удалить категорию"""
    
    logger.info(f"🗑️ Удаление категории ID:{category_id}")
    
    # Ищем категорию
    category_query = select(ShopCategory).where(ShopCategory.id == category_id)
    result = await db.execute(category_query)
    category = result.scalars().first()
    
    if not category:
        logger.error(f"❌ Категория ID:{category_id} не найдена")
        raise HTTPException(status_code=404, detail="Категория не найдена")
    
    # Проверяем права доступа к магазину
    shop_query = select(Shop).where(and_(Shop.id == category.shop_id, Shop.user_id == current_user.id))
    result = await db.execute(shop_query)
    shop = result.scalars().first()
    
    if not shop:
        logger.error(f"❌ Нет доступа к магазину ID:{category.shop_id} для пользователя {current_user.id}")
        raise HTTPException(
            status_code=403,
            detail="Нет доступа к этой категории"
        )
    
    # Проверяем, есть ли подкатегории
    children_query = select(ShopCategory).where(ShopCategory.parent_id == category_id)
    result = await db.execute(children_query)
    children = result.scalars().all()
    
    if children:
        logger.error(f"❌ Попытка удалить категорию ID:{category_id} с подкатегориями")
        raise HTTPException(
            status_code=400,
            detail="Нельзя удалить категорию с подкатегориями"
        )
    
    # Удаляем (soft delete - помечаем как неактивную)
    category.is_active = False
    await db.commit()
    
    logger.info(f"✅ Удалена категория ID:{category_id} '{category.name}'")
    
    return {"message": "Категория успешно удалена"}

# ===== ENDPOINT ДЛЯ ЗАГРУЗКИ ИЗОБРАЖЕНИЙ =====

@router.post("/secure/categories/{category_id}/upload-image")
async def upload_category_image(
    category_id: int,
    image_data: CategoryImageUpload,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """Привязать загруженное изображение к категории"""
    
    logger.info(f"🖼️ Привязка изображения к категории ID:{category_id}")
    
    # Ищем категорию
    category_query = select(ShopCategory).where(ShopCategory.id == category_id)
    result = await db.execute(category_query)
    category = result.scalars().first()
    
    if not category:
        logger.error(f"❌ Категория ID:{category_id} не найдена")
        raise HTTPException(status_code=404, detail="Категория не найдена")
    
    # Проверяем права доступа к магазину
    shop_query = select(Shop).where(and_(Shop.id == category.shop_id, Shop.user_id == current_user.id))
    result = await db.execute(shop_query)
    shop = result.scalars().first()
    
    if not shop:
        logger.error(f"❌ Нет доступа к магазину ID:{category.shop_id} для пользователя {current_user.id}")
        raise HTTPException(
            status_code=403,
            detail="Нет доступа к этой категории"
        )
    
    # Обновляем изображение
    category.image_storage_id = image_data.image_storage_id
    category.image_url = f"https://s3.ru1.storage.beget.cloud/1f406618ba2b-morbid-gwen/{image_data.image_storage_id}"
    
    await db.commit()
    await db.refresh(category)
    
    logger.info(f"✅ Изображение привязано к категории ID:{category_id}")
    
    return {"message": "Изображение успешно привязано к категории"}


# ===== ПУБЛИЧНЫЕ РОУТЫ (для SSR и WebApp) =====

@router.get("/api/public/categories/{shop_id}", response_model=List[CategoryResponse])
async def get_public_categories(
    shop_id: int,
    db: AsyncSession = Depends(get_db)
):
    """Получить публичный список категорий магазина (только активные)"""
    
    logger.info(f"🌐 PUBLIC: Запрос категорий для магазина {shop_id}")
    
    # Проверяем существование магазина
    shop_query = select(Shop).where(Shop.id == shop_id)
    result = await db.execute(shop_query)
    shop = result.scalars().first()
    
    if not shop:
        logger.error(f"❌ PUBLIC: Магазин {shop_id} не найден")
        raise HTTPException(status_code=404, detail="Магазин не найден")
    
    # Получаем только активные категории
    categories_query = select(ShopCategory).where(
        and_(
            ShopCategory.shop_id == shop_id,
            ShopCategory.is_active == True
        )
    ).order_by(ShopCategory.position, ShopCategory.name)
    
    result = await db.execute(categories_query)
    categories = result.scalars().all()
    
    logger.info(f"📂 PUBLIC: Найдено {len(categories)} активных категорий")
    
    # Преобразуем в формат ответа
    response_categories = []
    for category in categories:
        response_categories.append(CategoryResponse(
            id=category.id,
            name=category.name,
            description=category.description,
            shop_id=category.shop_id,
            parent_id=category.parent_id,
            level=category.level,
            image_url=category.image_url,
            image_storage_id=category.image_storage_id,
            is_active=category.is_active,
            position=category.position,
            products_count=category.products_count,
            children_count=category.children_count,
            created_at=category.created_at,
            updated_at=category.updated_at,
            can_have_children=category.can_have_children(),
            full_path=[]
        ))
    
    return response_categories 