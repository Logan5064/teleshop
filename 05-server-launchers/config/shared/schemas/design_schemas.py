from pydantic import BaseModel, Field, validator
from typing import Optional, Dict, Any, List, Literal
from datetime import datetime
from enum import Enum

# 🎯 НОВЫЕ ТИПЫ БЛОКОВ - Поддерживаемые в конструкторе ✅
class BlockTypeEnum(str, Enum):
    # 🎁 СКИДКИ (6 новых блоков)
    SPRING_SALE = "spring-sale"
    SALE_TIMER = "sale-timer"
    PROMO_CODE = "promo-code"
    ELEGANT_OFFER = "elegant-offer"
    FLASH_SALE = "flash-sale"
    RETRO_COUPON = "retro-coupon"
    
    # 📱 МЕНЮ (6 новых блоков)
    FLOATING_MENU = "floating-menu"
    WAVE_MENU = "wave-menu"
    SEGMENTED_MENU = "segmented-menu"
    ANIMATED_MENU = "animated-menu"
    SHADOW_MENU = "shadow-menu"
    GLOW_MENU = "glow-menu"
    
    # 🏷️ КАТЕГОРИИ (5 новых блоков)
    VIDEO_CARD_CATEGORIES = "video-card-categories"
    CAROUSEL_CATEGORIES = "carousel-categories"
    CARD_STYLE_CATEGORIES = "card-style-categories"
    LIST_STYLE_CATEGORIES = "list-style-categories"
    IMAGE_CATEGORIES = "image-categories"
    
    # 🎢 СЛАЙДЕРЫ (4 новых блока)
    CAROUSEL_3D_SLIDER = "carousel-3d-slider"
    VERTICAL_SLIDER = "vertical-slider"
    STACK_SLIDER = "stack-slider"
    FADE_SLIDER = "fade-slider"
    
    # 📞 КОНТАКТЫ (1 новый блок)
    BASIC_CONTACTS = "basic-contacts"
    
    # 🔄 СТАРЫЕ БЛОКИ (для совместимости)
    PERCENTAGE_BANNER = "percentage-banner"
    LIMITED_OFFER = "limited-offer"
    SEASONAL_SALE = "seasonal-sale"
    FREE_SHIPPING = "free-shipping"
    BUNDLE_OFFER = "bundle-offer"
    MEMBER_DISCOUNT = "member-discount"

class DesignBase(BaseModel):
    theme_name: str = Field(..., max_length=100)
    primary_color: str = Field("#ff6b35", max_length=7)
    secondary_color: str = Field("#2d2d2d", max_length=7)
    font_family: str = Field("system-ui", max_length=50)

class ShopDesignCreate(DesignBase):
    shop_id: int
    blocks_data: Optional[List[Dict[str, Any]]] = []
    is_active: bool = True
    # Дополнительные поля для шаблонов и именования ✅
    name: Optional[str] = Field(None, max_length=200)
    description: Optional[str] = Field(None, max_length=1000)
    is_template: bool = False
    # Настройки страниц (корзина, профиль, категории, товар) ✅
    page_settings: Optional[Dict[str, Any]] = None

    @validator('blocks_data')
    def validate_blocks_data(cls, v):
        """Валидация блоков - проверяем поддерживаемые типы ✅"""
        if not v:
            return v
        
        supported_types = {block_type.value for block_type in BlockTypeEnum}
        
        for i, block in enumerate(v):
            if not isinstance(block, dict):
                raise ValueError(f"Блок #{i} должен быть объектом")
            
            block_type = block.get('type')
            if not block_type:
                raise ValueError(f"Блок #{i}: отсутствует обязательное поле 'type'")
            
            if block_type not in supported_types:
                raise ValueError(
                    f"Блок #{i}: неподдерживаемый тип '{block_type}'. "
                    f"Поддерживаемые типы: {sorted(supported_types)}"
                )
            
            # Проверяем наличие обязательных полей
            required_fields = ['id', 'order']
            for field in required_fields:
                if field not in block:
                    raise ValueError(f"Блок #{i}: отсутствует обязательное поле '{field}'")
        
        return v

class ShopDesignUpdate(BaseModel):
    theme_name: Optional[str] = Field(None, max_length=100)
    primary_color: Optional[str] = Field(None, max_length=7)
    secondary_color: Optional[str] = Field(None, max_length=7)
    font_family: Optional[str] = Field(None, max_length=50)
    blocks_data: Optional[List[Dict[str, Any]]] = None
    is_active: Optional[bool] = None
    # Настройки страниц ✅
    page_settings: Optional[Dict[str, Any]] = None

    @validator('blocks_data')
    def validate_blocks_data(cls, v):
        """Валидация блоков при обновлении ✅"""
        if v is None:
            return v
        
        # Используем ту же валидацию что и в Create
        return ShopDesignCreate.validate_blocks_data(v)

class ShopDesignResponse(DesignBase):
    id: int
    shop_id: int
    user_id: int  # Связь с пользователем ✅
    blocks_data: List[Dict[str, Any]]
    is_active: bool
    name: Optional[str] = None  # Название дизайна ✅
    description: Optional[str] = None  # Описание ✅
    is_template: bool = False  # Шаблон или нет ✅
    page_settings: Optional[Dict[str, Any]] = None  # Настройки страниц ✅
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Схемы для блоков - ОБНОВЛЕНО с новыми типами ✅
class DesignBlock(BaseModel):
    type: BlockTypeEnum = Field(..., description="Тип блока из поддерживаемого списка")
    title: Optional[str] = Field(None, max_length=200)
    content: Optional[str] = None
    styles: Optional[Dict[str, Any]] = {}
    settings: Optional[Dict[str, Any]] = {}
    order: int = 0

class DesignBlockCreate(DesignBlock):
    pass

class DesignBlockUpdate(BaseModel):
    type: Optional[BlockTypeEnum] = Field(None, description="Тип блока из поддерживаемого списа")
    title: Optional[str] = Field(None, max_length=200)
    content: Optional[str] = None
    styles: Optional[Dict[str, Any]] = None
    settings: Optional[Dict[str, Any]] = None
    order: Optional[int] = None 