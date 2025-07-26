#!/usr/bin/env python3

import sys, os, asyncio, json

sys.path.insert(0, 'config')
sys.path.insert(0, '.')

async def check_design_data():
    from shared.utils.database import get_db
    from sqlalchemy import text
    
    async for db in get_db():
        result = await db.execute(text('SELECT design_data FROM designs WHERE id = 741'))
        design_row = result.fetchone()
        
        if design_row:
            if isinstance(design_row[0], str):
                design_data = json.loads(design_row[0])
            else:
                design_data = design_row[0]
                
            print('🔍 ДАННЫЕ ДИЗАЙНА В БД:')
            print(json.dumps(design_data, indent=2, ensure_ascii=False))
            
            blocks_data = design_data.get('blocks_data', [])
            print(f'\n📦 Найдено блоков: {len(blocks_data)}')
            
            for i, block in enumerate(blocks_data):
                print(f'  Блок {i}: type="{block.get("type")}", data={block.get("data")}')
        break

if __name__ == "__main__":
    asyncio.run(check_design_data()) 