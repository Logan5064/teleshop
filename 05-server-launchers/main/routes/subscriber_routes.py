from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from sqlalchemy import and_
from typing import Optional
from datetime import datetime

from shared.database import get_db
from shared.models.subscriber import BotSubscriber
from shared.models.shop import Shop
from shared.schemas.subscriber_schemas import (
    SubscriberCreate, 
    SubscriberResponse, 
    SubscriberUpdate
)

router = APIRouter(prefix="/api", tags=["subscribers"])

@router.get("/public/subscribers/{shop_id}/{telegram_user_id}")
async def get_subscriber(
    shop_id: int,
    telegram_user_id: str,
    db: Session = Depends(get_db)
):
    """Получить подписчика по shop_id и telegram_user_id"""
    try:
        subscriber = db.query(BotSubscriber).filter(
            and_(
                BotSubscriber.shop_id == shop_id,
                BotSubscriber.telegram_user_id == telegram_user_id
            )
        ).first()
        
        if not subscriber:
            raise HTTPException(status_code=404, detail="Subscriber not found")
        
        return {"subscriber": subscriber}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/public/subscribers")
async def create_subscriber(
    subscriber_data: SubscriberCreate,
    db: Session = Depends(get_db)
):
    """Создать нового подписчика"""
    try:
        # Проверяем что магазин существует
        shop = db.query(Shop).filter(Shop.id == subscriber_data.shop_id).first()
        if not shop:
            raise HTTPException(status_code=404, detail="Shop not found")
        
        # Проверяем что подписчик не существует
        existing = db.query(BotSubscriber).filter(
            and_(
                BotSubscriber.shop_id == subscriber_data.shop_id,
                BotSubscriber.telegram_user_id == subscriber_data.telegram_user_id
            )
        ).first()
        
        if existing:
            # Обновляем существующего если неактивен
            if not existing.is_active:
                existing.is_active = True
                existing.first_name = subscriber_data.first_name
                existing.last_name = subscriber_data.last_name
                existing.username = subscriber_data.username
                existing.language_code = subscriber_data.language_code
                existing.updated_at = datetime.utcnow()
                db.commit()
                db.refresh(existing)
                return {"subscriber": existing}
            else:
                return {"subscriber": existing}
        
        # Создаем нового подписчика
        new_subscriber = BotSubscriber(
            shop_id=subscriber_data.shop_id,
            telegram_user_id=subscriber_data.telegram_user_id,
            username=subscriber_data.username,
            first_name=subscriber_data.first_name,
            last_name=subscriber_data.last_name,
            language_code=subscriber_data.language_code or 'ru',
            is_active=subscriber_data.is_active,
            source=subscriber_data.source or 'webapp'
        )
        
        db.add(new_subscriber)
        db.commit()
        db.refresh(new_subscriber)
        
        return {"subscriber": new_subscriber}
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/{subscriber_id}")
async def update_subscriber(
    subscriber_id: int,
    subscriber_data: SubscriberUpdate,
    db: Session = Depends(get_db)
):
    """Обновить подписчика"""
    try:
        subscriber = db.query(BotSubscriber).filter(BotSubscriber.id == subscriber_id).first()
        if not subscriber:
            raise HTTPException(status_code=404, detail="Subscriber not found")
        
        # Обновляем поля
        update_data = subscriber_data.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(subscriber, field, value)
        
        subscriber.updated_at = datetime.utcnow()
        
        db.commit()
        db.refresh(subscriber)
        
        return {"subscriber": subscriber}
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{shop_id}/{telegram_user_id}/interaction")
async def record_interaction(
    shop_id: int,
    telegram_user_id: str,
    db: Session = Depends(get_db)
):
    """Записать взаимодействие пользователя"""
    try:
        subscriber = db.query(BotSubscriber).filter(
            and_(
                BotSubscriber.shop_id == shop_id,
                BotSubscriber.telegram_user_id == telegram_user_id
            )
        ).first()
        
        if subscriber:
            subscriber.interaction_count += 1
            subscriber.last_interaction = datetime.utcnow()
            db.commit()
        
        return {"success": True}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/shop/{shop_id}")
async def get_shop_subscribers(
    shop_id: int,
    active_only: bool = True,
    limit: int = 100,
    offset: int = 0,
    db: Session = Depends(get_db)
):
    """Получить подписчиков магазина"""
    try:
        query = db.query(BotSubscriber).filter(BotSubscriber.shop_id == shop_id)
        
        if active_only:
            query = query.filter(BotSubscriber.is_active == True)
        
        subscribers = query.offset(offset).limit(limit).all()
        total = query.count()
        
        return {
            "subscribers": subscribers,
            "total": total,
            "limit": limit,
            "offset": offset
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))