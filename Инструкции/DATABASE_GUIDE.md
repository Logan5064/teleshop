# 🗄️ РУКОВОДСТВО ПО БАЗЕ ДАННЫХ TELESHOP

> **Полное руководство по структуре БД, таблицам, связям и безопасности**

## 📋 СОДЕРЖАНИЕ

1. [Общая архитектура](#-общая-архитектура)
2. [Основные сущности](#-основные-сущности)
3. [Таблицы по категориям](#-таблицы-по-категориям)
4. [Схема связей](#-схема-связей)
5. [Безопасность и изоляция](#-безопасность-и-изоляция)
6. [API endpoints](#-api-endpoints)
7. [Практические примеры](#-практические-примеры)
8. [Диагностика проблем](#-диагностика-проблем)

---

## 🏗️ ОБЩАЯ АРХИТЕКТУРА

### 3-уровневая модель:

```
👤 ПЛАТФОРМА (Владельцы)
├── users - пользователи платформы
└── shops - их магазины/боты

📦 КОНТЕНТ (Что продают)
├── products - товары
├── shop_categories - категории
└── designs - дизайн WebApp

🤖 КЛИЕНТЫ (Покупатели)
├── bot_subscribers - подписчики ботов
├── user_cart - корзины
├── user_favorites - избранное
└── orders - заказы
```

---

## 👥 ОСНОВНЫЕ СУЩНОСТИ

### 1. **users** (Владельцы магазинов)
```sql
-- Пользователи платформы TeleShop
id                  SERIAL PRIMARY KEY
telegram_id         VARCHAR - ID в Telegram
first_name          VARCHAR - Имя
last_name           VARCHAR - Фамилия  
username            VARCHAR - @username
is_active           BOOLEAN - Активен ли
subscription_plan   VARCHAR - Тариф (free, premium)
created_at          TIMESTAMP
updated_at          TIMESTAMP
```

**За что отвечает:**
- Регистрация через Telegram
- Создание и управление магазинами
- Авторизация в конструкторе

**Связи:**
- `users.id → shops.user_id` (один ко многим)
- `users.id → designs.user_id` (один ко многим)

---

### 2. **shops** (Магазины)
```sql
-- Магазины пользователей (боты)
id              SERIAL PRIMARY KEY
user_id         INTEGER → users.id
name            VARCHAR - Название магазина
description     TEXT - Описание
bot_token       VARCHAR - Токен Telegram бота
bot_username    VARCHAR - @username бота
is_bot_active   BOOLEAN - Активен ли бот
currency        VARCHAR - Валюта (RUB, USD)
language        VARCHAR - Язык (ru, en)
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

**За что отвечает:**
- Хранение данных о магазине
- Связь с Telegram ботом
- Группировка товаров и клиентов

**Связи:**
- `shops.user_id → users.id` (многие к одному)
- `shops.id → products.shop_id` (один ко многим)
- `shops.id → shop_categories.shop_id` (один ко многим)
- `shops.id → bot_subscribers.shop_id` (один ко многим)

---

### 3. **bot_subscribers** (Клиенты магазина)
```sql
-- Подписчики конкретного бота/магазина
id                   SERIAL PRIMARY KEY
shop_id              INTEGER → shops.id
telegram_user_id     VARCHAR - ID клиента в Telegram
username             VARCHAR - @username клиента
first_name           VARCHAR - Имя
last_name            VARCHAR - Фамилия
language_code        VARCHAR - Язык клиента
is_active            BOOLEAN - Активен ли
is_blocked           BOOLEAN - Заблокирован ли
interaction_count    INTEGER - Количество взаимодействий
orders_count         INTEGER - Количество заказов
total_spent          DECIMAL - Общая сумма покупок
first_seen           TIMESTAMP - Первый визит
last_interaction     TIMESTAMP - Последнее взаимодействие
updated_at           TIMESTAMP
```

**За что отвечает:**
- Регистрация клиентов в боте
- Статистика по клиентам
- Связь с корзиной/избранным/заказами

**Связи:**
- `bot_subscribers.shop_id → shops.id` (многие к одному)
- `bot_subscribers.telegram_user_id → user_cart.telegram_user_id`
- `bot_subscribers.telegram_user_id → user_favorites.telegram_user_id`
- `bot_subscribers.telegram_user_id → orders.telegram_user_id`

---

## 📦 ТАБЛИЦЫ ПО КАТЕГОРИЯМ

### 🛍️ **ТОВАРЫ И КОНТЕНТ**

#### **products** (Товары)
```sql
-- Товары магазина
id              SERIAL PRIMARY KEY
shop_id         INTEGER → shops.id
category_id     INTEGER → shop_categories.id
name            VARCHAR - Название товара
description     TEXT - Описание
price           DECIMAL - Цена
old_price       DECIMAL - Старая цена (для скидок)
currency        VARCHAR - Валюта
image_url       VARCHAR - Главное изображение
images          JSON - Массив изображений
is_available    BOOLEAN - Доступен ли
stock_quantity  INTEGER - Количество на складе
sku             VARCHAR - Артикул
brand           VARCHAR - Бренд
product_type    VARCHAR - Тип (physical, digital, service)
views_count     INTEGER - Просмотры
orders_count    INTEGER - Заказы
created_at      TIMESTAMP
updated_at      TIMESTAMP
-- + множество специфичных полей для разных типов товаров
```

**Особенности:**
- Очень широкая таблица (69 колонок) для разных типов товаров
- Поддержка физических, цифровых товаров и услуг
- JSON поля для гибкости (images, variations, attributes)

#### **shop_categories** (Категории)
```sql
-- Категории товаров
id              SERIAL PRIMARY KEY  
shop_id         INTEGER → shops.id
parent_id       INTEGER → shop_categories.id (для вложенности)
name            VARCHAR - Название категории
description     TEXT - Описание
emoji           VARCHAR - Эмодзи для категории
image_url       VARCHAR - Изображение категории
position        INTEGER - Порядок сортировки
level           INTEGER - Уровень вложенности
children_count  INTEGER - Количество подкатегорий
products_count  INTEGER - Количество товаров
is_active       BOOLEAN - Активна ли
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

**Особенности:**
- Поддержка неограниченной вложенности через `parent_id`
- Автоматический подсчет товаров и подкатегорий

---

### 🎨 **ДИЗАЙН И НАСТРОЙКИ**

#### **designs** (Дизайны WebApp)
```sql
-- Дизайны конструктора
id              SERIAL PRIMARY KEY
user_id         INTEGER → users.id
shop_id         INTEGER → shops.id  
name            VARCHAR - Название дизайна
description     TEXT - Описание
design_data     JSON - Блоки и настройки
preview_image   VARCHAR - Превью дизайна
is_template     BOOLEAN - Шаблон ли
is_public       BOOLEAN - Публичный ли
category        VARCHAR - Категория дизайна
tags            JSON - Теги
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

**Структура design_data JSON:**
```json
{
  "theme_name": "custom",
  "primary_color": "#ff6b35", 
  "secondary_color": "#2d2d2d",
  "font_family": "system-ui",
  "blocks_data": [
    {
      "id": "unique_id",
      "type": "spring-sale",
      "data": { /* настройки блока */ },
      "order": 0
    }
  ],
  "page_settings": {
    "cart": {
      "style": "sidebar",
      "showQuantity": true,
      "currency": "₽"
    },
    "profile": {
      "showAvatar": false,
      "showOrderHistory": true
    },
    "checkout": {
      "requirePhone": true,
      "paymentMethod": "card"
    },
    "categories": {
      "layoutStyle": "grid",
      "showImages": true
    },
    "product": {
      "showGallery": true,
      "buttonText": "В корзину"
    }
  }
}
```

---

### 🛒 **ПОЛЬЗОВАТЕЛЬСКИЕ ДАННЫЕ**

#### **user_cart** (Корзины)
```sql
-- Корзины клиентов
id                 SERIAL PRIMARY KEY
telegram_user_id   VARCHAR - ID клиента
shop_id            INTEGER → shops.id
product_id         INTEGER → products.id
quantity           INTEGER - Количество
added_at           TIMESTAMP - Когда добавлено
updated_at         TIMESTAMP - Когда обновлено
```

**Ключевые особенности:**
- Уникальность по (telegram_user_id, shop_id, product_id)
- Автоматическое обновление количества при повторном добавлении

#### **user_favorites** (Избранное)
```sql
-- Избранные товары клиентов
id                 SERIAL PRIMARY KEY
telegram_user_id   VARCHAR - ID клиента  
shop_id            INTEGER → shops.id
product_id         INTEGER → products.id
added_at           TIMESTAMP - Когда добавлено
```

#### **orders** (Заказы)
```sql
-- Заказы клиентов
id                 SERIAL PRIMARY KEY
shop_id            INTEGER → shops.id
telegram_user_id   VARCHAR - ID клиента
order_data         JSON - Данные заказа
total_amount       DECIMAL - Общая сумма
status             VARCHAR - Статус заказа
payment_method     VARCHAR - Способ оплаты
delivery_method    VARCHAR - Способ доставки
customer_info      JSON - Данные клиента
created_at         TIMESTAMP
updated_at         TIMESTAMP
```

---

### ⚙️ **СИСТЕМНЫЕ ТАБЛИЦЫ**

#### **Авторизация и сессии:**
- `admins` - Администраторы системы
- `admin_sessions` - Сессии админов
- `user_sessions` - Сессии пользователей  
- `auth_codes` - Коды авторизации из Telegram

#### **Логирование:**
- `activity_logs` - Логи активности
- `error_logs` - Логи ошибок
- `webhook_logs` - Логи вебхуков

#### **Прочее:**
- `analytics` - Аналитические данные
- `notifications` - Уведомления
- `webhooks` - Настройки вебхуков
- `subscription_plans` - Тарифные планы

---

## 🔗 СХЕМА СВЯЗЕЙ

### Основные связи:

```mermaid
graph TB
    Users["👥 users<br/>Владельцы платформы"]
    Shops["🏪 shops<br/>Магазины"]
    Products["📦 products<br/>Товары"] 
    Categories["📂 shop_categories<br/>Категории"]
    Designs["🎨 designs<br/>Дизайны"]
    BotSubs["🤖 bot_subscribers<br/>Клиенты"]
    Cart["🛒 user_cart<br/>Корзины"]
    Favorites["❤️ user_favorites<br/>Избранное"]
    Orders["📋 orders<br/>Заказы"]
    
    Users -->|user_id| Shops
    Users -->|user_id| Designs
    Shops -->|shop_id| Products
    Shops -->|shop_id| Categories  
    Shops -->|shop_id| Designs
    Shops -->|shop_id| BotSubs
    Categories -->|category_id| Products
    BotSubs -->|telegram_user_id| Cart
    BotSubs -->|telegram_user_id| Favorites
    BotSubs -->|telegram_user_id| Orders
    Products -->|product_id| Cart
    Products -->|product_id| Favorites
```

### Правила связей:

1. **Один пользователь → много магазинов**
2. **Один магазин → много товаров/категорий/клиентов**
3. **Один клиент → много записей в корзине/избранном/заказах**
4. **Изоляция по shop_id** - данные не пересекаются между магазинами

---

## 🔒 БЕЗОПАСНОСТЬ И ИЗОЛЯЦИЯ

### Принципы изоляции:

#### 1. **Владельцы магазинов (API `/secure/*`)**
```sql
-- Проверка принадлежности магазина
SELECT * FROM shops 
WHERE id = :shop_id AND user_id = :current_user_id
```

#### 2. **Клиенты магазина (API `/public/*`)**  
```sql
-- Изоляция по магазину И пользователю
SELECT * FROM user_cart
WHERE shop_id = :shop_id AND telegram_user_id = :telegram_user_id
```

### Механизмы защиты:

- **Авторизация:** Session-based для владельцев, telegram_user_id для клиентов
- **Валидация:** Проверка существования связанных сущностей
- **Изоляция:** Двойная фильтрация по shop_id + user_id/telegram_user_id

---

## 🔌 API ENDPOINTS

### Для владельцев магазинов (`/secure/*`):
```
🔐 Требует авторизации (session_token)

GET    /secure/bots                    # Список магазинов
GET    /secure/products?shop_id=4      # Товары магазина
POST   /secure/products                # Создать товар
GET    /secure/categories?shop_id=4    # Категории магазина
GET    /secure/orders?shop_id=4        # Заказы магазина
POST   /secure/constructor/designs     # Сохранить дизайн
```

### Для клиентов WebApp (`/public/*`):
```
🌐 Публичные (без авторизации)

GET    /api/public/products/4                    # Товары магазина
GET    /api/public/categories/4                  # Категории магазина
GET    /api/public/cart/4/422752975              # Корзина клиента
POST   /api/public/cart/4/add                    # Добавить в корзину
GET    /api/public/favorites/4/422752975         # Избранное клиента
POST   /api/public/favorites/4/toggle            # Добавить/убрать избранное
GET    /api/public/orders/4/user/422752975       # Заказы клиента
```

---

## 💡 ПРАКТИЧЕСКИЕ ПРИМЕРЫ

### Пример 1: Получить все товары пользователя
```sql
-- Все товары всех магазинов пользователя 3
SELECT p.*, s.name as shop_name
FROM products p
JOIN shops s ON p.shop_id = s.id  
WHERE s.user_id = 3
ORDER BY s.id, p.name;
```

### Пример 2: Статистика по магазину
```sql
-- Полная статистика магазина 4
SELECT 
    s.name as shop_name,
    COUNT(DISTINCT p.id) as products_count,
    COUNT(DISTINCT c.id) as categories_count,
    COUNT(DISTINCT bs.id) as subscribers_count,
    COUNT(DISTINCT uc.id) as cart_items_count,
    COUNT(DISTINCT uf.id) as favorite_items_count,
    COUNT(DISTINCT o.id) as orders_count
FROM shops s
LEFT JOIN products p ON s.id = p.shop_id
LEFT JOIN shop_categories c ON s.id = c.shop_id
LEFT JOIN bot_subscribers bs ON s.id = bs.shop_id
LEFT JOIN user_cart uc ON s.id = uc.shop_id
LEFT JOIN user_favorites uf ON s.id = uf.shop_id
LEFT JOIN orders o ON s.id = o.shop_id
WHERE s.id = 4
GROUP BY s.id, s.name;
```

### Пример 3: Корзина клиента с деталями товаров
```sql
-- Корзина клиента 422752975 в магазине 4
SELECT 
    uc.quantity,
    p.name,
    p.price,
    (p.price * uc.quantity) as total_price,
    p.images
FROM user_cart uc
JOIN products p ON uc.product_id = p.id
WHERE uc.shop_id = 4 AND uc.telegram_user_id = '422752975'
ORDER BY uc.added_at DESC;
```

---

## 🔍 ДИАГНОСТИКА ПРОБЛЕМ

### Быстрая проверка состояния БД:

```sql
-- Сводка по всем таблицам
SELECT 
    'users' as table_name, COUNT(*) as count FROM users
UNION ALL SELECT 'shops', COUNT(*) FROM shops
UNION ALL SELECT 'products', COUNT(*) FROM products  
UNION ALL SELECT 'shop_categories', COUNT(*) FROM shop_categories
UNION ALL SELECT 'bot_subscribers', COUNT(*) FROM bot_subscribers
UNION ALL SELECT 'user_cart', COUNT(*) FROM user_cart
UNION ALL SELECT 'user_favorites', COUNT(*) FROM user_favorites
UNION ALL SELECT 'orders', COUNT(*) FROM orders
UNION ALL SELECT 'designs', COUNT(*) FROM designs
ORDER BY table_name;
```

### Проверка связности данных:

```sql
-- Товары без категорий
SELECT COUNT(*) as orphaned_products
FROM products p
LEFT JOIN shop_categories c ON p.category_id = c.id
WHERE p.category_id IS NOT NULL AND c.id IS NULL;

-- Корзины с несуществующими товарами
SELECT COUNT(*) as invalid_cart_items  
FROM user_cart uc
LEFT JOIN products p ON uc.product_id = p.id
WHERE p.id IS NULL;
```

### Поиск проблем безопасности:

```sql  
-- Перекрестные ссылки между магазинами
SELECT 
    p.id as product_id,
    p.shop_id as product_shop,
    c.shop_id as category_shop
FROM products p
JOIN shop_categories c ON p.category_id = c.id
WHERE p.shop_id != c.shop_id;
```

---

## 📊 ТЕКУЩЕЕ СОСТОЯНИЕ (на момент создания)

### Заполненные таблицы:
- ✅ `users` (5) - Пользователи платформы
- ✅ `shops` (2) - Магазины  
- ✅ `products` (5) - Товары
- ✅ `shop_categories` (15) - Категории
- ✅ `bot_subscribers` (7) - Клиенты ботов
- ✅ `designs` (1) - Дизайн с настройками

### Пустые таблицы:
- ❌ `user_cart` (0) - Корзины не работают
- ❌ `user_favorites` (0) - Избранное не работает  
- ❌ `orders` (0) - Заказы не работают
- ❌ `analytics` (0) - Аналитика не ведется

### Проблемы:
1. **WebApp не использует API корзины/избранного** - JavaScript есть, но кнопки отсутствуют
2. **Процесс оформления заказа не реализован**
3. **Аналитика не собирается**

---

## 🛠️ ИНСТРУМЕНТЫ ДЛЯ РАБОТЫ

### Подключение к БД:
```bash
# Параметры подключения
HOST: ladixoofilad.beget.app
PORT: 5432
DATABASE: default_db
USER: cloud_user
PASSWORD: u61e&ke&!Ty1
```

### Полезные скрипты:
- `audit_database.py` - Полный аудит БД
- `database_schema_analysis.py` - Анализ схемы и связей
- `check_data_isolation.py` - Проверка безопасности

---

## 📚 ДОПОЛНИТЕЛЬНЫЕ РЕСУРСЫ

- **Модели SQLAlchemy:** `05-server-launchers/config/shared/models/`
- **API Routes:** `05-server-launchers/main/routes/`
- **Схемы Pydantic:** `05-server-launchers/config/shared/schemas/`
- **Миграции:** Создаются вручную по мере необходимости

---

**📝 Последнее обновление:** Январь 2025  
**🔄 Версия:** 1.0  
**👤 Автор:** Claude (AI Assistant)