"""
📋 Pydantic модели для TeleShop Constructor API
Вынесены из secure_api.py для модульности
"""

from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# ===== МОДЕЛИ БОТОВ =====

class BotCreate(BaseModel):
    bot_token: str
    shop_name: str
    description: Optional[str] = None
    bot_username: Optional[str] = None

class BotResponse(BaseModel):
    id: int
    shop_name: str
    description: Optional[str]
    bot_token: str
    bot_username: Optional[str]
    is_active: bool
    user_id: int  # Добавляем связь с пользователем
    created_at: datetime
    updated_at: datetime

# ===== МОДЕЛИ ДИЗАЙНОВ ===== 
# Используем схемы из shared с валидацией новых типов блоков ✅
from shared.schemas.design_schemas import (
    ShopDesignCreate as DesignCreate, 
    ShopDesignResponse as DesignResponse,
    ShopDesignUpdate as DesignUpdate,
    BlockTypeEnum  # Для использования в других местах
)

# ===== МОДЕЛИ АВТОРИЗАЦИИ =====

class LoginRequest(BaseModel):
    code: str

class AdminLoginRequest(BaseModel):
    login: str
    password: str

# ===== МОДЕЛИ АНАЛИТИКИ =====

class BotUserTrackingRequest(BaseModel):
    """Отслеживание пользователя бота"""
    telegram_id: str
    username: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None

class BotSubscriberResponse(BaseModel):
    """Пользователь бота (подписчик)"""
    id: int
    shop_id: int
    telegram_user_id: str
    username: Optional[str]
    first_name: Optional[str]
    last_name: Optional[str]
    language_code: Optional[str]
    is_active: bool
    is_blocked: bool
    last_interaction: Optional[datetime]
    source: Optional[str]
    first_seen: Optional[datetime]
    updated_at: Optional[datetime]

# ===== МОДЕЛИ ТОВАРОВ =====

class ProductCreate(BaseModel):
    # Основные поля
    name: str
    description: Optional[str] = None
    price: float
    old_price: Optional[float] = 0.00
    currency: str = "RUB"
    category_id: int
    shop_id: int
    image_url: Optional[str] = None
    images: Optional[List[str]] = []
    brand: Optional[str] = None
    product_type: str = "physical"
    tags: Optional[List[str]] = []
    unit: str = "штука"
    sku: Optional[str] = None
    
    # Физические товары
    weight: Optional[float] = 0.000
    weight_unit: str = "kg"
    dimensions_length: Optional[float] = 0.00
    dimensions_width: Optional[float] = 0.00
    dimensions_height: Optional[float] = 0.00
    dimensions_unit: str = "cm"
    condition: str = "new"
    warranty_months: Optional[int] = 0
    material: Optional[str] = None
    clothing_sizes: Optional[List[str]] = []
    shoe_sizes: Optional[List[int]] = []
    color: Optional[str] = None
    
    # Цифровые товары
    file_size: Optional[float] = 0.00
    file_size_unit: str = "MB"
    file_format: Optional[str] = None
    access_duration: Optional[int] = 0
    download_link: Optional[str] = None
    system_requirements: Optional[str] = None
    
    # Еда
    calories: Optional[int] = 0
    spiciness: str = "mild"
    cooking_time: Optional[int] = 0
    ingredients: Optional[List[str]] = []
    allergens: Optional[List[str]] = []
    portion_weight: Optional[str] = None
    
    # Услуги
    service_duration: Optional[int] = 0
    service_duration_unit: str = "minutes"
    requirements: Optional[str] = None
    included: Optional[str] = None
    venue: Optional[str] = None
    duration: Optional[str] = None
    age_restrictions: Optional[str] = None
    
    # Подписки
    subscription_features: Optional[List[str]] = []
    
    # Статусы
    is_active: bool = True  # Маппится на is_available в БД
    is_digital: bool = False
    is_new: bool = False
    is_popular: bool = False
    is_on_order: bool = False
    in_stock: bool = True
    stock_type: str = "limited"
    stock_quantity: Optional[int] = 0
    
    # Вариации
    has_variants: bool = False
    has_variations: bool = False
    variations: Optional[List[dict]] = []
    attributes: Optional[List[dict]] = []
    
    # Кастомные цены
    custom_prices: Optional[List[dict]] = []

class ProductResponse(BaseModel):
    # Основные поля
    id: int
    name: str
    description: Optional[str]
    price: float
    old_price: Optional[float]
    currency: str
    category_id: int
    shop_id: int
    image_url: Optional[str]
    images: Optional[List[str]] = []
    brand: Optional[str]
    product_type: str
    tags: Optional[List[str]]
    unit: str
    sku: Optional[str]
    
    # Физические товары
    weight: Optional[float]
    weight_unit: str
    dimensions_length: Optional[float]
    dimensions_width: Optional[float]
    dimensions_height: Optional[float]
    dimensions_unit: str
    condition: str
    warranty_months: Optional[int]
    material: Optional[str]
    clothing_sizes: Optional[List[str]]
    shoe_sizes: Optional[List[int]]
    color: Optional[str]
    
    # Цифровые товары
    file_size: Optional[float]
    file_size_unit: str
    file_format: Optional[str]
    access_duration: Optional[int]
    download_link: Optional[str]
    system_requirements: Optional[str]
    
    # Еда
    calories: Optional[int]
    spiciness: str
    cooking_time: Optional[int]
    ingredients: Optional[List[str]]
    allergens: Optional[List[str]]
    portion_weight: Optional[str]
    
    # Услуги
    service_duration: Optional[int]
    service_duration_unit: str
    requirements: Optional[str]
    included: Optional[str]
    venue: Optional[str]
    duration: Optional[str]
    age_restrictions: Optional[str]
    
    # Подписки
    subscription_features: Optional[List[str]]
    
    # Статусы
    is_active: bool  # Маппится на is_available в БД
    is_digital: bool
    is_new: bool
    is_popular: bool
    is_on_order: bool
    in_stock: bool
    stock_type: str
    stock_quantity: Optional[int]
    
    # Вариации
    has_variants: bool
    has_variations: bool
    variations: Optional[List[dict]] = []
    attributes: Optional[List[dict]] = []
    
    # Кастомные цены
    custom_prices: Optional[List[dict]] = []
    
    # Системные поля
    created_at: datetime
    updated_at: datetime

# ===== МОДЕЛИ КАТЕГОРИЙ =====

class CategoryCreate(BaseModel):
    name: str
    description: Optional[str] = None
    shop_id: int
    parent_id: Optional[int] = None  # Для создания подкатегорий
    is_active: bool = True

class CategoryUpdateRequest(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    is_active: Optional[bool] = None

class CategoryImageUpload(BaseModel):
    """Модель для загрузки изображения категории"""
    category_id: int
    image_storage_id: str  # Уникальный ID из файлового хранилища

class CategoryResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    shop_id: int
    parent_id: Optional[int]
    level: int
    image_url: Optional[str]
    image_storage_id: Optional[str]
    is_active: bool
    position: int  # Было sort_order
    products_count: int
    children_count: int
    created_at: datetime
    updated_at: Optional[datetime]  # Может быть None
    
    # Дополнительные поля для удобства
    can_have_children: bool = True
    full_path: List[str] = []

class CategoryTreeResponse(BaseModel):
    """Модель для древовидного представления категорий"""
    id: int
    name: str
    description: Optional[str]
    image_url: Optional[str]
    level: int
    products_count: int
    is_active: bool
    children: List['CategoryTreeResponse'] = []

# Обновляем forward reference для recursive модели
CategoryTreeResponse.model_rebuild()

# ===== МОДЕЛИ ЗАКАЗОВ =====

class OrderCreate(BaseModel):
    shop_id: int
    customer_telegram_id: str
    customer_name: Optional[str] = None
    customer_phone: Optional[str] = None
    items: List[dict] = []
    shipping_address: Optional[str] = None
    notes: Optional[str] = None

class OrderResponse(BaseModel):
    id: int
    shop_id: int
    customer_telegram_id: str
    total_amount: float
    status: str
    created_at: datetime
    updated_at: datetime

# ===== МОДЕЛИ TELEGRAM WEBHOOK =====

class TelegramUpdate(BaseModel):
    """Модель для входящих обновлений от Telegram"""
    update_id: int
    message: Optional[dict] = None
    callback_query: Optional[dict] = None
    inline_query: Optional[dict] = None 