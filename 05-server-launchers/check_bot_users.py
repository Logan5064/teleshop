#!/usr/bin/env python3
import asyncio
import sys
import os

# Добавляем путь к shared модулям
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(current_dir, "05-server-launchers", "config")
sys.path.insert(0, config_path)

from shared.utils.database import get_db_direct
from sqlalchemy import text

async def check_bot_users():
    print('🔍 Проверяем таблицу bot_users...')
    async with get_db_direct() as db:
        try:
            # Проверяем все записи для shop_id=4
            result = await db.execute(text('SELECT shop_id, telegram_id, first_name, last_name, username, is_blocked FROM bot_users WHERE shop_id = 4'))
            rows = result.fetchall()
            if rows:
                print(f'✅ Найдено {len(rows)} записей для shop_id=4:')
                for row in rows:
                    blocked_status = " (ЗАБЛОКИРОВАН)" if row[5] else ""
                    print(f'  - {row[2] or "N/A"} {row[3] or ""} (@{row[4] or "N/A"}) - ID: {row[1]}{blocked_status}')
            else:
                print('⚠️ Нет записей для shop_id=4')
                
            # Проверяем общее количество записей
            result_total = await db.execute(text('SELECT COUNT(*) FROM bot_users'))
            total = result_total.scalar()
            print(f'📊 Общее количество пользователей в БД: {total}')
            
        except Exception as e:
            print(f'❌ Ошибка доступа к таблице bot_users: {e}')
            print('💡 Возможно таблица не создана')

if __name__ == "__main__":
    asyncio.run(check_bot_users()) 