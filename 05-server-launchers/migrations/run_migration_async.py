#!/usr/bin/env python3
"""
Выполнение SQL миграции для создания таблиц корзины и избранного
"""

import asyncio
import asyncpg
from pathlib import Path

# Параметры подключения
DATABASE_URL = "postgresql://admin:MaX201095!@5.35.88.26/teleshop_constructor"

async def run_migration():
    """Выполняет SQL миграцию"""
    try:
        # Читаем SQL файл
        migration_path = Path(__file__).parent / "create_cart_tables.sql"
        with open(migration_path, 'r', encoding='utf-8') as f:
            sql_script = f.read()
        
        # Подключаемся к БД
        conn = await asyncpg.connect(DATABASE_URL)
        
        print("🔄 Выполняем миграцию...")
        
        # Выполняем SQL скрипт
        await conn.execute(sql_script)
        
        # Проверяем что таблицы созданы
        rows = await conn.fetch("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name IN ('user_cart', 'user_favorites')
        """)
        
        tables = [row['table_name'] for row in rows]
        print(f"✅ Созданы таблицы: {tables}")
        
        await conn.close()
        
        print("✅ Миграция выполнена успешно!")
        
    except Exception as e:
        print(f"❌ Ошибка миграции: {e}")
        raise

if __name__ == "__main__":
    asyncio.run(run_migration())