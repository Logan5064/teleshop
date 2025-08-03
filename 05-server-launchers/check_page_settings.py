#!/usr/bin/env python3

import sys, os, asyncio, json

sys.path.insert(0, 'config')
sys.path.insert(0, '.')

async def check_page_settings():
    from shared.utils.database import get_db
    from sqlalchemy import text
    
    async for db in get_db():
        # Проверяем структуру таблицы designs
        print('📋 Структура таблицы designs:')
        result = await db.execute(text('''
            SELECT column_name, data_type, is_nullable
            FROM information_schema.columns 
            WHERE table_name = 'designs'
            ORDER BY ordinal_position;
        '''))
        
        for row in result:
            print(f'  {row.column_name}: {row.data_type} (nullable: {row.is_nullable})')
        
        print('\n' + '='*50)
        
        # Проверяем есть ли page_settings в дизайнах
        result = await db.execute(text('''
            SELECT id, shop_id, design_data->'page_settings' as page_settings
            FROM designs 
            WHERE shop_id = 4
            ORDER BY created_at DESC
            LIMIT 3
        '''))
        
        print('\n🔍 ПРОВЕРКА page_settings для shop_id=4:')
        for row in result:
            print(f'  Design ID {row.id}: page_settings = {row.page_settings}')
        
        break

if __name__ == "__main__":
    asyncio.run(check_page_settings())