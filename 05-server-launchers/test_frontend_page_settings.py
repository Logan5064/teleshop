#!/usr/bin/env python3
"""
Тест сохранения page_settings через frontend API
"""

import asyncio
import json
import os
import sys
import aiohttp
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

async def check_design_before_after():
    """Проверяем design_data до и после обновления через API"""
    
    print("🔍 ТЕСТ: Сохранение page_settings через frontend API")
    print("=" * 60)
    
    # Подключаемся к БД
    conn = await asyncpg.connect(**DB_CONFIG)
    
    try:
        # 1. Проверяем текущее состояние
        print("📋 ШАГ 1: Текущее состояние дизайна")
        current_design = await conn.fetchrow(
            "SELECT id, name, design_data FROM designs WHERE shop_id = 4 AND is_active = true ORDER BY updated_at DESC LIMIT 1"
        )
        
        if current_design:
            design_data = current_design['design_data']
            print(f"  Design ID: {current_design['id']}")
            print(f"  Name: {current_design['name']}")
            print(f"  page_settings до: {'✅ Есть' if 'page_settings' in design_data else '❌ Нет'}")
            
            if 'page_settings' in design_data:
                print(f"  Profile settings: {design_data['page_settings'].get('profile', 'Нет')}")
        else:
            print("❌ Активный дизайн не найден!")
            return
        
        # 2. Тестовые данные для обновления
        print("\n📝 ШАГ 2: Подготовка тестовых данных")
        test_page_settings = {
            "profile": {
                "showAvatar": True,
                "showName": True,
                "showPhone": False,  # Изменяем для теста
                "allowEdit": True    # Изменяем для теста
            },
            "cart": {
                "showTotalPrice": True,
                "showContinueShopping": False,  # Изменяем для теста
                "showEmptyCartMessage": True,
                "autoSave": False,  # Изменяем для теста
                "currency": "RUB"   # Изменяем для теста
            },
            "categories": {
                "showImages": False,  # Изменяем для теста
                "showDescription": True,  # Изменяем для теста
                "showProductCount": True,
                "showSubcategories": True,  # Изменяем для теста
                "layoutStyle": "list",  # Изменяем для теста
                "columnsCount": 2,  # Изменяем для теста
                "enableSearch": False,  # Изменяем для теста
                "enableFilters": True,  # Изменяем для теста
                "sortBy": "name"  # Изменяем для теста
            },
            "checkout": {
                "requirePhone": False,  # Изменяем для теста
                "requireEmail": False,  # Изменяем для теста
                "requireAddress": False,  # Изменяем для теста
                "enableDelivery": False,  # Изменяем для теста
                "enablePickup": True,  # Изменяем для теста
                "paymentMethod": "card",  # Изменяем для теста
                "autoConfirm": False  # Изменяем для теста
            }
        }
        
        print("  ✅ Подготовлены тестовые page_settings с измененными значениями")
        
        # 3. Обновляем через API (симулируем frontend)
        print("\n🔄 ШАГ 3: Обновление через backend API")
        
        # Подготавливаем полные данные дизайна
        update_data = {
            "shop_id": 4,
            "theme_name": design_data.get("theme_name", "custom"),
            "primary_color": design_data.get("primary_color", "#ff6b35"),
            "secondary_color": design_data.get("secondary_color", "#2d2d2d"),
            "font_family": design_data.get("font_family", "system-ui"),
            "blocks_data": design_data.get("blocks_data", []),
            "page_settings": test_page_settings,  # Новые настройки
            "is_active": True,
            "name": current_design['name'],
            "description": f"Тест обновления page_settings - {datetime.now().strftime('%H:%M:%S')}",
            "is_template": False
        }
        
        # Делаем HTTP запрос к backend API
        async with aiohttp.ClientSession() as session:
            url = f"http://localhost:8000/secure/designs/{current_design['id']}"
            headers = {
                'Content-Type': 'application/json',
                # Здесь должен быть реальный session_token, но для теста пропускаем
            }
            
            async with session.put(url, json=update_data, headers=headers) as response:
                if response.status == 200:
                    result = await response.json()
                    print(f"  ✅ API вернул: {response.status}")
                    print(f"  Design ID: {result.get('id', 'N/A')}")
                else:
                    print(f"  ❌ API ошибка: {response.status}")
                    text = await response.text()
                    print(f"  Ответ: {text[:200]}...")
        
        # 4. Проверяем результат в БД
        print("\n🔍 ШАГ 4: Проверка результата в БД")
        await asyncio.sleep(1)  # Даем время на обновление
        
        updated_design = await conn.fetchrow(
            "SELECT id, name, design_data, updated_at FROM designs WHERE id = $1",
            current_design['id']
        )
        
        if updated_design:
            new_design_data = updated_design['design_data']
            print(f"  Design ID: {updated_design['id']}")
            print(f"  Updated at: {updated_design['updated_at']}")
            print(f"  page_settings после: {'✅ Есть' if 'page_settings' in new_design_data else '❌ Нет'}")
            
            if 'page_settings' in new_design_data:
                saved_profile = new_design_data['page_settings'].get('profile', {})
                saved_cart = new_design_data['page_settings'].get('cart', {})
                
                print(f"\n📊 СРАВНЕНИЕ НАСТРОЕК ПРОФИЛЯ:")
                print(f"  showPhone: отправлено={test_page_settings['profile']['showPhone']}, сохранено={saved_profile.get('showPhone', 'N/A')}")
                print(f"  allowEdit: отправлено={test_page_settings['profile']['allowEdit']}, сохранено={saved_profile.get('allowEdit', 'N/A')}")
                
                print(f"\n📊 СРАВНЕНИЕ НАСТРОЕК КОРЗИНЫ:")
                print(f"  currency: отправлено={test_page_settings['cart']['currency']}, сохранено={saved_cart.get('currency', 'N/A')}")
                print(f"  autoSave: отправлено={test_page_settings['cart']['autoSave']}, сохранено={saved_cart.get('autoSave', 'N/A')}")
                
                # Проверяем соответствие
                profile_match = (
                    saved_profile.get('showPhone') == test_page_settings['profile']['showPhone'] and
                    saved_profile.get('allowEdit') == test_page_settings['profile']['allowEdit']
                )
                cart_match = (
                    saved_cart.get('currency') == test_page_settings['cart']['currency'] and
                    saved_cart.get('autoSave') == test_page_settings['cart']['autoSave']
                )
                
                if profile_match and cart_match:
                    print("\n✅ УСПЕХ: page_settings сохранены корректно!")
                else:
                    print("\n❌ ОШИБКА: page_settings сохранены некорректно!")
            else:
                print("\n❌ ОШИБКА: page_settings не сохранились!")
        
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        import traceback
        traceback.print_exc()
    
    finally:
        await conn.close()

if __name__ == "__main__":
    asyncio.run(check_design_before_after())