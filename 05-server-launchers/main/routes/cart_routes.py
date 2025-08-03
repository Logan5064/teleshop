"""
🛒 Cart API Routes для TeleShop Constructor
Работа с корзиной покупателей
"""

from fastapi import APIRouter, Depends, HTTPException, Request, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text, select, and_, delete
from typing import List, Optional
from datetime import datetime, timezone
from pydantic import BaseModel
import logging
import json

# Добавляем путь к shared модулям
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
project_root = current_dir
for _ in range(10):
    if os.path.exists(os.path.join(project_root, "main_launcher.py")):
        break
    project_root = os.path.dirname(project_root)
shared_path = os.path.join(project_root, "05-server-launchers", "config")
sys.path.insert(0, shared_path)

from shared.utils.database import get_db
from shared.models.cart import UserCart
from shared.models.product import Product
from shared.models.shop import Shop

logger = logging.getLogger("cart_routes")

router = APIRouter(prefix="/api", tags=["cart"])

# Схемы данных
class CartItemAdd(BaseModel):
    telegram_user_id: str
    product_id: int
    quantity: int = 1

class CartItemUpdate(BaseModel):
    quantity: int

class CartItemResponse(BaseModel):
    id: int
    product_id: int
    product_name: str
    product_price: float
    product_image: Optional[str]
    quantity: int
    total_price: float
    added_at: datetime

class CartResponse(BaseModel):
    items: List[CartItemResponse]
    total_items: int
    total_price: float


@router.get("/public/cart/{shop_id}/{telegram_user_id}", response_model=CartResponse)
async def get_user_cart(
    shop_id: int,
    telegram_user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """🛒 Получить корзину пользователя"""
    try:
        # Получаем товары из корзины с информацией о продуктах
        query = text("""
            SELECT 
                c.id,
                c.product_id,
                c.quantity,
                c.added_at,
                p.name,
                p.price,
                p.images
            FROM user_cart c
            JOIN products p ON c.product_id = p.id
            WHERE c.shop_id = :shop_id 
            AND c.telegram_user_id = :telegram_user_id
            ORDER BY c.added_at DESC
        """)
        
        result = await db.execute(query, {
            "shop_id": shop_id,
            "telegram_user_id": telegram_user_id
        })
        
        items = []
        total_price = 0
        
        for row in result:
            # Парсим изображения
            images = []
            if row.images:
                try:
                    images = json.loads(row.images) if isinstance(row.images, str) else row.images
                except:
                    images = []
            
            item_total = float(row.price) * row.quantity
            total_price += item_total
            
            items.append(CartItemResponse(
                id=row.id,
                product_id=row.product_id,
                product_name=row.name,
                product_price=float(row.price),
                product_image=images[0] if images else None,
                quantity=row.quantity,
                total_price=item_total,
                added_at=row.added_at
            ))
        
        return CartResponse(
            items=items,
            total_items=len(items),
            total_price=total_price
        )
        
    except Exception as e:
        logger.error(f"❌ Ошибка получения корзины: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/public/cart/{shop_id}/add")
async def add_to_cart(
    shop_id: int,
    item: CartItemAdd,
    db: AsyncSession = Depends(get_db)
):
    """➕ Добавить товар в корзину"""
    try:
        # Проверяем существует ли товар
        product_check = await db.execute(
            text("SELECT id FROM products WHERE id = :product_id AND shop_id = :shop_id"),
            {"product_id": item.product_id, "shop_id": shop_id}
        )
        if not product_check.fetchone():
            raise HTTPException(status_code=404, detail="Товар не найден")
        
        # Проверяем есть ли уже товар в корзине
        existing = await db.execute(
            text("""
                SELECT id, quantity FROM user_cart 
                WHERE telegram_user_id = :telegram_user_id 
                AND shop_id = :shop_id 
                AND product_id = :product_id
            """),
            {
                "telegram_user_id": item.telegram_user_id,
                "shop_id": shop_id,
                "product_id": item.product_id
            }
        )
        existing_item = existing.fetchone()
        
        if existing_item:
            # Обновляем количество
            await db.execute(
                text("""
                    UPDATE user_cart 
                    SET quantity = quantity + :quantity,
                        updated_at = :updated_at
                    WHERE id = :id
                """),
                {
                    "quantity": item.quantity,
                    "updated_at": datetime.now(timezone.utc),
                    "id": existing_item.id
                }
            )
            await db.commit()
            return {"message": "Количество обновлено", "cart_id": existing_item.id}
        else:
            # Добавляем новый товар
            result = await db.execute(
                text("""
                    INSERT INTO user_cart (telegram_user_id, shop_id, product_id, quantity)
                    VALUES (:telegram_user_id, :shop_id, :product_id, :quantity)
                    RETURNING id
                """),
                {
                    "telegram_user_id": item.telegram_user_id,
                    "shop_id": shop_id,
                    "product_id": item.product_id,
                    "quantity": item.quantity
                }
            )
            cart_id = result.fetchone()[0]
            await db.commit()
            
            return {"message": "Товар добавлен в корзину", "cart_id": cart_id}
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка добавления в корзину: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/public/cart/{shop_id}/item/{item_id}")
async def update_cart_item(
    shop_id: int,
    item_id: int,
    update: CartItemUpdate,
    telegram_user_id: str = Query(...),
    db: AsyncSession = Depends(get_db)
):
    """🔄 Обновить количество товара в корзине"""
    try:
        if update.quantity <= 0:
            raise HTTPException(status_code=400, detail="Количество должно быть больше 0")
        
        result = await db.execute(
            text("""
                UPDATE user_cart 
                SET quantity = :quantity,
                    updated_at = :updated_at
                WHERE id = :item_id 
                AND shop_id = :shop_id 
                AND telegram_user_id = :telegram_user_id
                RETURNING id
            """),
            {
                "quantity": update.quantity,
                "updated_at": datetime.now(timezone.utc),
                "item_id": item_id,
                "shop_id": shop_id,
                "telegram_user_id": telegram_user_id
            }
        )
        
        if not result.fetchone():
            raise HTTPException(status_code=404, detail="Товар не найден в корзине")
        
        await db.commit()
        return {"message": "Количество обновлено"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка обновления корзины: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/public/cart/{shop_id}/item/{item_id}")
async def remove_from_cart(
    shop_id: int,
    item_id: int,
    telegram_user_id: str = Query(...),
    db: AsyncSession = Depends(get_db)
):
    """❌ Удалить товар из корзины"""
    try:
        result = await db.execute(
            text("""
                DELETE FROM user_cart 
                WHERE id = :item_id 
                AND shop_id = :shop_id 
                AND telegram_user_id = :telegram_user_id
                RETURNING id
            """),
            {
                "item_id": item_id,
                "shop_id": shop_id,
                "telegram_user_id": telegram_user_id
            }
        )
        
        if not result.fetchone():
            raise HTTPException(status_code=404, detail="Товар не найден в корзине")
        
        await db.commit()
        return {"message": "Товар удален из корзины"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка удаления из корзины: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/public/cart/{shop_id}/clear")
async def clear_cart(
    shop_id: int,
    telegram_user_id: str = Query(...),
    db: AsyncSession = Depends(get_db)
):
    """🗑️ Очистить корзину"""
    try:
        await db.execute(
            text("""
                DELETE FROM user_cart 
                WHERE shop_id = :shop_id 
                AND telegram_user_id = :telegram_user_id
            """),
            {
                "shop_id": shop_id,
                "telegram_user_id": telegram_user_id
            }
        )
        
        await db.commit()
        return {"message": "Корзина очищена"}
        
    except Exception as e:
        logger.error(f"❌ Ошибка очистки корзины: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))