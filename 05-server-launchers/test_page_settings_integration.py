#!/usr/bin/env python3

import sys, os, asyncio, json

sys.path.insert(0, 'config')
sys.path.insert(0, '.')

async def test_page_settings_integration():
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
        
        # Обновляем дизайн с page_settings
        page_settings_json = json.dumps(test_page_settings)
        result = await db.execute(text(f'''
            UPDATE designs 
            SET design_data = jsonb_set(
                COALESCE(design_data, '{{}}'),
                '{{page_settings}}',
                '{page_settings_json}'::jsonb
            )
            WHERE shop_id = 4 AND id = (
                SELECT id FROM designs WHERE shop_id = 4 ORDER BY created_at DESC LIMIT 1
            )
            RETURNING id
        '''))
        
        updated_design = result.fetchone()
        if updated_design:
            print(f'✅ Обновлен дизайн ID {updated_design.id} с page_settings')
        
        await db.commit()
        
        # Проверяем что page_settings сохранились
        result = await db.execute(text('''
            SELECT id, design_data->'page_settings' as page_settings
            FROM designs 
            WHERE shop_id = 4
            ORDER BY created_at DESC
            LIMIT 1
        '''))
        
        design = result.fetchone()
        if design and design.page_settings:
            print(f'\n🔍 ПРОВЕРКА page_settings для Design ID {design.id}:')
            print(json.dumps(design.page_settings, indent=2, ensure_ascii=False))
            
            # Проверяем конкретные значения
            cart_style = design.page_settings.get('cart', {}).get('style')
            checkout_payment = design.page_settings.get('checkout', {}).get('paymentMethod')
            categories_layout = design.page_settings.get('categories', {}).get('layoutStyle')
            
            print(f'\n📊 Ключевые настройки:')
            print(f'  Cart style: {cart_style}')
            print(f'  Payment method: {checkout_payment}')
            print(f'  Categories layout: {categories_layout}')
        else:
            print('❌ page_settings не найдены!')
        
        break

if __name__ == "__main__":
    asyncio.run(test_page_settings_integration())