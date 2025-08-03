# 📚 **SSR-SERVICE - ПОЛНАЯ ДОКУМЕНТАЦИЯ**

## 🎯 **НАЗНАЧЕНИЕ**

SSR-Service (Server-Side Rendering Service) - это микросервис для серверного рендеринга HTML страниц Telegram WebApp магазинов. Он преобразует данные из конструктора в готовые HTML страницы с интерактивными элементами.

### **Основные функции:**
1. **Серверный рендеринг** - генерация HTML на сервере для быстрой загрузки
2. **React Hydration** - "оживление" статичного HTML в браузере
3. **Интеграция с Telegram WebApp API** - полная поддержка функций Telegram
4. **Работа с PostgreSQL** - загрузка дизайнов и данных магазинов
5. **Модульная архитектура блоков** - легкое добавление новых компонентов

---

## 🏗️ **АРХИТЕКТУРА**

```
ssr-service/
├── 📄 server.js           # Express сервер, роутинг, API endpoints
├── 📄 renderer.js         # Рендеринг блоков, генерация HTML, стили
├── 📄 database.js         # Работа с PostgreSQL
├── 📄 webpack.config.js   # Сборка клиентского кода
├── 📄 package.json        # Зависимости и скрипты
├── 📄 .babelrc           # Конфигурация Babel
├── 📄 Dockerfile         # Docker образ
│
├── 📁 blocks/            # React компоненты блоков
│   ├── contacts/         # Блоки контактов
│   ├── discounts/        # Блоки скидок
│   ├── sliders/          # Слайдеры
│   ├── categories/       # Категории
│   └── menus/           # Меню
│
├── 📁 client/            # Клиентский код
│   └── client-entry.js   # Точка входа для hydration
│
├── 📁 dist/              # Собранный клиентский код
│   └── bundle.js         # Webpack bundle
│
├── 📁 components/        # Общие компоненты
└── 📁 templates/         # HTML шаблоны
```

---

## 📄 **ОПИСАНИЕ ФАЙЛОВ**

### **1. server.js** (1260 строк)
**Назначение:** Основной HTTP сервер на Express.js

**Ключевые функции:**
- `POST /render` - рендеринг отдельного блока
- `POST /render-webapp` - рендеринг полной страницы WebApp
- `GET /webapp/:shop_id/*` - обслуживание страниц магазина
- `GET /test` - тестовая страница с демо-блоками
- `GET /health` - проверка работоспособности

**Маршруты WebApp:**
```javascript
/webapp/:shop_id                    # Главная страница
/webapp/:shop_id/categories         # Категории товаров  
/webapp/:shop_id/category/:id       # Товары категории
/webapp/:shop_id/product/:id        # Страница товара
/webapp/:shop_id/cart              # Корзина
/webapp/:shop_id/profile           # Профиль пользователя
/webapp/:shop_id/favorites         # Избранное
/webapp/:shop_id/search            # Поиск
/webapp/:shop_id/checkout          # Оформление заказа
/webapp/:shop_id/order/:id         # Страница заказа
```

**Процесс обработки запроса:**
1. Получает shop_id из URL
2. Загружает дизайн из БД через `getShopDesign()`
3. Загружает дополнительные данные (товары, категории и т.д.)
4. Вызывает `renderFullPage()` для генерации HTML
5. Отправляет готовый HTML клиенту

### **2. renderer.js** (3110 строк)
**Назначение:** Ядро рендеринга - преобразует данные в HTML

**Основные функции:**

#### `renderBlock(type, data)`
Рендерит отдельный блок по типу:
- `spring-sale` - блок весенней распродажи
- `basic-contacts` - контакты магазина
- `wave-menu` - волновое меню
- `floating-menu` - плавающее меню
- `product-grid` - сетка товаров
- `cart-list` - список товаров в корзине
- И многие другие...

#### `renderFullPage(blocks, options)`
Генерирует полную HTML страницу:
1. Создает HTML структуру с `<head>` и `<body>`
2. Добавляет все CSS стили
3. Рендерит блоки в правильном порядке
4. Выделяет меню и размещает его внизу
5. Добавляет JavaScript для интерактивности
6. Интегрирует Telegram WebApp API

**Ключевые компоненты:**

**CSS стили:**
- Адаптивная верстка для мобильных
- Анимации (волны, переходы)
- Стили для всех типов блоков
- Поддержка темной темы

**JavaScript функционал:**
- Обработчики кликов меню
- Навигация между страницами
- Работа с корзиной (добавление/удаление)
- Управление избранным
- Поиск товаров
- Оформление заказов
- Интеграция с Telegram API

### **3. database.js** (169 строк)
**Назначение:** Модуль работы с PostgreSQL

**Функции:**

#### `getShopDesign(shopId)`
Получает активный дизайн магазина:
```sql
SELECT d.*, s.is_bot_active 
FROM designs d
JOIN shops s ON d.shop_id = s.id
WHERE d.shop_id = $1 AND s.is_bot_active = true
```

#### `getShopInfo(shopId)`
Получает информацию о магазине:
```sql
SELECT id, name, description, bot_username, is_bot_active
FROM shops WHERE id = $1
```

#### `testConnection()`
Проверяет подключение к БД

#### `closePool()`
Закрывает пул соединений

**Настройки подключения:**
- URL: `postgresql://cloud_user:password@host:5432/default_db`
- Пул: до 20 соединений
- SSL: включен для внешних БД

### **4. webpack.config.js** (80 строк)
**Назначение:** Конфигурация сборки клиентского кода

**Ключевые настройки:**
- **Entry:** `./client/client-entry.js`
- **Output:** `./dist/bundle.js`
- **Babel:** транспиляция для старых браузеров
- **Алиасы:** `@blocks` → `./blocks`
- **Target browsers:** iOS 10+, Android 5+

### **5. client-entry.js** (158 строк)
**Назначение:** Точка входа для React Hydration в браузере

**Процесс hydration:**
1. Ждет загрузки DOM
2. Находит блоки с атрибутом `data-hydrate`
3. Извлекает данные из `window.__BLOCKS_DATA__`
4. Создает React компоненты на месте статичных блоков
5. Добавляет интерактивность и анимации

**Поддерживаемые блоки для hydration:**
- `spring-sale` - анимированные скидки
- Другие блоки добавляются по мере необходимости

---

## 📁 **СТРУКТУРА БЛОКОВ**

### **blocks/** - React компоненты

Каждый блок состоит из:
1. **Серверная версия** - для SSR рендеринга
2. **Клиентская версия** - для hydration (опционально)

**Пример структуры блока:**
```
blocks/menus/
├── WaveMenu.js          # Серверный компонент
├── WaveMenu.client.js   # Клиентский компонент с анимациями
└── styles.css          # Стили (если отдельно)
```

### **Типы блоков:**

#### **1. Меню (menus/)**
- `wave-menu` - волновое меню с анимацией
- `floating-menu` - плавающее меню
- `bottom-menu` - нижнее меню

#### **2. Контакты (contacts/)**
- `basic-contacts` - базовые контакты
- `ContactsBlock.js` - расширенный блок контактов

#### **3. Скидки (discounts/)**
- `spring-sale` - весенняя распродажа
- `SpringSale.js` - компонент с анимациями

#### **4. Слайдеры (sliders/)**
- Карусели товаров
- Баннеры

#### **5. Категории (categories/)**
- Сетка категорий
- Список категорий

---

## 🔄 **ПРОЦЕСС РАБОТЫ**

### **1. Запрос страницы:**
```
Пользователь → Telegram WebApp → Nginx → SSR Service
```

### **2. Обработка в SSR Service:**
```
1. server.js получает запрос
2. Извлекает shop_id из URL
3. Загружает дизайн из БД (database.js)
4. Определяет тип страницы (главная, категории, товар и т.д.)
5. Загружает необходимые данные
6. Вызывает renderer.js для генерации HTML
7. Отправляет готовый HTML
```

### **3. На стороне клиента:**
```
1. Браузер загружает HTML
2. Подключается bundle.js
3. client-entry.js запускает hydration
4. Статичные блоки становятся интерактивными
5. Подключается Telegram WebApp API
```

---

## 🛠️ **РАЗРАБОТКА**

### **Запуск в dev режиме:**
```bash
npm run dev          # Запуск сервера
npm run dev-client   # Запуск webpack в watch режиме
```

### **Production сборка:**
```bash
npm run build-client # Сборка bundle.js
npm start           # Запуск с предварительной сборкой
```

### **Добавление нового блока:**

1. **Создать серверный компонент:**
```javascript
// blocks/myblock/MyBlock.js
const React = require('react')

function MyBlock({ data }) {
  return React.createElement('div', {
    className: 'my-block'
  }, data.content)
}

module.exports = MyBlock
```

2. **Добавить в renderer.js:**
```javascript
case 'my-block':
  const MyBlock = require('./blocks/myblock/MyBlock')
  component = React.createElement(MyBlock, { data })
  break
```

3. **Создать клиентскую версию (опционально):**
```javascript
// blocks/myblock/MyBlock.client.js
import React from 'react'
import { motion } from 'framer-motion'

export function MyBlockClient({ data }) {
  return (
    <motion.div animate={{ opacity: 1 }}>
      {data.content}
    </motion.div>
  )
}
```

4. **Добавить hydration в client-entry.js**

---

## 🐳 **DOCKER**

### **Dockerfile:**
- Базовый образ: `node:18-alpine`
- Рабочая директория: `/app`
- Порт: 3001
- Команда: `npm start`

### **Переменные окружения:**
- `PORT` - порт сервера (default: 3001)
- `NODE_ENV` - окружение (development/production)
- `DATABASE_URL` - строка подключения к PostgreSQL

---

## 🔍 **ОТЛАДКА**

### **Логи:**
- `📡` - входящие запросы
- `🎭` - процесс рендеринга
- `✅` - успешное выполнение
- `❌` - ошибки
- `🔍` - поиск данных
- `📊` - статистика

### **Инструменты:**
- Chrome DevTools для отладки hydration
- Telegram WebApp DevTools
- PostgreSQL логи для запросов

---

## ⚡ **ОПТИМИЗАЦИЯ**

### **Производительность:**
1. **Кэширование** - можно добавить Redis для кэша дизайнов
2. **Минификация** - webpack уже минифицирует bundle.js
3. **Gzip** - включить сжатие в Express
4. **Lazy loading** - загружать блоки по требованию

### **SEO (если нужно):**
1. Добавить meta теги в `<head>`
2. Структурированные данные (JSON-LD)
3. Open Graph теги для соцсетей

---

## 🚨 **ИЗВЕСТНЫЕ ПРОБЛЕМЫ**

1. **Меню не кликабельное** - обработчики добавляются в DOMContentLoaded, но меню может рендериться позже
2. **Hydration mismatch** - если серверный и клиентский HTML не совпадают
3. **Большой bundle.js** - нужно разделить на чанки

---

## 📝 **TODO**

- [ ] Добавить больше блоков для hydration
- [ ] Реализовать кэширование дизайнов
- [ ] Добавить WebSocket для real-time обновлений
- [ ] Улучшить обработку ошибок
- [ ] Добавить метрики производительности
- [ ] Реализовать A/B тестирование

---

**Версия:** 2.0.0  
**Последнее обновление:** 29.01.2025