#!/usr/bin/env python3
"""
📂 Модель категорий товаров для TeleShop Constructor
"""

from sqlalchemy import Column, Integer, String, Text, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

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

class ShopCategory(Base):
    """Модель категории товаров с поддержкой иерархии до 3 уровней"""
    __tablename__ = "shop_categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    
    # Связь с магазином
    shop_id = Column(Integer, ForeignKey("shops.id"), nullable=False)
    
    # Иерархия категорий (максимум 3 уровня)
    parent_id = Column(Integer, ForeignKey("shop_categories.id"), nullable=True)
    level = Column(Integer, default=1, nullable=False)  # 1, 2, 3 (макс 3 уровня)
    
    # Изображения
    image_url = Column(String(500), nullable=True)  # Полный URL к изображению
    image_storage_id = Column(String(100), nullable=True, unique=True)  # Уникальный ID для файлового хранилища
    
    # Дополнительные поля
    emoji = Column(String(100), nullable=True)  # Иконка или эмодзи (было icon)
    is_active = Column(Boolean, default=True, nullable=False)
    
    # Сортировка
    position = Column(Integer, default=0, nullable=False)  # Было sort_order
    
    # SEO
    slug = Column(String(255), nullable=True, unique=True)
    meta_title = Column(String(255), nullable=True)
    meta_description = Column(Text, nullable=True)
    
    # Статистика
    products_count = Column(Integer, default=0, nullable=False)
    children_count = Column(Integer, default=0, nullable=False)  # Количество подкатегорий
    
    # Временные метки
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    shop = relationship("Shop", back_populates="categories")
    products = relationship("Product", back_populates="category")
    
    # Иерархические связи
    parent = relationship("ShopCategory", remote_side=[id], back_populates="children")
    children = relationship("ShopCategory", back_populates="parent")
    
    def __repr__(self):
        return f"<ShopCategory(id={self.id}, name='{self.name}', level={self.level}, shop_id={self.shop_id})>"
        
    def get_full_path(self):
        """Получить полный путь категории (для хлебных крошек)"""
        if not self.parent:
            return [self.name]
        return self.parent.get_full_path() + [self.name]
    
    def can_have_children(self):
        """Проверить, может ли категория иметь подкатегории (максимум 3 уровня)"""
        return self.level < 3
    
    def get_children_recursive(self):
        """Получить все подкатегории рекурсивно"""
        result = []
        for child in self.children:
            result.append(child)
            result.extend(child.get_children_recursive())
        return result 