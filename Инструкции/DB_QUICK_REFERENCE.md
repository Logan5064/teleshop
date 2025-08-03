# 🚀 БД TELESHOP - БЫСТРАЯ СПРАВКА

> **Краткая шпаргалка для работы с базой данных**

## 🔗 ПОДКЛЮЧЕНИЕ
```
Host: ladixoofilad.beget.app:5432
DB: default_db
User: cloud_user  
Pass: u61e&ke&!Ty1
```

## 📊 ОСНОВНЫЕ ТАБЛИЦЫ

| Таблица | Записей | Назначение |
|---------|---------|------------|
| `users` | 5 | 👤 Владельцы магазинов |
| `shops` | 2 | 🏪 Магазины/боты |
| `products` | 5 | 📦 Товары |
| `shop_categories` | 15 | 📂 Категории |
| `bot_subscribers` | 7 | 🤖 Клиенты ботов |
| `designs` | 1 | 🎨 Дизайн WebApp |
| `user_cart` | 0 ❌ | 🛒 Корзины (не работает) |
| `user_favorites` | 0 ❌ | ❤️ Избранное (не работает) |
| `orders` | 0 ❌ | 📋 Заказы (не работает) |

## 🔑 КЛЮЧЕВЫЕ СВЯЗИ

```
User 3 (Max)
├── Shop 4 "голпрорлпор" (@amerikosia_bot)
│   ├── 4 товара (IQOS, TEREA...)
│   ├── 14 категорий  
│   └── 5 подписчиков (Max, Яцык, Алексей...)
└── Shop 5 "фывфвфыв" (@MyCourierCalc_bot)
    ├── 1 товар (футболка)
    ├── 1 категория
    └── 2 подписчика (Евгений, Max)
```

## 🔐 БЕЗОПАСНОСТЬ

### Владельцы магазинов:
```sql
-- Видят только СВОИ данные
WHERE shop_id = X AND user_id = current_user.id
```

### Клиенты WebApp:
```sql  
-- Видят только СВОИ данные в конкретном магазине
WHERE shop_id = X AND telegram_user_id = 'Y'
```

## 🔌 API ENDPOINTS

### Для конструктора (`/secure/*`):
- `GET /secure/products?shop_id=4` - товары магазина
- `POST /secure/products` - создать товар
- `GET /secure/bots` - список магазинов

### Для WebApp (`/public/*`):
- `GET /api/public/cart/4/422752975` - корзина
- `POST /api/public/cart/4/add` - добавить в корзину
- `GET /api/public/favorites/4/422752975` - избранное

## 🛠️ БЫСТРЫЕ ЗАПРОСЫ

### Статистика магазина:
```sql
SELECT 
    s.name,
    COUNT(DISTINCT p.id) as products,
    COUNT(DISTINCT bs.id) as subscribers
FROM shops s
LEFT JOIN products p ON s.id = p.shop_id
LEFT JOIN bot_subscribers bs ON s.id = bs.shop_id  
WHERE s.id = 4
GROUP BY s.id, s.name;
```

### Все товары пользователя:
```sql
SELECT p.name, s.name as shop
FROM products p
JOIN shops s ON p.shop_id = s.id
WHERE s.user_id = 3;
```

### Проверка изоляции:
```sql
-- Не должно быть результатов
SELECT * FROM products p
JOIN shop_categories c ON p.category_id = c.id  
WHERE p.shop_id != c.shop_id;
```

## ❌ ТЕКУЩИЕ ПРОБЛЕМЫ

1. **Корзины пустые** - WebApp не вызывает API
2. **Избранное пустое** - Кнопки не подключены  
3. **Заказы не создаются** - Процесс не реализован
4. **Аналитика не ведется** - Данные не собираются

## 🎯 ПРИОРИТЕТЫ

1. Добавить кнопки "В корзину" в WebApp
2. Подключить JavaScript обработчики
3. Реализовать процесс оформления заказа
4. Настроить сбор аналитики

---
**📅 Обновлено:** Январь 2025