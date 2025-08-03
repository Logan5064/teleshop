from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from datetime import datetime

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

from shared.utils.database import Base

class UserCart(Base):
    """🛒 Корзина покупателя"""
    __tablename__ = "user_cart"
    
    id = Column(Integer, primary_key=True, index=True)
    
    # Идентификация покупателя
    telegram_user_id = Column(String(50), nullable=False, index=True)  # ID покупателя в Telegram
    shop_id = Column(Integer, ForeignKey("shops.id"), nullable=False, index=True)
    
    # Товар
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    quantity = Column(Integer, default=1, nullable=False)
    
    # Временные метки
    added_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Уникальность: один товар один раз в корзине у покупателя
    __table_args__ = (
        UniqueConstraint('telegram_user_id', 'shop_id', 'product_id', name='_user_shop_product_uc'),
    )
    
    def __repr__(self):
        return f"<UserCart(telegram_user_id={self.telegram_user_id}, shop_id={self.shop_id}, product_id={self.product_id}, qty={self.quantity})>"


class UserFavorites(Base):
    """❤️ Избранные товары покупателя"""
    __tablename__ = "user_favorites"
    
    id = Column(Integer, primary_key=True, index=True)
    
    # Идентификация покупателя
    telegram_user_id = Column(String(50), nullable=False, index=True)  # ID покупателя в Telegram
    shop_id = Column(Integer, ForeignKey("shops.id"), nullable=False, index=True)
    
    # Товар
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    
    # Временная метка
    added_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Уникальность: один товар один раз в избранном у покупателя
    __table_args__ = (
        UniqueConstraint('telegram_user_id', 'shop_id', 'product_id', name='_user_shop_product_fav_uc'),
    )
    
    def __repr__(self):
        return f"<UserFavorites(telegram_user_id={self.telegram_user_id}, shop_id={self.shop_id}, product_id={self.product_id})>"