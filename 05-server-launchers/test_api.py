#!/usr/bin/env python3

import requests
import json

def test_design_api():
    print('🌐 ТЕСТ API ДИЗАЙНОВ:')
    
    # Тестируем получение дизайна
    try:
        print('\n1. Тест GET /constructor/design/4:')
        response = requests.get('http://localhost:8000/constructor/design/4')
        print(f'   Status: {response.status_code}')
        if response.status_code == 200:
            data = response.json()
            print(f'   Success: {data.get("success")}')
            print(f'   Shop ID: {data.get("shop_id")}')
            print(f'   Blocks: {data.get("blocks_count")}')
        else:
            print(f'   Error: {response.text[:200]}...')
    except Exception as e:
        print(f'   ❌ Ошибка: {e}')
    
    # Тестируем WebApp
    try:
        print('\n2. Тест GET /webapp/4:')
        response = requests.get('http://localhost:8000/webapp/4')
        print(f'   Status: {response.status_code}')
        if response.status_code == 200:
            html_size = len(response.text)
            print(f'   HTML размер: {html_size} символов')
            if 'categories-classic' in response.text:
                print('   ✅ Блок categories-classic найден!')
            else:
                print('   ❌ Блок categories-classic НЕ найден!')
        else:
            print(f'   Error: {response.text[:200]}...')
    except Exception as e:
        print(f'   ❌ Ошибка: {e}')

if __name__ == "__main__":
    test_design_api() 