#!/usr/bin/env python3
import asyncio
import sys, os

# Добавляем пути для backend
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(current_dir, "config")
sys.path.insert(0, config_path)

async def activate_design():
    from shared.utils.database import get_db
    from sqlalchemy import text
    
    async for db in get_db():
        # Активируем дизайн для shop_id = 4
        result = await db.execute(text("""
            UPDATE designs 
            SET is_active = true 
            WHERE shop_id = 4
        """))
        
        await db.commit()
        print(f"✅ Активировано дизайнов: {result.rowcount}")
        
        # Проверяем результат
        check = await db.execute(text("""
            SELECT d.id, d.shop_id, d.is_active, s.is_bot_active, s.name 
            FROM designs d 
            JOIN shops s ON d.shop_id = s.id 
            WHERE d.shop_id = 4
        """))
        
        designs = check.fetchall()
        
        print(f"🔍 Найдено дизайнов для магазина 4: {len(designs)}")
        for design in designs:
            print(f"  - Design ID: {design[0]}, Active: {design[2]}, Shop Active: {design[3]}, Shop: {design[4]}")
        
        break

if __name__ == "__main__":
    asyncio.run(activate_design()) 