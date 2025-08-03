# 🏗️ АРХИТЕКТУРА КОНСТРУКТОРА TELESHOP

> **Полный анализ логики работы конструктора и его связей с бэкендом и SSR**

## 📋 СОДЕРЖАНИЕ

1. [Общая архитектура](#-общая-архитектура)
2. [Поток данных](#-поток-данных)
3. [Компоненты конструктора](#-компоненты-конструктора)
4. [API интеграция](#-api-интеграция)
5. [Связь с SSR сервисом](#-связь-с-ssr-сервисом)
6. [Жизненный цикл дизайна](#-жизненный-цикл-дизайна)
7. [Диагностика проблем](#-диагностика-проблем)

---

## 🏗️ ОБЩАЯ АРХИТЕКТУРА

### 3-слойная архитектура:

```mermaid
graph TB
    %% Frontend Layer
    Constructor["🎨 Constructor (Next.js)<br/>React Components + Hooks"]
    
    %% API Layer  
    NextAPI["🔌 Next.js API Routes<br/>Proxy + Auth"]
    Backend["⚙️ Backend (FastAPI)<br/>Business Logic + DB"]
    
    %% Rendering Layer
    SSR["🖥️ SSR Service (Node.js)<br/>Server-Side Rendering"]
    WebApp["📱 Telegram WebApp<br/>End User Interface"]
    
    %% Database
    DB[(🗄️ PostgreSQL<br/>designs table)]
    
    %% Data Flow
    Constructor -->|API Calls| NextAPI
    NextAPI -->|Proxy + Auth| Backend
    Backend -->|SQL| DB
    
    %% Rendering Flow
    DB -->|Direct Connection| SSR
    SSR -->|HTML + CSS + JS| WebApp
    
    classDef frontend fill:#e3f2fd,stroke:#1976d2
    classDef api fill:#f3e5f5,stroke:#7b1fa2
    classDef backend fill:#e8f5e8,stroke:#388e3c
    classDef db fill:#fff3e0,stroke:#f57c00
    
    class Constructor frontend
    class NextAPI,Backend api
    class SSR,WebApp backend
    class DB db
```

---

## 🔄 ПОТОК ДАННЫХ

### 1. **Сохранение дизайна (Constructor → DB)**

```
👨‍💻 Пользователь в конструкторе
├── 🎨 Добавляет блоки, настраивает page_settings
├── 💾 Нажимает "Сохранить"
└── 📤 Отправка данных:

🎨 ConstructorApp
├── useDesignManager.handleDesignSave()
├── constructorApi.updateDesign()
└── POST /api/secure/constructor/designs/{id}

🔌 Next.js API Route
├── Проверяет session_token (cookie)
├── Проксирует к Backend
└── PUT {backend}/secure/constructor/designs/{id}

⚙️ Backend (FastAPI)
├── get_current_user_by_session() - авторизация
├── Проверяет shop ownership
├── Сохраняет в designs.design_data (JSON)
└── Возвращает обновленный дизайн

🗄️ PostgreSQL
└── UPDATE designs SET design_data = {...} WHERE id = X
```

### 2. **Отображение WebApp (DB → WebApp)**

```
📱 Пользователь открывает WebApp
└── GET https://agorum.ru/webapp/{shop_id}

🖥️ SSR Service
├── ssr-service/routes/webapp.js
├── database.getShopDesign(shop_id)
└── Прямое подключение к PostgreSQL

🗄️ PostgreSQL  
├── SELECT design_data FROM designs WHERE shop_id = X
└── Возвращает JSON с blocks_data + page_settings

🖥️ SSR Service
├── Парсит blocks_data
├── Рендерит каждый блок в HTML
├── Применяет page_settings
└── Возвращает готовый HTML + CSS + JS

📱 Telegram WebApp
└── Отображает готовую страницу
```

---

## 🎨 КОМПОНЕНТЫ КОНСТРУКТОРА

### **Модульная структура страниц (после рефакторинга 2025):**

```typescript
// 📁 01-user-dashboard/src/components/constructor/pages/
├── 🛒 cart/
│   ├── CartPreview.tsx - Превью корзины
│   └── index.ts - Экспорт компонента
├── 📦 product/
│   ├── ProductPagePreview.tsx - Превью товара
│   ├── components/ - Специализированные компоненты
│   │   ├── ImageGallery.tsx
│   │   ├── ProductInfo.tsx  
│   │   ├── Characteristics.tsx
│   │   └── PurchaseButton.tsx
│   ├── designs/ - Стили дизайна (5 вариантов)
│   ├── hooks/ - Специализированные хуки
│   │   ├── useDesignStyles.ts
│   │   ├── useProductImages.ts
│   │   └── index.ts
│   ├── types.ts - TypeScript типы
│   └── index.ts - Общий экспорт
├── 👤 profile/
│   ├── ProfilePreview.tsx - Превью профиля  
│   └── index.ts
├── 💳 checkout/
│   ├── CheckoutPreview.tsx - Превью оформления
│   └── index.ts
├── 📂 categories/
│   ├── CategoriesPreview.tsx - Превью категорий
│   └── index.ts
├── 🔍 search/ - Заготовка для поиска
├── ❤️ favorites/ - Заготовка для избранного
└── index.ts - Единый экспорт всех страниц
```

**Преимущества новой структуры:**
- ✅ Модульность - каждая страница изолирована
- ✅ Масштабируемость - легко добавлять новые страницы
- ✅ Чистые импорты через единый index.ts
- ✅ Специализированные компоненты и хуки
- ✅ Типизация на уровне страниц

### **Основные хуки и их функции:**

#### **1. useDesignManager** (Управление дизайнами)
```typescript
// 📁 01-user-dashboard/src/hooks/constructor/useDesignManager.ts

Функции:
├── loadShopDesigns() - Загрузка дизайнов магазина
├── handleCreateDesign() - Создание нового дизайна  
├── handleEditDesign() - Редактирование дизайна
├── handleDesignSave() - Сохранение текущего дизайна
├── handleDeleteDesign() - Удаление дизайна
└── handleDuplicateDesign() - Дублирование дизайна

API вызовы:
├── constructorApi.getShopDesigns(shopId)
├── constructorApi.createDesign(designData)
├── constructorApi.updateDesign(id, designData)
└── constructorApi.deleteDesign(id)
```

#### **2. usePageSettings** (Настройки страниц)
```typescript
// 📁 01-user-dashboard/src/hooks/constructor/usePageSettings.ts

Управляет настройками:
├── cart: { style, showQuantity, currency }
├── profile: { showAvatar, showOrderHistory }
├── checkout: { requirePhone, paymentMethod }
├── categories: { layoutStyle, showImages }
└── product: { showGallery, buttonText }

Сохраняется в design_data.page_settings
```

#### **3. useBlocksManager** (Управление блоками)
```typescript
// Управление блоками на странице
├── addBlock() - Добавление блока
├── removeBlock() - Удаление блока
├── moveBlock() - Перемещение блока
└── updateBlock() - Обновление блока

Сохраняется в design_data.blocks_data[]
```

#### **4. Специализированные хуки страниц**
```typescript
// 📁 01-user-dashboard/src/components/constructor/pages/product/hooks/

// useDesignStyles.ts - Стили дизайна продукта
export const useDesignStyles = (designStyle: DesignStyleType = 'classic'): DesignStyles => {
  return getDesignStyles(designStyle)
}

// useProductImages.ts - Управление галереей изображений
export const useProductImages = (product: Product | null) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [images, setImages] = useState<string[]>([])
  // ... логика управления изображениями
}

// index.ts - Централизованный экспорт (исправлено после рефакторинга)
export { useDesignStyles } from './useDesignStyles'
export { useProductImages } from './useProductImages'
```

### **Главный компонент:**

#### **ConstructorApp.tsx**
```typescript
// 📁 01-user-dashboard/src/components/ConstructorApp.tsx

Объединяет все хуки:
├── const pageSettings = usePageSettings()
├── const designManager = useDesignManager(selectedBot, pageSettings.pageSettings)
├── const blocksManager = useBlocksManager()
└── const inlineSettings = useInlineSettings(selectedBot)

Панели интерфейса:
├── TopPanel - Управление дизайнами
├── BlockSelector - Библиотека блоков
├── PreviewPanel - Превью результата (обновлен после рефакторинга)
├── ActionPanel - Переключение настроек
└── NewSettingsPanel - Настройки страниц
```

#### **PreviewModes.tsx** (обновлен после рефакторинга)
```typescript
// 📁 01-user-dashboard/src/components/constructor/panels/PreviewPanel/components/PreviewModes.tsx

// ❌ ДО рефакторинга (громоздкие импорты):
import ProductPagePreview from '../../../product-page';
import CartPreview from '../../../CartPreview';
import ProfilePreview from '../../../ProfilePreview';
import CheckoutPreview from '../../../CheckoutPreview';
import CategoriesPreview from '../../../CategoriesPreview';

// ✅ ПОСЛЕ рефакторинга (чистый импорт):
import { 
  ProductPagePreview, 
  CartPreview, 
  ProfilePreview, 
  CheckoutPreview, 
  CategoriesPreview 
} from '../../../pages';

// Логика переключения между режимами превью:
├── isTelegramMode - Inline превью Telegram
├── isProductPageMode - Превью страницы товара
├── isCartMode - Превью корзины
├── isProfileMode - Превью профиля
├── isCheckoutMode - Превью оформления заказа
└── isCategoriesMode - Превью категорий
```

**Результаты рефакторинга:**
- ✅ Устранены ошибки импортов (TelegramHeader, hooks)
- ✅ Единый точка входа для всех страниц через `/pages/index.ts`
- ✅ Модульная структура готова к расширению
- ✅ TypeScript типы корректно экспортируются
- ✅ Hot reload работает без warnings

---

## 🔌 API ИНТЕГРАЦИЯ

### **Слои API:**

#### **1. Frontend Service** 
```typescript
// 📁 01-user-dashboard/src/services/constructor.ts

constructorApi:
├── getShopDesigns(shopId) → GET /api/test/designs/shop/{shopId}
├── createDesign(data) → POST /api/secure/constructor/designs  
├── updateDesign(id, data) → PUT /api/secure/constructor/designs/{id}
└── deleteDesign(id) → DELETE /api/secure/constructor/designs/{id}

Особенности:
├── baseURL: '' (относительные URL)
├── withCredentials: true (cookies)
└── Автоматическое логирование запросов
```

#### **2. Next.js API Routes (Proxy)**
```typescript
// 📁 01-user-dashboard/src/app/api/constructor/designs/

Маршруты:
├── GET /api/constructor/designs → Backend: /secure/constructor/designs
├── POST /api/constructor/designs → Backend: /secure/constructor/designs
├── PUT /api/constructor/designs/[id] → Backend: /secure/constructor/designs/{id}
└── DELETE /api/constructor/designs/[id] → Backend: /secure/constructor/designs/{id}

Функции прокси:
├── Извлекает session_token из cookies
├── Добавляет Authorization: Bearer {token}
├── Проксирует к Backend
└── Обрабатывает ошибки авторизации
```

#### **3. Backend API Routes**
```python
# 📁 05-server-launchers/main/routes/design_routes.py

Защищенные endpoints (/secure/*):
├── @router.post("/secure/constructor/designs") - Создание
├── @router.put("/secure/constructor/designs/{id}") - Обновление  
├── @router.get("/secure/constructor/designs") - Список пользователя
└── @router.get("/secure/constructor/designs/shop/{id}") - Список магазина

Публичные endpoints (/public/*):
└── @router.get("/public/constructor/design/{shop_id}") - Для SSR

Безопасность:
├── Depends(get_current_user_by_session) - авторизация
├── Проверка shop ownership: shop.user_id == current_user.id
└── SQL инъекции защищены через SQLAlchemy
```

---

## 🖥️ СВЯЗЬ С SSR СЕРВИСОМ

### **Прямое подключение к БД:**

```javascript
// 📁 ssr-service/database.js

Функции:
├── getShopDesign(shopId) - Получение дизайна
├── getShopInfo(shopId) - Информация о магазине
└── testConnection() - Проверка подключения

SQL запрос:
SELECT d.design_data, s.is_bot_active
FROM designs d
JOIN shops s ON d.shop_id = s.id  
WHERE d.shop_id = $1 AND s.is_bot_active = true
ORDER BY d.created_at DESC LIMIT 1

Парсинг:
├── JSON.parse(design_data) если строка
├── Извлечение blocks_data[]
├── Извлечение page_settings
└── Применение к рендерингу
```

### **Рендеринг блоков:**

```javascript
// 📁 ssr-service/renderers/pageRenderer.js

async function renderFullPage(shopId, pageType, options = {}) {
  // 1. Получаем дизайн из БД
  const design = await getShopDesign(shopId)
  
  // 2. Рендерим каждый блок
  const contentHtml = []
  for (const block of design.blocks_data) {
    const html = await renderBlock(block.type, block.data)
    contentHtml.push(html)
  }
  
  // 3. Применяем page_settings
  const pageSettings = design.page_settings || {}
  
  // 4. Генерируем финальный HTML
  return generateHTMLPage({
    title: options.title,
    content: contentHtml.join(''),
    styles: allStyles,
    scripts: allScripts
  })
}
```

---

## ♻️ ЖИЗНЕННЫЙ ЦИКЛ ДИЗАЙНА

### **1. Создание дизайна:**

```
👨‍💻 Пользователь:
├── Выбирает магазин (selectedBot)
├── Добавляет блоки в конструкторе
├── Настраивает page_settings
└── Нажимает "Создать дизайн"

🎨 Frontend:
├── useDesignManager.handleCreateDesign()
├── Формирует designData с blocks_data + page_settings
└── constructorApi.createDesign(designData)

⚙️ Backend:
├── Проверяет авторизацию + ownership
├── Создает запись в designs table
└── design_data = JSON(blocks_data + page_settings)

🗄️ Database:
INSERT INTO designs (shop_id, user_id, design_data) 
VALUES (4, 3, '{"blocks_data": [...], "page_settings": {...}}')
```

### **2. Отображение в WebApp:**

```
📱 Пользователь:
└── Открывает https://agorum.ru/webapp/4

🖥️ SSR Service:
├── Получает design_data из БД
├── Парсит blocks_data[] 
├── Рендерит каждый блок в HTML
├── Применяет page_settings к системным страницам
└── Возвращает готовый HTML

📱 WebApp:
├── Отображает главную страницу с блоками
├── Применяет настройки корзины/профиля
└── Использует JavaScript для интерактивности
```

### **3. Обновление дизайна:**

```
👨‍💻 Пользователь:
├── Изменяет блоки или настройки
└── Нажимает "Сохранить"

🎨 Frontend:
├── useDesignManager.handleDesignSave()
├── Собирает актуальные blocks + pageSettings
└── constructorApi.updateDesign(id, newData)

⚙️ Backend:
├── Проверяет права доступа
└── UPDATE designs SET design_data = newData WHERE id = X

📱 WebApp:
└── Автоматически отображает изменения при следующем посещении
```

---

## 🔍 ДИАГНОСТИКА ПРОБЛЕМ

### **Типичные проблемы и решения:**

#### **1. Дизайн не сохраняется**
```bash
# Проверяем логи Frontend
Browser Console → Network → /api/secure/constructor/designs

# Проверяем авторизацию  
Application → Cookies → session_token

# Проверяем Backend логи
docker logs teleshop-backend | grep "constructor/designs"

# Проверяем БД
SELECT * FROM designs WHERE shop_id = 4 ORDER BY updated_at DESC;
```

#### **2. WebApp не отображает изменения**
```bash
# Проверяем SSR логи
docker logs teleshop-ssr-service | grep "shop_id"

# Проверяем подключение SSR к БД
docker exec -it teleshop-ssr-service node -e "
const db = require('./database'); 
db.testConnection().then(console.log)
"

# Проверяем данные в БД
SELECT design_data FROM designs WHERE shop_id = 4;
```

#### **3. Page Settings не применяются**
```bash
# Проверяем сохранение в конструкторе
Browser Console → pageSettings.pageSettings

# Проверяем в БД
SELECT design_data->'page_settings' FROM designs WHERE shop_id = 4;

# Проверяем рендеринг в SSR
ssr-service/routes/webapp.js → renderPageByType()
```

### **Полезные SQL запросы:**

```sql
-- Последний дизайн магазина
SELECT id, shop_id, design_data->'blocks_data' as blocks, 
       design_data->'page_settings' as settings,
       updated_at
FROM designs 
WHERE shop_id = 4 
ORDER BY updated_at DESC LIMIT 1;

-- Количество блоков в дизайне
SELECT id, jsonb_array_length(design_data->'blocks_data') as blocks_count
FROM designs WHERE shop_id = 4;

-- Проверка page_settings
SELECT id, design_data->'page_settings'->'cart' as cart_settings
FROM designs WHERE shop_id = 4;
```

---

## 📊 ТЕКУЩЕЕ СОСТОЯНИЕ

### **Что работает:**
- ✅ Конструктор сохраняет дизайны в БД
- ✅ Page settings корректно сохраняются
- ✅ SSR сервис читает данные из БД
- ✅ Блоки рендерятся в HTML
- ✅ Авторизация и безопасность
- ✅ **Модульная структура страниц (рефакторинг 2025)**
- ✅ **Чистые импорты через единый index.ts**
- ✅ **Устранены все ошибки импортов и hooks**
- ✅ **Hot reload работает без warnings**

### **Проблемы:**
- ❌ Корзина/избранное не работают (таблицы пустые)
- ❌ WebApp не вызывает API корзины
- ❌ Отсутствуют кнопки "В корзину" на товарах
- ❌ Процесс оформления заказа не реализован

### **Архитектурные особенности:**
- 🔄 Next.js API Routes как прокси (решение CORS)
- 🔐 Session-based авторизация через cookies
- 🗄️ SSR с прямым подключением к БД (производительность)
- 📦 Модульная структура блоков
- 🎨 Гибкие page_settings для кастомизации
- 📁 **Модульная структура страниц** (рефакторинг 2025)
- 🔗 **Централизованные импорты** через index.ts
- 🛠️ **Специализированные хуки** для каждой страницы
- 🎯 **Готовность к масштабированию** новых страниц

---

**📝 Последнее обновление:** 31 Июля 2025 (Рефакторинг страниц)  
**🔄 Версия:** 1.1  
**👨‍💻 Автор:** Claude (AI Assistant)