# 🗄️ ДИАГРАММА СХЕМЫ БД TELESHOP

## 📊 ОСНОВНАЯ СХЕМА СВЯЗЕЙ

```mermaid
graph TB
    %% Основные сущности
    Users["👥 users (5)<br/>Владельцы платформы<br/>• telegram_id<br/>• first_name<br/>• subscription_plan"]
    
    Shops["🏪 shops (2)<br/>Магазины<br/>• name<br/>• bot_token<br/>• bot_username<br/>• user_id"]
    
    BotSubs["🤖 bot_subscribers (7)<br/>Клиенты магазина<br/>• telegram_user_id<br/>• shop_id<br/>• first_name<br/>• orders_count"]
    
    %% Контент магазина
    Products["📦 products (5)<br/>Товары<br/>• name, price<br/>• shop_id<br/>• category_id<br/>• is_available"]
    
    Categories["📂 shop_categories (15)<br/>Категории<br/>• name<br/>• shop_id<br/>• parent_id<br/>• products_count"]
    
    Designs["🎨 designs (1)<br/>Дизайны<br/>• design_data JSON<br/>• page_settings<br/>• user_id, shop_id"]
    
    %% Пользовательские данные (ПУСТЫЕ!)
    Cart["🛒 user_cart (0)<br/>❌ ПУСТАЯ<br/>• telegram_user_id<br/>• shop_id<br/>• product_id<br/>• quantity"]
    
    Favorites["❤️ user_favorites (0)<br/>❌ ПУСТАЯ<br/>• telegram_user_id<br/>• shop_id<br/>• product_id"]
    
    Orders["📋 orders (0)<br/>❌ ПУСТАЯ<br/>• telegram_user_id<br/>• shop_id<br/>• order_data JSON<br/>• total_amount"]
    
    %% Связи владелец → магазин → контент
    Users -->|user_id| Shops
    Shops -->|shop_id| Products
    Shops -->|shop_id| Categories
    Users -->|user_id| Designs
    Shops -->|shop_id| Designs
    Categories -->|category_id| Products
    
    %% Связи магазин → клиенты
    Shops -->|shop_id| BotSubs
    
    %% Связи клиенты → действия (НЕ РАБОТАЮТ!)
    BotSubs -.->|telegram_user_id| Cart
    BotSubs -.->|telegram_user_id| Favorites
    BotSubs -.->|telegram_user_id| Orders
    Products -.->|product_id| Cart
    Products -.->|product_id| Favorites
    
    %% Стили
    classDef working fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef empty fill:#ffebee,stroke:#c62828,stroke-width:2px,stroke-dasharray: 5 5
    classDef system fill:#f3e5f5,stroke:#4a148c,stroke-width:1px
    
    class Users,Shops,BotSubs,Products,Categories,Designs working
    class Cart,Favorites,Orders empty
```

## 🔗 ДЕТАЛЬНЫЕ СВЯЗИ

### 1. Владельцы → Магазины → Контент
```
users.id (3) 
├── shops.user_id (4, 5)
│   ├── products.shop_id (товары магазина)
│   ├── shop_categories.shop_id (категории магазина)  
│   └── designs.shop_id (дизайн магазина)
└── designs.user_id (дизайны пользователя)
```

### 2. Магазины → Клиенты
```
shops.id (4)
└── bot_subscribers.shop_id
    ├── Max (422752975)
    ├── Яцык (1693059304)  
    ├── Алексей (1291882119)
    ├── Кирилл (845979661)
    └── Tatis (1120781803)
```

### 3. Клиенты → Данные (НЕ РАБОТАЕТ)
```
bot_subscribers.telegram_user_id (422752975)
├── user_cart.telegram_user_id (ПУСТО)
├── user_favorites.telegram_user_id (ПУСТО)
└── orders.telegram_user_id (ПУСТО)
```

## 🏪 РЕАЛЬНЫЕ ДАННЫЕ

### Магазин 4 "голпрорлпор" (Owner: User 3):
```
📦 Товары (4):
├── IQOS ILUMA ONE i (220₽)
├── IQOS ILUMA ONE i (320₽)  
├── ссфыс (320₽)
└── TEREA Oasis Pearl (320₽)

📂 Категории (14):
└── Вложенная структура с parent_id

👥 Подписчики (5):
├── Max (@max_5064)
├── Яцык (без username)
├── Алексей (@Heets_vam_k_nam)
├── Кирилл (@sporny_digital)
└── Tatis (без username)

🎨 Дизайн (1):
└── С блоками и page_settings ✅
```

### Магазин 5 "фывфвфыв" (Owner: User 3):
```
📦 Товары (1):
└── Тестовая футболка с вариациями (1500₽)

📂 Категории (1):
└── Одна категория

👥 Подписчики (2):  
├── Евгений (@evgen_niko_ru)
└── Max (@max_5064)
```

## 🔐 ИЗОЛЯЦИЯ БЕЗОПАСНОСТИ

### Уровень 1: Владельцы магазинов
```sql
-- User 3 видит только свои магазины
SELECT * FROM shops WHERE user_id = 3
-- Результат: shops 4, 5

-- User 34 не видит магазины User 3
SELECT * FROM shops WHERE user_id = 34  
-- Результат: пусто
```

### Уровень 2: Клиенты магазинов
```sql
-- Max видит только свою корзину в магазине 4
SELECT * FROM user_cart 
WHERE shop_id = 4 AND telegram_user_id = '422752975'

-- Max НЕ видит корзину Яцыка
SELECT * FROM user_cart
WHERE shop_id = 4 AND telegram_user_id = '1693059304'
```

## ❌ ПРОБЛЕМНЫЕ ЗОНЫ

### Пустые важные таблицы:
- `user_cart` (0) - Корзины не работают  
- `user_favorites` (0) - Избранное не работает
- `orders` (0) - Заказы не создаются
- `analytics` (0) - Статистика не ведется

### Причины:
1. **WebApp не вызывает API** - JavaScript есть, кнопки нет
2. **Процесс заказа не реализован** - нет checkout flow
3. **Аналитика не настроена** - события не отслеживаются

---

**📝 Обновлено:** Январь 2025  
**🎯 Статус:** Схема работает, функциональность частично не реализована