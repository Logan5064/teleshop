"""
Временный роут для выполнения миграции
"""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
import logging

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

logger = logging.getLogger("migration_routes")

router = APIRouter(prefix="/api", tags=["migration"])

@router.post("/public/run-cart-migration")
async def run_cart_migration(db: AsyncSession = Depends(get_db)):
    """Выполнить миграцию для создания таблиц корзины"""
    try:
        # SQL для создания таблиц
        sql_commands = [
            """
            CREATE TABLE IF NOT EXISTS user_cart (
                id SERIAL PRIMARY KEY,
                telegram_user_id VARCHAR(50) NOT NULL,
                shop_id INTEGER NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
                product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
                quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
                added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
                CONSTRAINT _user_shop_product_uc UNIQUE (telegram_user_id, shop_id, product_id)
            )
            """,
            "CREATE INDEX IF NOT EXISTS idx_user_cart_telegram_user_id ON user_cart(telegram_user_id)",
            "CREATE INDEX IF NOT EXISTS idx_user_cart_shop_id ON user_cart(shop_id)",
            "CREATE INDEX IF NOT EXISTS idx_user_cart_product_id ON user_cart(product_id)",
            """
            CREATE TABLE IF NOT EXISTS user_favorites (
                id SERIAL PRIMARY KEY,
                telegram_user_id VARCHAR(50) NOT NULL,
                shop_id INTEGER NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
                product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
                added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
                CONSTRAINT _user_shop_product_fav_uc UNIQUE (telegram_user_id, shop_id, product_id)
            )
            """,
            "CREATE INDEX IF NOT EXISTS idx_user_favorites_telegram_user_id ON user_favorites(telegram_user_id)",
            "CREATE INDEX IF NOT EXISTS idx_user_favorites_shop_id ON user_favorites(shop_id)",
            "CREATE INDEX IF NOT EXISTS idx_user_favorites_product_id ON user_favorites(product_id)",
            """
            CREATE OR REPLACE FUNCTION update_updated_at_column()
            RETURNS TRIGGER AS $$
            BEGIN
                NEW.updated_at = CURRENT_TIMESTAMP;
                RETURN NEW;
            END;
            $$ language 'plpgsql'
            """,
            "DROP TRIGGER IF EXISTS update_user_cart_updated_at ON user_cart",
            """
            CREATE TRIGGER update_user_cart_updated_at BEFORE UPDATE
                ON user_cart FOR EACH ROW EXECUTE FUNCTION update_updated_at_column()
            """
        ]
        
        # Выполняем команды
        for sql in sql_commands:
            await db.execute(text(sql))
        
        await db.commit()
        
        # Проверяем что таблицы созданы
        result = await db.execute(text("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name IN ('user_cart', 'user_favorites')
            ORDER BY table_name
        """))
        
        tables = result.fetchall()
        
        return {
            "status": "success",
            "message": "Миграция выполнена успешно",
            "tables_created": [t[0] for t in tables]
        }
        
    except Exception as e:
        logger.error(f"Ошибка миграции: {e}")
        await db.rollback()
        return {
            "status": "error",
            "message": str(e)
        }