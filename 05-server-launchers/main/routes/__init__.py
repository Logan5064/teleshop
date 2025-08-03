"""
📋 Экспорт всех API роутеров для TeleShop Constructor
Модульная архитектура - каждый роутер в отдельном файле
"""

from .auth_routes import router as auth_router
from .design_routes import router as design_router
from .analytics_routes import router as analytics_router
from .admin_routes import router as admin_router
from .product_routes import router as product_router
from .category_routes import router as category_router
from .order_routes import router as order_router
from .file_upload_routes import router as file_upload_router
from .cart_routes import router as cart_router
from .favorites_routes import router as favorites_router
from .migration_routes import router as migration_router

__all__ = [
    "auth_router",
    "design_router",
    "analytics_router",
    "admin_router",
    "product_router",
    "category_router",
    "order_router",
    "file_upload_router",
    "cart_router",
    "favorites_router",
    "migration_router"
] 