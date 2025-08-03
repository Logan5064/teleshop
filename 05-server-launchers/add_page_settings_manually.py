#!/usr/bin/env python3

import sys, os, asyncio, json

sys.path.insert(0, 'config')
sys.path.insert(0, '.')

async def add_page_settings_manually():
    from shared.utils.database import get_db
    from sqlalchemy import text
    
    async for db in get_db():
        # Тестовые page_settings
        test_page_settings = {
            "cart": {
                "style": "modal",
                "showQuantity": False,
                "showTotalPrice": True,
                "showContinueShopping": True,
                "showEmptyCartMessage": True,
                "autoSave": True,
                "currency": "USD"
            },
            "profile": {
                "showAvatar": True,
                "showName": True,
                "showEmail": False,
                "showPhone": True,
                "showOrderHistory": True,
                "allowEdit": False
            },
            "checkout": {
                "requirePhone": True,
                "requireEmail": True,
                "requireAddress": True,
                "enableDelivery": True,
                "enablePickup": False,
                "paymentMethod": "multiple",
                "autoConfirm": True
            },
            "categories": {
                "showImages": True,
                "showDescription": False,
                "showProductCount": True,
                "showSubcategories": False,
                "layoutStyle": "cards",
                "columnsCount": 3,
                "enableSearch": True,
                "enableFilters": False,
                "sortBy": "count"
            }
        }
        
        # Получаем текущий design_data
        result = await db.execute(text('''
            SELECT id, design_data
            FROM designs 
            WHERE shop_id = 4
            ORDER BY created_at DESC
            LIMIT 1
        '''))
        
        design = result.fetchone()
        if design:
            if isinstance(design.design_data, str):
                design_data = json.loads(design.design_data)
            else:
                design_data = design.design_data
            
            # Добавляем page_settings
            design_data['page_settings'] = test_page_settings
            
            # Обновляем дизайн
            result = await db.execute(text('''
                UPDATE designs 
                SET design_data = :design_data
                WHERE id = :design_id
                RETURNING id
            '''), {
                "design_data": json.dumps(design_data),
                "design_id": design.id
            })
            
            updated_design = result.fetchone()
            if updated_design:
                print(f'✅ Обновлен дизайн ID {updated_design.id} с page_settings')
                await db.commit()
                
                # Проверяем что сохранилось
                result = await db.execute(text('''
                    SELECT design_data->'page_settings' as page_settings
                    FROM designs 
                    WHERE id = :design_id
                '''), {"design_id": design.id})
                
                check = result.fetchone()
                if check and check.page_settings:
                    print(f'\n🔍 ПРОВЕРКА: page_settings сохранены!')
                    print(json.dumps(check.page_settings, indent=2, ensure_ascii=False))
                    
                    # Проверяем конкретные значения
                    cart_style = check.page_settings.get('cart', {}).get('style')
                    categories_layout = check.page_settings.get('categories', {}).get('layoutStyle')
                    
                    print(f'\n📊 Ключевые настройки:')
                    print(f'  Cart style: {cart_style}')
                    print(f'  Categories layout: {categories_layout}')
                else:
                    print('❌ page_settings не сохранились!')
            else:
                print('❌ Ошибка обновления дизайна')
        else:
            print('❌ Дизайн не найден!')
        
        break

if __name__ == "__main__":
    asyncio.run(add_page_settings_manually())