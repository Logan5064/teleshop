#!/usr/bin/env python3

import sys, os, asyncio, json

sys.path.insert(0, 'config')
sys.path.insert(0, '.')

async def check_current_design_data():
    from shared.utils.database import get_db
    from sqlalchemy import text
    
    async for db in get_db():
        # Проверяем текущие данные дизайна
        result = await db.execute(text('''
            SELECT id, name, design_data
            FROM designs 
            WHERE shop_id = 4
            ORDER BY created_at DESC
            LIMIT 1
        '''))
        
        design = result.fetchone()
        if design:
            print(f'🔍 ТЕКУЩИЙ ДИЗАЙН ID {design.id}: {design.name}')
            print('\n📋 СТРУКТУРА design_data:')
            
            if isinstance(design.design_data, str):
                design_data = json.loads(design.design_data)
            else:
                design_data = design.design_data
                
            print(json.dumps(design_data, indent=2, ensure_ascii=False))
            
            # Проверяем есть ли page_settings
            if 'page_settings' in design_data:
                print(f'\n✅ page_settings найден: {design_data["page_settings"]}')
            else:
                print(f'\n❌ page_settings отсутствует!')
                print(f'📝 Доступные ключи: {list(design_data.keys())}')
        else:
            print('❌ Дизайн не найден!')
        
        break

if __name__ == "__main__":
    asyncio.run(check_current_design_data())