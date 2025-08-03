#!/usr/bin/env python3
"""
Простой тест: проверяем можем ли мы сохранить page_settings прямо в БД
и потом проверить работает ли это в конструкторе
"""

import asyncio
import json
import sys
import asyncpg
from datetime import datetime

# Добавляем путь к модулям
sys.path.append('/app')

# Конфигурация БД
DB_CONFIG = {
    'host': 'ladixoofilad.beget.app',
    'port': 5432,
    'user': 'ladixoofilad_shop',
    'password': 'YGU8wV3X',
    'database': 'ladixoofilad_shop'
}

async def test_page_settings_save():
    """Тест сохранения page_settings с новыми значениями"""
    
    print("🧪 ТЕСТ: Сохранение новых page_settings для проверки frontend")
    print("=" * 60)
    
    conn = await asyncpg.connect(**DB_CONFIG)
    
    try:
        # 1. Получаем текущий дизайн
        design = await conn.fetchrow(
            "SELECT id, name, design_data FROM designs WHERE shop_id = 4 AND is_active = true ORDER BY updated_at DESC LIMIT 1"
        )
        
        if not design:
            print("❌ Активный дизайн не найден!")
            return
        
        print(f"📋 Найден дизайн ID {design['id']}: {design['name']}")
        
        # 2. Подготавливаем новые настройки профиля (отличающиеся от дефолтных)
        new_page_settings = {
            "profile": {
                "showAvatar": False,  # Изменено: было True
                "showName": True,
                "showPhone": True,
                "allowEdit": True     # Изменено: было False
            },
            "cart": {
                "showTotalPrice": True,
                "showContinueShopping": False,  # Изменено: было True
                "showEmptyCartMessage": True,
                "autoSave": True,
                "currency": "RUB"     # Изменено: было USD
            },
            "categories": {
                "showImages": False,  # Изменено: было True
                "showDescription": True,  # Изменено: было False
                "showProductCount": True,
                "showSubcategories": True,  # Изменено: было False
                "layoutStyle": "list",  # Изменено: было cards
                "columnsCount": 2,    # Изменено: было 3
                "enableSearch": False,  # Изменено: было True
                "enableFilters": True,  # Изменено: было False
                "sortBy": "name"      # Изменено: было count
            },
            "checkout": {
                "requirePhone": False,  # Изменено: было True
                "requireEmail": False,  # Изменено: было True
                "requireAddress": False,  # Изменено: было True
                "enableDelivery": False,  # Изменено: было True
                "enablePickup": True,   # Изменено: было False
                "paymentMethod": "cash",  # Изменено: было multiple
                "autoConfirm": False    # Изменено: было True
            }
        }
        
        print("✅ Подготовлены новые page_settings с измененными значениями")
        
        # 3. Обновляем design_data с новыми page_settings
        current_data = design['design_data']
        current_data['page_settings'] = new_page_settings
        
        # Обновляем в БД
        await conn.execute(
            "UPDATE designs SET design_data = $1, updated_at = $2 WHERE id = $3",
            json.dumps(current_data),
            datetime.now(),
            design['id']
        )
        
        print(f"💾 Обновлен дизайн ID {design['id']} с новыми page_settings")
        
        # 4. Проверяем что сохранилось
        updated_design = await conn.fetchrow(
            "SELECT design_data FROM designs WHERE id = $1",
            design['id']
        )
        
        if updated_design:
            saved_data = updated_design['design_data']
            if 'page_settings' in saved_data:
                saved_profile = saved_data['page_settings'].get('profile', {})
                saved_cart = saved_data['page_settings'].get('cart', {})
                saved_categories = saved_data['page_settings'].get('categories', {})
                
                print(f"\n📊 ПРОВЕРКА СОХРАНЕННЫХ НАСТРОЕК:")
                print(f"  Profile.showAvatar: {saved_profile.get('showAvatar')} (ожидается: False)")
                print(f"  Profile.allowEdit: {saved_profile.get('allowEdit')} (ожидается: True)")
                print(f"  Cart.currency: {saved_cart.get('currency')} (ожидается: RUB)")
                print(f"  Cart.showContinueShopping: {saved_cart.get('showContinueShopping')} (ожидается: False)")
                print(f"  Categories.layoutStyle: {saved_categories.get('layoutStyle')} (ожидается: list)")
                print(f"  Categories.showImages: {saved_categories.get('showImages')} (ожидается: False)")
                
                # Проверяем ключевые изменения
                checks = [
                    saved_profile.get('showAvatar') == False,
                    saved_profile.get('allowEdit') == True,
                    saved_cart.get('currency') == 'RUB',
                    saved_cart.get('showContinueShopping') == False,
                    saved_categories.get('layoutStyle') == 'list',
                    saved_categories.get('showImages') == False
                ]
                
                if all(checks):
                    print("\n✅ УСПЕХ: Все page_settings сохранены корректно!")
                    print("\n🎯 СЛЕДУЮЩИЙ ШАГ: Теперь проверьте в конструкторе:")
                    print("   1. Откройте конструктор")
                    print("   2. Перейдите в настройки профиля")
                    print("   3. Проверьте что showAvatar=false, allowEdit=true")
                    print("   4. Перейдите в настройки корзины")  
                    print("   5. Проверьте что currency=RUB, showContinueShopping=false")
                    print("   6. Попробуйте сохранить дизайн и проверьте что настройки сохраняются")
                else:
                    print("\n❌ ОШИБКА: Некоторые page_settings сохранились неверно!")
            else:
                print("\n❌ ОШИБКА: page_settings не найдены в сохраненных данных!")
        
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        import traceback
        traceback.print_exc()
    
    finally:
        await conn.close()

if __name__ == "__main__":
    asyncio.run(test_page_settings_save())