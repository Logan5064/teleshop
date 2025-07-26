#!/usr/bin/env python3
"""
🤖 Скрипт для проверки данных ботов и дизайнов
"""

import asyncio
import asyncpg
import json
from datetime import datetime

# Конфигурация БД (из config/shared/utils/database.py)
DATABASE_URL = "postgresql+asyncpg://cloud_user:u61e&ke&!Ty1@ladixoofilad.beget.app:5432/default_db"

async def check_bots_and_designs():
    # Подключение к БД
    conn = await asyncpg.connect(DATABASE_URL.replace("+asyncpg", ""))
    
    try:
        print("🔍 ПРОВЕРКА ДАННЫХ БОТОВ И ДИЗАЙНОВ")
        print("=" * 50)
        
        # 0. Проверяем существующие таблицы
        tables = await conn.fetch("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
            ORDER BY table_name
        """)
        print(f"\n📋 СУЩЕСТВУЮЩИЕ ТАБЛИЦЫ ({len(tables)}):")
        table_names = []
        for table in tables:
            table_names.append(table[0])
            print(f"  • {table[0]}")
        
        # 1. Проверяем всех пользователей
        if 'users' in table_names:
            users = await conn.fetch("SELECT id, telegram_id, username FROM users ORDER BY id")
            print(f"\n👥 ПОЛЬЗОВАТЕЛИ ({len(users)}):")
            for user in users:
                print(f"  User {user[0]}: @{user[2]} (telegram_id: {user[1]})")
        
        # 2. Проверяем таблицу ботов (может называться по-другому)
        bot_table = None
        if 'user_bots' in table_names:
            bot_table = 'user_bots'
        elif 'bots' in table_names:
            bot_table = 'bots'
        elif 'telegram_bots' in table_names:
            bot_table = 'telegram_bots'
        
        if bot_table:
            print(f"\n🤖 СТРУКТУРА ТАБЛИЦЫ {bot_table}:")
            columns = await conn.fetch(f"""
                SELECT column_name, data_type 
                FROM information_schema.columns 
                WHERE table_name = '{bot_table}'
                ORDER BY ordinal_position
            """)
            for col in columns:
                print(f"  • {col[0]}: {col[1]}")
                
            bots = await conn.fetch(f"SELECT * FROM {bot_table} WHERE user_id = 3")
            print(f"\n🤖 БОТЫ ПОЛЬЗОВАТЕЛЯ ID=3 ({len(bots)}):")
            for bot in bots:
                print(f"  Bot: {dict(bot)}")
        else:
            print(f"\n❌ ТАБЛИЦА БОТОВ НЕ НАЙДЕНА!")
        
        # 3. Проверяем дизайны
        if 'designs' in table_names:
            print(f"\n📊 СТРУКТУРА ТАБЛИЦЫ designs:")
            columns = await conn.fetch("""
                SELECT column_name, data_type 
                FROM information_schema.columns 
                WHERE table_name = 'designs'
                ORDER BY ordinal_position
            """)
            for col in columns:
                print(f"  • {col[0]}: {col[1]}")
                
            designs = await conn.fetch("""
                SELECT id, shop_id, user_id, name, created_at
                FROM designs 
                WHERE user_id = 3 
                ORDER BY id DESC 
                LIMIT 10
            """)
            
            print(f"\n📋 ДИЗАЙНЫ ПОЛЬЗОВАТЕЛЯ ID=3 ({len(designs)}):")
            for design in designs:
                print(f"  Design {design[0]}: shop_id={design[1]} | {design[3]} | {design[4].strftime('%H:%M:%S')}")
                
            # Группировка по shop_id
            shop_ids = set(d[1] for d in designs)
            print(f"\n📊 СТАТИСТИКА ПО SHOP_ID:")
            for shop_id in sorted(shop_ids):
                count = len([d for d in designs if d[1] == shop_id])
                print(f"  shop_id {shop_id}: {count} дизайнов")
        
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        import traceback
        traceback.print_exc()
        
    finally:
        await conn.close()

if __name__ == "__main__":
    asyncio.run(check_bots_and_designs()) 