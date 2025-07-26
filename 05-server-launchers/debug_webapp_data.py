import asyncio
import json
import sys
import os

# Добавляем путь к shared модулям
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(current_dir, "config")
sys.path.insert(0, config_path)

from sqlalchemy import text
from shared.utils.database import AsyncSessionLocal

async def check_design_data():
    """Проверяем данные дизайна для shop_id=4"""
    async with AsyncSessionLocal() as session:
        # Получаем данные дизайна
        result = await session.execute(
            text("""
                SELECT id, shop_id, user_id, theme_name, primary_color, secondary_color, design_data, created_at
                FROM designs 
                WHERE shop_id = :shop_id 
                ORDER BY created_at DESC 
                LIMIT 3
            """),
            {"shop_id": 4}
        )
        
        designs = result.fetchall()
        
        if not designs:
            print("❌ Дизайны для shop_id=4 не найдены!")
            return
            
        print(f"✅ Найдено {len(designs)} дизайнов для shop_id=4:")
        print("=" * 80)
        
        for design in designs:
            print(f"🆔 ID: {design.id}")
            print(f"👤 User ID: {design.user_id}")
            print(f"🎨 Theme: {design.theme_name}")
            print(f"🟦 Primary: {design.primary_color}")
            print(f"🟩 Secondary: {design.secondary_color}")
            print(f"📅 Created: {design.created_at}")
            
            # Парсим design_data
            if design.design_data:
                if isinstance(design.design_data, str):
                    data = json.loads(design.design_data)
                else:
                    data = design.design_data
                    
                print(f"📦 Design Data Keys: {list(data.keys())}")
                
                if 'blocks_data' in data:
                    blocks = data['blocks_data']
                    print(f"🧱 Blocks count: {len(blocks)}")
                    for i, block in enumerate(blocks):
                        print(f"   Block {i}: type={block.get('type')}, id={block.get('id')}")
                        if 'data' in block:
                            block_data = block['data']
                            print(f"   Block {i} data keys: {list(block_data.keys())}")
                else:
                    print("❌ Нет blocks_data!")
                    
                print(f"📄 Full design_data (first 500 chars): {json.dumps(data, indent=2, ensure_ascii=False)[:500]}...")
            else:
                print("❌ design_data пустой!")
                
            print("-" * 80)

if __name__ == "__main__":
    asyncio.run(check_design_data()) 