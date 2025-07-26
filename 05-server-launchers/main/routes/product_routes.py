"""
📦 Product API Routes для TeleShop Constructor
Модуль для работы с товарами магазинов
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, text
from typing import List
from datetime import datetime, timezone
import logging
import json

# Импорты из shared модулей (сохраняем все пути как в других модулях)
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(os.path.dirname(os.path.dirname(current_dir)), "config")
sys.path.insert(0, config_path)

from shared.auth.db_code_auth import get_current_user_by_session
from shared.models.user import User
from shared.models.shop import Shop
from shared.models.product import Product
from shared.utils.database import get_db

# Импорты моделей из локального файла
from .models import ProductCreate, ProductResponse
from .utils import log_request, log_api_error

# Настройка логирования
logger = logging.getLogger("product_routes")

# Создаем роутер
router = APIRouter()

@router.get("/secure/products", response_model=List[ProductResponse])
async def get_shop_products(
    shop_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """📦 Получить все товары магазина (бота)"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Проверяем что магазин принадлежит пользователю
        shop_query = select(Shop).where(
            and_(Shop.id == shop_id, Shop.user_id == current_user.id)
        )
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(
                status_code=404,
                detail="Магазин не найден или не принадлежит пользователю"
            )
        
        # Получаем товары из БД (используем SQL запрос со всеми полями)
        products_query = text("""
            SELECT id, shop_id, category_id, name, description, price, currency, image_url, images,
                   is_available, stock_quantity, sku, old_price, brand, product_type, tags, unit,
                   weight, weight_unit, dimensions_length, dimensions_width, dimensions_height, dimensions_unit,
                   condition, warranty_months, material, clothing_sizes, shoe_sizes, color,
                   file_size, file_size_unit, file_format, access_duration, download_link, system_requirements,
                   calories, spiciness, cooking_time, ingredients, allergens, portion_weight,
                   service_duration, service_duration_unit, requirements, included, venue, duration, age_restrictions,
                   subscription_features, is_digital, is_new, is_popular, is_on_order, in_stock, stock_type,
                   has_variants, has_variations, variations, attributes, custom_prices, created_at, updated_at
            FROM products 
            WHERE shop_id = :shop_id AND (is_available IS NULL OR is_available = true)
            ORDER BY created_at DESC
        """)
        
        result = await db.execute(products_query, {"shop_id": shop_id})
        products = result.fetchall()
        
        logger.info(f"📦 Найдено товаров для магазина {shop_id}: {len(products)}")
        
        # Функция для десериализации данных из JSON
        def deserialize_from_json(data):
            if isinstance(data, str):
                try:
                    return json.loads(data)
                except (json.JSONDecodeError, TypeError):
                    return []
            return data if data is not None else []
        
        return [
            ProductResponse(
                # Основные поля
                id=product[0],
                name=product[3],
                description=product[4],
                price=float(product[5]) if product[5] else 0.0,
                old_price=float(product[12]) if product[12] else 0.0,
                currency=product[6] or "RUB",
                category_id=product[2] if product[2] else 0,
                shop_id=product[1],
                image_url=product[7],
                images=deserialize_from_json(product[8]),
                brand=product[13],
                product_type=product[14] or "physical",
                tags=deserialize_from_json(product[15]),
                unit=product[16] or "штука",
                sku=product[11],
                
                # Физические товары
                weight=float(product[17]) if product[17] else 0.0,
                weight_unit=product[18] or "kg",
                dimensions_length=float(product[19]) if product[19] else 0.0,
                dimensions_width=float(product[20]) if product[20] else 0.0,
                dimensions_height=float(product[21]) if product[21] else 0.0,
                dimensions_unit=product[22] or "cm",
                condition=product[23] or "new",
                warranty_months=product[24] if product[24] else 0,
                material=product[25],
                clothing_sizes=deserialize_from_json(product[26]),
                shoe_sizes=deserialize_from_json(product[27]),
                color=product[28],
                
                # Цифровые товары
                file_size=float(product[29]) if product[29] else 0.0,
                file_size_unit=product[30] or "MB",
                file_format=product[31],
                access_duration=product[32] if product[32] else 0,
                download_link=product[33],
                system_requirements=product[34],
                
                # Еда
                calories=product[35] if product[35] else 0,
                spiciness=product[36] or "mild",
                cooking_time=product[37] if product[37] else 0,
                ingredients=deserialize_from_json(product[38]),
                allergens=deserialize_from_json(product[39]),
                portion_weight=product[40],
                
                # Услуги
                service_duration=product[41] if product[41] else 0,
                service_duration_unit=product[42] or "minutes",
                requirements=product[43],
                included=product[44],
                venue=product[45],
                duration=product[46],
                age_restrictions=product[47],
                
                # Подписки
                subscription_features=deserialize_from_json(product[48]),
                
                # Статусы
                is_active=product[9] if product[9] is not None else True,
                is_digital=product[49] if product[49] is not None else False,
                is_new=product[50] if product[50] is not None else False,
                is_popular=product[51] if product[51] is not None else False,
                is_on_order=product[52] if product[52] is not None else False,
                in_stock=product[53] if product[53] is not None else True,
                stock_type=product[54] or "limited",
                stock_quantity=product[10] if product[10] else 0,
                
                # Вариации
                has_variants=product[55] if product[55] is not None else False,
                has_variations=product[56] if product[56] is not None else False,
                variations=deserialize_from_json(product[57]),
                attributes=deserialize_from_json(product[58]),
                
                # Кастомные цены
                custom_prices=deserialize_from_json(product[59]),
                
                # Системные поля
                created_at=product[60] if product[60] else datetime.now(timezone.utc),
                updated_at=product[61] if product[61] else datetime.now(timezone.utc)
            )
            for product in products
        ]
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/products", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка получения товаров")

@router.post("/secure/products", response_model=ProductResponse)
async def create_product(
    product_data: ProductCreate,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """📦 Создать новый товар"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Проверяем что магазин принадлежит пользователю
        shop_query = select(Shop).where(
            and_(Shop.id == product_data.shop_id, Shop.user_id == current_user.id)
        )
        result = await db.execute(shop_query)
        shop = result.scalar_one_or_none()
        
        if not shop:
            raise HTTPException(
                status_code=404,
                detail="Магазин не найден или не принадлежит пользователю"
            )
        
        # Создаем новый товар используя SQL запрос с всеми полями
        insert_query = text("""
            INSERT INTO products (
                shop_id, category_id, name, description, price, old_price, currency, 
                image_url, is_available, stock_quantity, sku, brand, product_type, tags, unit,
                weight, weight_unit, dimensions_length, dimensions_width, dimensions_height, dimensions_unit,
                condition, warranty_months, material, clothing_sizes, shoe_sizes, color,
                file_size, file_size_unit, file_format, access_duration, download_link, system_requirements,
                calories, spiciness, cooking_time, ingredients, allergens, portion_weight,
                service_duration, service_duration_unit, requirements, included, venue, duration, age_restrictions,
                subscription_features, is_digital, is_new, is_popular, is_on_order, in_stock, stock_type,
                has_variants, has_variations, variations, attributes, custom_prices, created_at, updated_at
            )
            VALUES (
                :shop_id, :category_id, :name, :description, :price, :old_price, :currency,
                :image_url, :is_available, :stock_quantity, :sku, :brand, :product_type, :tags, :unit,
                :weight, :weight_unit, :dimensions_length, :dimensions_width, :dimensions_height, :dimensions_unit,
                :condition, :warranty_months, :material, :clothing_sizes, :shoe_sizes, :color,
                :file_size, :file_size_unit, :file_format, :access_duration, :download_link, :system_requirements,
                :calories, :spiciness, :cooking_time, :ingredients, :allergens, :portion_weight,
                :service_duration, :service_duration_unit, :requirements, :included, :venue, :duration, :age_restrictions,
                :subscription_features, :is_digital, :is_new, :is_popular, :is_on_order, :in_stock, :stock_type,
                :has_variants, :has_variations, :variations, :attributes, :custom_prices, :created_at, :updated_at
            )
            RETURNING id
        """)
        
        # РЕАЛЬНАЯ структура БД (по результатам анализа)
        # JSON поля - отправляем JSON строки
        JSON_FIELDS = ['tags', 'images', 'specifications']
        # ARRAY поля - отправляем списки Python
        ARRAY_FIELDS = ['clothing_sizes', 'shoe_sizes', 'ingredients', 'allergens', 'subscription_features']
        # JSONB поля - отправляем JSON строки
        JSONB_FIELDS = ['variations', 'attributes', 'custom_prices']
        
        # Функция для правильной сериализации в зависимости от типа поля
        def serialize_field(field_name, data):
            """Правильная сериализация в зависимости от типа поля"""
            if field_name in JSON_FIELDS:
                # Для json полей возвращаем JSON строку
                if isinstance(data, list):
                    return json.dumps(data) if data else '[]'
                elif isinstance(data, str):
                    return data
                else:
                    return '[]' if data is None else str(data)
            
            elif field_name in ARRAY_FIELDS:
                # Для array полей возвращаем список Python
                if isinstance(data, list):
                    return data
                elif isinstance(data, str):
                    try:
                        return json.loads(data)
                    except:
                        return []
                else:
                    return [] if data is None else data
            
            elif field_name in JSONB_FIELDS:
                # Для jsonb полей возвращаем JSON строку
                if isinstance(data, list):
                    return json.dumps(data) if data else '[]'
                elif isinstance(data, str):
                    return data
                else:
                    return '[]' if data is None else str(data)
            
            else:
                # Для остальных полей возвращаем как есть
                return data
        
        # Функция для десериализации данных из JSON
        def deserialize_from_json(data):
            if isinstance(data, str):
                try:
                    return json.loads(data)
                except (json.JSONDecodeError, TypeError):
                    return []
            return data if data is not None else []
        
        result = await db.execute(insert_query, {
            "shop_id": product_data.shop_id,
            "category_id": product_data.category_id,
            "name": product_data.name,
            "description": product_data.description,
            "price": product_data.price,
            "old_price": product_data.old_price,
            "currency": product_data.currency,
            "image_url": product_data.image_url,
            "is_available": getattr(product_data, 'is_active', True),
            "stock_quantity": getattr(product_data, 'stock_quantity', 0),
            "sku": product_data.sku,
            "brand": product_data.brand,
            "product_type": product_data.product_type,
            "tags": serialize_field('tags', getattr(product_data, 'tags', [])),
            "unit": product_data.unit,
            
            # Физические товары
            "weight": product_data.weight,
            "weight_unit": product_data.weight_unit,
            "dimensions_length": product_data.dimensions_length,
            "dimensions_width": product_data.dimensions_width,
            "dimensions_height": product_data.dimensions_height,
            "dimensions_unit": product_data.dimensions_unit,
            "condition": product_data.condition,
            "warranty_months": product_data.warranty_months,
            "material": product_data.material,
            "clothing_sizes": serialize_field('clothing_sizes', getattr(product_data, 'clothing_sizes', [])),
            "shoe_sizes": serialize_field('shoe_sizes', getattr(product_data, 'shoe_sizes', [])),
            "color": product_data.color,
            
            # Цифровые товары
            "file_size": product_data.file_size,
            "file_size_unit": product_data.file_size_unit,
            "file_format": product_data.file_format,
            "access_duration": product_data.access_duration,
            "download_link": product_data.download_link,
            "system_requirements": product_data.system_requirements,
            
            # Еда
            "calories": product_data.calories,
            "spiciness": product_data.spiciness,
            "cooking_time": product_data.cooking_time,
            "ingredients": serialize_field('ingredients', getattr(product_data, 'ingredients', [])),
            "allergens": serialize_field('allergens', getattr(product_data, 'allergens', [])),
            "portion_weight": product_data.portion_weight,
            
            # Услуги
            "service_duration": product_data.service_duration,
            "service_duration_unit": product_data.service_duration_unit,
            "requirements": product_data.requirements,
            "included": product_data.included,
            "venue": product_data.venue,
            "duration": product_data.duration,
            "age_restrictions": product_data.age_restrictions,
            
            # Подписки
            "subscription_features": serialize_field('subscription_features', product_data.subscription_features),
            
            # Статусы
            "is_digital": getattr(product_data, 'is_digital', False),
            "is_new": getattr(product_data, 'is_new', False),
            "is_popular": getattr(product_data, 'is_popular', False),
            "is_on_order": getattr(product_data, 'is_on_order', False),
            "in_stock": getattr(product_data, 'in_stock', True),
            "stock_type": getattr(product_data, 'stock_type', 'limited'),
            "has_variants": getattr(product_data, 'has_variants', False),
            "has_variations": getattr(product_data, 'has_variations', False),
            "variations": serialize_field('variations', getattr(product_data, 'variations', [])),
            "attributes": serialize_field('attributes', getattr(product_data, 'attributes', [])),
            "custom_prices": serialize_field('custom_prices', getattr(product_data, 'custom_prices', [])),
            
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc)
        })
        
        new_product_id = result.scalar()
        await db.commit()
        
        # Получаем полную информацию о созданном товаре
        select_query = text("""
            SELECT id, shop_id, category_id, name, description, price, old_price, currency, image_url, 
                   is_available, stock_quantity, sku, brand, product_type, tags, unit,
                   weight, weight_unit, dimensions_length, dimensions_width, dimensions_height, dimensions_unit,
                   condition, warranty_months, material, clothing_sizes, shoe_sizes, color,
                   file_size, file_size_unit, file_format, access_duration, download_link, system_requirements,
                   calories, spiciness, cooking_time, ingredients, allergens, portion_weight,
                   service_duration, service_duration_unit, requirements, included, venue, duration, age_restrictions,
                   subscription_features, is_digital, is_new, is_popular, is_on_order, in_stock, stock_type,
                   has_variants, has_variations, variations, attributes, custom_prices, created_at, updated_at
            FROM products WHERE id = :product_id
        """)
        
        result = await db.execute(select_query, {"product_id": new_product_id})
        product = result.fetchone()
        
        if not product:
            raise HTTPException(
                status_code=404,
                detail="Товар не найден после создания"
            )
        
        logger.info(f"📦 Создан товар {product[3]} для магазина {product_data.shop_id}")
        
        return ProductResponse(
            # Основные поля
            id=product[0],
            name=product[3],
            description=product[4],
            price=float(product[5]) if product[5] else 0.0,
            old_price=float(product[6]) if product[6] else 0.0,
            currency=product[7] or "RUB",
            category_id=product[2] if product[2] else 0,
            shop_id=product[1],
            image_url=product[8],
            brand=product[12],
            product_type=product[13] or "physical",
            tags=deserialize_from_json(product[14]),
            unit=product[15] or "штука",
            sku=product[11],
            
            # Физические товары
            weight=float(product[16]) if product[16] else 0.0,
            weight_unit=product[17] or "kg",
            dimensions_length=float(product[18]) if product[18] else 0.0,
            dimensions_width=float(product[19]) if product[19] else 0.0,
            dimensions_height=float(product[20]) if product[20] else 0.0,
            dimensions_unit=product[21] or "cm",
            condition=product[22] or "new",
            warranty_months=product[23] if product[23] else 0,
            material=product[24],
            clothing_sizes=deserialize_from_json(product[25]),
            shoe_sizes=deserialize_from_json(product[26]),
            color=product[27],
            
            # Цифровые товары
            file_size=float(product[28]) if product[28] else 0.0,
            file_size_unit=product[29] or "MB",
            file_format=product[30],
            access_duration=product[31] if product[31] else 0,
            download_link=product[32],
            system_requirements=product[33],
            
            # Еда
            calories=product[34] if product[34] else 0,
            spiciness=product[35] or "mild",
            cooking_time=product[36] if product[36] else 0,
            ingredients=deserialize_from_json(product[37]),
            allergens=deserialize_from_json(product[38]),
            portion_weight=product[39],
            
            # Услуги
            service_duration=product[40] if product[40] else 0,
            service_duration_unit=product[41] or "minutes",
            requirements=product[42],
            included=product[43],
            venue=product[44],
            duration=product[45],
            age_restrictions=product[46],
            
            # Подписки
            subscription_features=deserialize_from_json(product[47]),
            
            # Статусы
            is_active=product[8] if product[8] is not None else True,
            is_digital=product[48] if product[48] is not None else False,
            is_new=product[49] if product[49] is not None else False,
            is_popular=product[50] if product[50] is not None else False,
            is_on_order=product[51] if product[51] is not None else False,
            in_stock=product[52] if product[52] is not None else True,
            stock_type=product[53] or "limited",
            stock_quantity=product[9] if product[9] else 0,
            
            # Вариации
            has_variants=product[54] if product[54] is not None else False,
            has_variations=product[55] if product[55] is not None else False,
            variations=deserialize_from_json(product[56]),
            attributes=deserialize_from_json(product[57]),
            custom_prices=deserialize_from_json(product[58]),
            
            # Системные поля
            created_at=product[59] if product[59] else datetime.now(timezone.utc),
            updated_at=product[60] if product[60] else datetime.now(timezone.utc)
        )
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/products", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка создания товара")

@router.get("/secure/products/{product_id}", response_model=ProductResponse)
async def get_product(
    product_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """📦 Получить конкретный товар"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Получаем товар с проверкой принадлежности магазина пользователю
        product_query = text("""
            SELECT p.id, p.shop_id, p.category_id, p.name, p.description, p.price, p.currency, p.image_url, 
                   p.is_available, p.stock_quantity, p.sku, p.old_price, p.brand, p.product_type, p.tags, p.unit,
                   p.weight, p.weight_unit, p.dimensions_length, p.dimensions_width, p.dimensions_height, p.dimensions_unit,
                   p.condition, p.warranty_months, p.material, p.clothing_sizes, p.shoe_sizes, p.color,
                   p.file_size, p.file_size_unit, p.file_format, p.access_duration, p.download_link, p.system_requirements,
                   p.calories, p.spiciness, p.cooking_time, p.ingredients, p.allergens, p.portion_weight,
                   p.service_duration, p.service_duration_unit, p.requirements, p.included, p.venue, p.duration, p.age_restrictions,
                   p.subscription_features, p.is_digital, p.is_new, p.is_popular, p.is_on_order, p.in_stock, p.stock_type,
                   p.has_variants, p.has_variations, p.created_at, p.updated_at
            FROM products p
            JOIN shops s ON s.id = p.shop_id
            WHERE p.id = :product_id AND s.user_id = :user_id
        """)
        
        result = await db.execute(product_query, {"product_id": product_id, "user_id": current_user.id})
        product = result.fetchone()
        
        if not product:
            raise HTTPException(
                status_code=404,
                detail="Товар не найден или не принадлежит пользователю"
            )
        
        logger.info(f"📦 Получен товар {product_id} для пользователя {current_user.id}")
        
        return ProductResponse(
            # Основные поля
            id=product[0],
            name=product[3],
            description=product[4],
            price=float(product[5]) if product[5] else 0.0,
            old_price=float(product[11]) if product[11] else 0.0,
            currency=product[6] or "RUB",
            category_id=product[2] if product[2] else 0,
            shop_id=product[1],
            image_url=product[7],
            brand=product[12],
            product_type=product[13] or "physical",
            tags=product[14] or [],
            unit=product[15] or "штука",
            sku=product[10],
            
            # Физические товары
            weight=float(product[16]) if product[16] else 0.0,
            weight_unit=product[17] or "kg",
            dimensions_length=float(product[18]) if product[18] else 0.0,
            dimensions_width=float(product[19]) if product[19] else 0.0,
            dimensions_height=float(product[20]) if product[20] else 0.0,
            dimensions_unit=product[21] or "cm",
            condition=product[22] or "new",
            warranty_months=product[23] if product[23] else 0,
            material=product[24],
            clothing_sizes=product[25] or [],
            shoe_sizes=product[26] or [],
            color=product[27],
            
            # Цифровые товары
            file_size=float(product[28]) if product[28] else 0.0,
            file_size_unit=product[29] or "MB",
            file_format=product[30],
            access_duration=product[31] if product[31] else 0,
            download_link=product[32],
            system_requirements=product[33],
            
            # Еда
            calories=product[34] if product[34] else 0,
            spiciness=product[35] or "mild",
            cooking_time=product[36] if product[36] else 0,
            ingredients=product[37] or [],
            allergens=product[38] or [],
            portion_weight=product[39],
            
            # Услуги
            service_duration=product[40] if product[40] else 0,
            service_duration_unit=product[41] or "minutes",
            requirements=product[42],
            included=product[43],
            venue=product[44],
            duration=product[45],
            age_restrictions=product[46],
            
            # Подписки
            subscription_features=product[47] or [],
            
            # Статусы
            is_active=product[8] if product[8] is not None else True,
            is_digital=product[48] if product[48] is not None else False,
            is_new=product[49] if product[49] is not None else False,
            is_popular=product[50] if product[50] is not None else False,
            is_on_order=product[51] if product[51] is not None else False,
            in_stock=product[52] if product[52] is not None else True,
            stock_type=product[53] or "limited",
            stock_quantity=product[9] if product[9] else 0,
            
            # Вариации
            has_variants=product[54] if product[54] is not None else False,
            has_variations=product[55] if product[55] is not None else False,
            
            # Системные поля
            created_at=product[56] if product[56] else datetime.now(timezone.utc),
            updated_at=product[57] if product[57] else datetime.now(timezone.utc)
        )
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/products", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка получения товара")

@router.put("/secure/products/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: int,
    product_data: ProductCreate,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """📦 Обновить товар"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Проверяем что товар существует и принадлежит пользователю
        check_query = text("""
            SELECT p.id FROM products p
            JOIN shops s ON s.id = p.shop_id
            WHERE p.id = :product_id AND s.user_id = :user_id
        """)
        
        result = await db.execute(check_query, {"product_id": product_id, "user_id": current_user.id})
        product_exists = result.fetchone()
        
        if not product_exists:
            raise HTTPException(
                status_code=404,
                detail="Товар не найден или не принадлежит пользователю"
            )
        
        # Обновляем данные товара используя SQL запрос
        update_query = text("""
            UPDATE products 
            SET name = :name, description = :description, price = :price, 
                category_id = :category_id, image_url = :image_url, 
                is_available = :is_available, updated_at = :updated_at
            WHERE id = :product_id
        """)
        
        await db.execute(update_query, {
            "product_id": product_id,
            "name": product_data.name,
            "description": product_data.description,
            "price": product_data.price,
            "category_id": product_data.category_id,
            "image_url": product_data.image_url,
            "is_available": product_data.is_active,
            "updated_at": datetime.now(timezone.utc)
        })
        
        await db.commit()
        
        # Получаем обновленные данные товара
        select_query = text("""
            SELECT id, shop_id, category_id, name, description, price, currency, image_url, 
                   is_available, stock_quantity, sku, old_price, brand, product_type, tags, unit,
                   weight, weight_unit, dimensions_length, dimensions_width, dimensions_height, dimensions_unit,
                   condition, warranty_months, material, clothing_sizes, shoe_sizes, color,
                   file_size, file_size_unit, file_format, access_duration, download_link, system_requirements,
                   calories, spiciness, cooking_time, ingredients, allergens, portion_weight,
                   service_duration, service_duration_unit, requirements, included, venue, duration, age_restrictions,
                   subscription_features, is_digital, is_new, is_popular, is_on_order, in_stock, stock_type,
                   has_variants, has_variations, created_at, updated_at
            FROM products WHERE id = :product_id
        """)
        
        result = await db.execute(select_query, {"product_id": product_id})
        updated_product = result.fetchone()
        
        if not updated_product:
            raise HTTPException(
                status_code=404,
                detail="Товар не найден после обновления"
            )
        
        logger.info(f"📦 Обновлен товар {product_id} для пользователя {current_user.id}")
        
        return ProductResponse(
            # Основные поля
            id=updated_product[0],
            name=updated_product[3],
            description=updated_product[4],
            price=float(updated_product[5]) if updated_product[5] else 0.0,
            old_price=float(updated_product[11]) if updated_product[11] else 0.0,
            currency=updated_product[6] or "RUB",
            category_id=updated_product[2] if updated_product[2] else 0,
            shop_id=updated_product[1],
            image_url=updated_product[7],
            brand=updated_product[12],
            product_type=updated_product[13] or "physical",
            tags=updated_product[14] or [],
            unit=updated_product[15] or "штука",
            sku=updated_product[10],
            
            # Физические товары
            weight=float(updated_product[16]) if updated_product[16] else 0.0,
            weight_unit=updated_product[17] or "kg",
            dimensions_length=float(updated_product[18]) if updated_product[18] else 0.0,
            dimensions_width=float(updated_product[19]) if updated_product[19] else 0.0,
            dimensions_height=float(updated_product[20]) if updated_product[20] else 0.0,
            dimensions_unit=updated_product[21] or "cm",
            condition=updated_product[22] or "new",
            warranty_months=updated_product[23] if updated_product[23] else 0,
            material=updated_product[24],
            clothing_sizes=updated_product[25] or [],
            shoe_sizes=updated_product[26] or [],
            color=updated_product[27],
            
            # Цифровые товары
            file_size=float(updated_product[28]) if updated_product[28] else 0.0,
            file_size_unit=updated_product[29] or "MB",
            file_format=updated_product[30],
            access_duration=updated_product[31] if updated_product[31] else 0,
            download_link=updated_product[32],
            system_requirements=updated_product[33],
            
            # Еда
            calories=updated_product[34] if updated_product[34] else 0,
            spiciness=updated_product[35] or "mild",
            cooking_time=updated_product[36] if updated_product[36] else 0,
            ingredients=updated_product[37] or [],
            allergens=updated_product[38] or [],
            portion_weight=updated_product[39],
            
            # Услуги
            service_duration=updated_product[40] if updated_product[40] else 0,
            service_duration_unit=updated_product[41] or "minutes",
            requirements=updated_product[42],
            included=updated_product[43],
            venue=updated_product[44],
            duration=updated_product[45],
            age_restrictions=updated_product[46],
            
            # Подписки
            subscription_features=updated_product[47] or [],
            
            # Статусы
            is_active=updated_product[8] if updated_product[8] is not None else True,
            is_digital=updated_product[48] if updated_product[48] is not None else False,
            is_new=updated_product[49] if updated_product[49] is not None else False,
            is_popular=updated_product[50] if updated_product[50] is not None else False,
            is_on_order=updated_product[51] if updated_product[51] is not None else False,
            in_stock=updated_product[52] if updated_product[52] is not None else True,
            stock_type=updated_product[53] or "limited",
            stock_quantity=updated_product[9] if updated_product[9] else 0,
            
            # Вариации
            has_variants=updated_product[54] if updated_product[54] is not None else False,
            has_variations=updated_product[55] if updated_product[55] is not None else False,
            
            # Системные поля
            created_at=updated_product[56] if updated_product[56] else datetime.now(timezone.utc),
            updated_at=updated_product[57] if updated_product[57] else datetime.now(timezone.utc)
        )
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/products", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка обновления товара")

@router.delete("/secure/products/{product_id}")
async def delete_product(
    product_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """📦 Удалить товар"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Проверяем что товар существует и принадлежит пользователю
        check_query = text("""
            SELECT p.id FROM products p
            JOIN shops s ON s.id = p.shop_id
            WHERE p.id = :product_id AND s.user_id = :user_id
        """)
        
        result = await db.execute(check_query, {"product_id": product_id, "user_id": current_user.id})
        product_exists = result.fetchone()
        
        if not product_exists:
            raise HTTPException(
                status_code=404,
                detail="Товар не найден или не принадлежит пользователю"
            )
        
        # Мягкое удаление - помечаем как неактивный
        delete_query = text("""
            UPDATE products 
            SET is_available = FALSE, updated_at = :updated_at
            WHERE id = :product_id
        """)
        
        await db.execute(delete_query, {
            "product_id": product_id,
            "updated_at": datetime.now(timezone.utc)
        })
        
        await db.commit()
        
        logger.info(f"📦 Удален товар {product_id} для пользователя {current_user.id}")
        
        return {"success": True, "message": "Товар успешно удален"}
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/products", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка удаления товара") 