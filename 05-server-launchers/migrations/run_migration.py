#!/usr/bin/env python3
"""
Выполнение SQL миграции для создания таблиц корзины и избранного
"""

import psycopg2
import os
from pathlib import Path

# Параметры подключения
DB_CONFIG = {
    "host": "5.35.88.26",
    "database": "teleshop_constructor",
    "user": "admin",
    "password": "MaX201095!"
}

def run_migration():
    """Выполняет SQL миграцию"""
    try:
        # Читаем SQL файл
        migration_path = Path(__file__).parent / "create_cart_tables.sql"
        with open(migration_path, 'r', encoding='utf-8') as f:
            sql_script = f.read()
        
        # Подключаемся к БД
        conn = psycopg2.connect(**DB_CONFIG)
        conn.autocommit = True
        cursor = conn.cursor()
        
        print("🔄 Выполняем миграцию...")
        
        # Выполняем SQL скрипт
        cursor.execute(sql_script)
        
        # Проверяем что таблицы созданы
        cursor.execute("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name IN ('user_cart', 'user_favorites')
        """)
        
        tables = cursor.fetchall()
        print(f"✅ Созданы таблицы: {[t[0] for t in tables]}")
        
        cursor.close()
        conn.close()
        
        print("✅ Миграция выполнена успешно!")
        
    except Exception as e:
        print(f"❌ Ошибка миграции: {e}")
        raise

if __name__ == "__main__":
    run_migration()