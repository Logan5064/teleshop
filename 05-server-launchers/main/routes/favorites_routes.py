"""
❤️ Favorites API Routes для TeleShop Constructor
Работа с избранными товарами покупателей
"""

from fastapi import APIRouter, Depends, HTTPException, Request, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from typing import List, Optional
from datetime import datetime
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
from shared.models.cart import UserFavorites

logger = logging.getLogger("favorites_routes")

router = APIRouter(prefix="/api", tags=["favorites"])

# Схемы данных
class FavoriteAdd(BaseModel):
    telegram_user_id: str
    product_id: int

class FavoriteItemResponse(BaseModel):
    id: int
    product_id: int
    product_name: str
    product_price: float
    product_image: Optional[str]
    added_at: datetime

class FavoritesResponse(BaseModel):
    items: List[FavoriteItemResponse]
    total_items: int


@router.get("/public/favorites/{shop_id}/{telegram_user_id}", response_model=FavoritesResponse)
async def get_user_favorites(
    shop_id: int,
    telegram_user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """❤️ Получить избранные товары пользователя"""
    try:
        query = text("""
            SELECT 
                f.id,
                f.product_id,
                f.added_at,
                p.name,
                p.price,
                p.images
            FROM user_favorites f
            JOIN products p ON f.product_id = p.id
            WHERE f.shop_id = :shop_id 
            AND f.telegram_user_id = :telegram_user_id
            ORDER BY f.added_at DESC
        """)
        
        result = await db.execute(query, {
            "shop_id": shop_id,
            "telegram_user_id": telegram_user_id
        })
        
        items = []
        
        for row in result:
            # Парсим изображения
            images = []
            if row.images:
                try:
                    images = json.loads(row.images) if isinstance(row.images, str) else row.images
                except:
                    images = []
            
            items.append(FavoriteItemResponse(
                id=row.id,
                product_id=row.product_id,
                product_name=row.name,
                product_price=float(row.price),
                product_image=images[0] if images else None,
                added_at=row.added_at
            ))
        
        return FavoritesResponse(
            items=items,
            total_items=len(items)
        )
        
    except Exception as e:
        logger.error(f"❌ Ошибка получения избранного: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/public/favorites/{shop_id}/toggle")
async def toggle_favorite(
    shop_id: int,
    item: FavoriteAdd,
    db: AsyncSession = Depends(get_db)
):
    """💕 Добавить/удалить товар из избранного"""
    try:
        # Проверяем существует ли товар
        product_check = await db.execute(
            text("SELECT id FROM products WHERE id = :product_id AND shop_id = :shop_id"),
            {"product_id": item.product_id, "shop_id": shop_id}
        )
        if not product_check.fetchone():
            raise HTTPException(status_code=404, detail="Товар не найден")
        
        # Проверяем есть ли уже в избранном
        existing = await db.execute(
            text("""
                SELECT id FROM user_favorites 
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
            # Удаляем из избранного
            await db.execute(
                text("DELETE FROM user_favorites WHERE id = :id"),
                {"id": existing_item.id}
            )
            await db.commit()
            return {"message": "Удалено из избранного", "is_favorite": False}
        else:
            # Добавляем в избранное
            result = await db.execute(
                text("""
                    INSERT INTO user_favorites (telegram_user_id, shop_id, product_id)
                    VALUES (:telegram_user_id, :shop_id, :product_id)
                    RETURNING id
                """),
                {
                    "telegram_user_id": item.telegram_user_id,
                    "shop_id": shop_id,
                    "product_id": item.product_id
                }
            )
            favorite_id = result.fetchone()[0]
            await db.commit()
            
            return {"message": "Добавлено в избранное", "is_favorite": True, "favorite_id": favorite_id}
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"❌ Ошибка работы с избранным: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/public/favorites/{shop_id}/check/{product_id}")
async def check_favorite(
    shop_id: int,
    product_id: int,
    telegram_user_id: str = Query(...),
    db: AsyncSession = Depends(get_db)
):
    """❓ Проверить находится ли товар в избранном"""
    try:
        result = await db.execute(
            text("""
                SELECT id FROM user_favorites 
                WHERE telegram_user_id = :telegram_user_id 
                AND shop_id = :shop_id 
                AND product_id = :product_id
            """),
            {
                "telegram_user_id": telegram_user_id,
                "shop_id": shop_id,
                "product_id": product_id
            }
        )
        
        is_favorite = result.fetchone() is not None
        
        return {"is_favorite": is_favorite}
        
    except Exception as e:
        logger.error(f"❌ Ошибка проверки избранного: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/public/favorites/{shop_id}/clear")
async def clear_favorites(
    shop_id: int,
    telegram_user_id: str = Query(...),
    db: AsyncSession = Depends(get_db)
):
    """🗑️ Очистить избранное"""
    try:
        await db.execute(
            text("""
                DELETE FROM user_favorites 
                WHERE shop_id = :shop_id 
                AND telegram_user_id = :telegram_user_id
            """),
            {
                "shop_id": shop_id,
                "telegram_user_id": telegram_user_id
            }
        )
        
        await db.commit()
        return {"message": "Избранное очищено"}
        
    except Exception as e:
        logger.error(f"❌ Ошибка очистки избранного: {e}")
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))