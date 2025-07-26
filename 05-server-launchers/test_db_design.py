#!/usr/bin/env python3

import sys
import os
import asyncio
import json
from datetime import datetime, timezone

# Добавляем пути для импорта модулей
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(current_dir, "config")
sys.path.insert(0, config_path)
sys.path.insert(0, current_dir)

async def test_design_save():
    try:
        from shared.utils.database import get_db
        from sqlalchemy import text
        
        print('🔍 ДИАГНОСТИКА СОХРАНЕНИЯ ДИЗАЙНОВ:')
        
        # Подключаемся к БД
        async for db in get_db():
            try:
                # 1. Проверяем существование таблицы designs
                result = await db.execute(text("SELECT COUNT(*) FROM designs"))
                designs_count = result.scalar()
                print(f'📊 В таблице designs записей: {designs_count}')
                
                # 2. Проверяем пользователей с ботами  
                result = await db.execute(text("""
                    SELECT u.id, u.telegram_id, COUNT(s.id) as bots_count
                    FROM users u 
                    LEFT JOIN shops s ON u.id = s.user_id 
                    WHERE u.id > 0 
                    GROUP BY u.id, u.telegram_id 
                    LIMIT 3
                """))
                users = result.fetchall()
                
                if users:
                    print(f'👤 Найдено пользователей с ботами: {len(users)}')
                    for user in users:
                        print(f'  - User ID: {user[0]}, TG: {user[1]}, Ботов: {user[2]}')
                else:
                    print('❌ НЕТ ПОЛЬЗОВАТЕЛЕЙ С БОТАМИ!')
                    break
                    
                # 3. Проверяем API endpoint напрямую
                if users and users[0][2] > 0:
                    user_id = users[0][0]
                    
                    # Получаем первого бота пользователя
                    result = await db.execute(text(
                        "SELECT id FROM shops WHERE user_id = :user_id LIMIT 1"
                    ), {"user_id": user_id})
                    shop = result.fetchone()
                    
                    if shop:
                        shop_id = shop[0]
                        print(f'🤖 Тестируем сохранение для пользователя {user_id}, shop_id={shop_id}')
                        
                        # Тестовый дизайн
                        test_design = {
                            "theme_name": "test",
                            "primary_color": "#ff0000",
                            "secondary_color": "#00ff00",
                            "font_family": "Arial",
                            "blocks_data": [{"type": "test", "data": {}}],
                            "is_active": True
                        }
                        
                        # Пытаемся вставить дизайн в БД
                        insert_query = text("""
                            INSERT INTO designs (
                                user_id, shop_id, name, description, design_data, 
                                is_template, is_public, created_at, updated_at
                            ) VALUES (
                                :user_id, :shop_id, :name, :description, :design_data,
                                :is_template, :is_public, :created_at, :updated_at
                            ) RETURNING id
                        """)
                        
                        result = await db.execute(insert_query, {
                            "user_id": user_id,
                            "shop_id": shop_id,
                            "name": "TEST Дизайн",
                            "description": "Тестовый дизайн для проверки",
                            "design_data": json.dumps(test_design),
                            "is_template": False,
                            "is_public": False,
                            "created_at": datetime.now(timezone.utc),
                            "updated_at": datetime.now(timezone.utc)
                        })
                        
                        new_id = result.fetchone()[0]
                        await db.commit()
                        
                        print(f'✅ ТЕСТОВЫЙ ДИЗАЙН СОЗДАН: ID={new_id}')
                        
                        # Проверяем что дизайн сохранился
                        result = await db.execute(
                            text("SELECT COUNT(*) FROM designs WHERE id = :id"), 
                            {"id": new_id}
                        )
                        count = result.fetchone()[0]
                        
                        if count == 1:
                            print('✅ ДИЗАЙН УСПЕШНО СОХРАНЕН В БД!')
                        else:
                            print('❌ ДИЗАЙН НЕ НАЙДЕН В БД!')
                            
                        # Теперь проверим что видит WebApp генератор
                        result = await db.execute(text("""
                            SELECT d.design_data
                            FROM designs d
                            LEFT JOIN shops s ON d.shop_id = s.id
                            WHERE d.shop_id = :shop_id 
                            AND (s.is_bot_active = true OR d.user_id IS NULL)
                            ORDER BY d.created_at DESC
                            LIMIT 1
                        """), {"shop_id": shop_id})
                        
                        design_row = result.fetchone()
                        if design_row:
                            print('✅ WebApp генератор ВИДИТ дизайн!')
                            design_data = json.loads(design_row[0])
                            print(f'   - Блоков: {len(design_data.get("blocks_data", []))}')
                        else:
                            print('❌ WebApp генератор НЕ видит дизайн!')
                            
                    else:
                        print('❌ У пользователя нет ботов!')
                        
            except Exception as e:
                print(f'❌ ОШИБКА БД: {e}')
                await db.rollback()
            break
            
    except ImportError as e:
        print(f'❌ ОШИБКА ИМПОРТА: {e}')
    except Exception as e:
        print(f'❌ ОБЩАЯ ОШИБКА: {e}')

if __name__ == "__main__":
    asyncio.run(test_design_save())
    print('📊 Диагностика завершена') 