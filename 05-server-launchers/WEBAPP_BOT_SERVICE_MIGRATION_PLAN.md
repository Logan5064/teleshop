# 🚀 ПЛАН МИГРАЦИИ: ВЫДЕЛЕНИЕ WEBAPP-BOT SERVICE

## 📋 АНАЛИЗ ТЕКУЩЕЙ АРХИТЕКТУРЫ

### 🎯 Компоненты для выделения в отдельный сервис:

#### 1. Bot Engine (Управление пользовательскими ботами)
```
05-server-launchers/bot_engine/
├── __init__.py                 # Экспорт BotManager, TelegramBotInstance  
├── manager.py                  # BotManager - центральный контроллер всех ботов
├── bot_instance.py            # TelegramBotInstance - отдельный экземпляр бота
├── handlers.py                # BotHandlers - обработчики команд (/start, сообщения)
└── database.py                # BotDatabase - операции с БД для ботов
```

#### 2. WebApp Generator (Генерация HTML витрин)
```
05-server-launchers/webapp_generator/
├── __init__.py                # Экспорт WebAppGenerator
├── generator.py               # Главный генератор HTML из дизайна
├── security.py               # Валидация и санитизация данных
├── models.py                  # Pydantic модели для данных
├── enums.py                   # Enum типы блоков
├── renderers/                 # Рендереры для разных типов блоков
│   ├── base.py               # Базовый класс рендерера
│   ├── sliders.py            # Рендер слайдеров
│   ├── menus.py              # Рендер меню
│   ├── discounts.py          # Рендер акций
│   └── categories.py         # Рендер категорий
├── templates/                 # Jinja2 шаблоны
│   ├── webapp.html           # Основной шаблон WebApp
│   └── blocks/               # HTML шаблоны блоков (sale-timer.html, promo-code.html, etc.)
└── styles/                    # CSS стили
```

#### 3. API Routes (Endpoints для ботов и WebApp)
```
05-server-launchers/main/routes/
├── bot_routes.py             # CRUD операции с ботами (/secure/bots/*)
├── webapp_routes.py          # Генерация WebApp (/webapp/{shop_id})
├── webhook_routes.py         # Telegram webhooks (/telegram/webhook/{shop_id})
└── design_routes.py          # Управление дизайнами (частично нужно)
```

#### 4. Database Models (Модели для ботов)
```
05-server-launchers/config/shared/models/
├── bot_analytics.py          # BotUser, BotSession - аналитика ботов
└── shop.py                   # Shop модель (связь бота с магазином)
```

### 🔗 ЗАВИСИМОСТИ И СВЯЗИ

#### Внутренние зависимости:
- `BotManager` → `TelegramBotInstance` → `BotHandlers` → `BotDatabase`
- `WebAppGenerator` → `renderers/*` → `templates/*`
- `bot_routes.py` → `BotManager` (через `get_bot_manager()`)
- `webapp_routes.py` → `WebAppGenerator`

#### Внешние зависимости (текущий FastAPI):
- **База данных:** `shops`, `designs`, `products`, `orders`, `bot_subscribers`
- **Авторизация:** `get_current_user_by_session` (только для управления ботами)
- **Shared модели:** `User`, `Shop`

#### Docker зависимости:
- **PostgreSQL** - основная БД
- **Redis** - для кэширования (планируется)
- **Python 3.9+** - среда выполнения
- **python-telegram-bot** - Telegram API

---

## 🚀 ПЛАН ВЫДЕЛЕНИЯ В ОТДЕЛЬНЫЙ СЕРВИС

### Этап 1: Создание структуры нового сервиса

```
webapp-bot-service/                    # 🆕 Новый независимый сервис
├── Dockerfile                         # 🆕 Docker конфигурация
├── docker-compose.yml                 # 🆕 Локальная разработка
├── requirements.txt                   # 🆕 Python зависимости
├── .env.example                       # 🆕 Переменные окружения
├── main.py                           # 🆕 Точка входа FastAPI
├── config/                           # 🆕 Конфигурация
│   ├── __init__.py
│   ├── settings.py                   # 🆕 Настройки сервиса
│   └── database.py                   # 🆕 Подключение к БД (только чтение)
├── bot_engine/                       # 📁 КОПИЯ из 05-server-launchers/
│   ├── __init__.py
│   ├── manager.py
│   ├── bot_instance.py
│   ├── handlers.py
│   └── database.py
├── webapp_generator/                 # 📁 КОПИЯ из 05-server-launchers/
│   ├── __init__.py
│   ├── generator.py
│   ├── security.py
│   ├── models.py
│   ├── enums.py
│   ├── renderers/
│   ├── templates/
│   └── styles/
├── routes/                           # 🆕 API routes (без авторизации)
│   ├── __init__.py
│   ├── bots.py                       # Управление ботами (CRUD)
│   ├── webapp.py                     # Генерация WebApp с кэшированием
│   └── webhooks.py                   # Telegram webhooks
├── models/                           # 🆕 Pydantic модели
│   ├── __init__.py
│   ├── bot.py                        # Bot модели
│   └── webapp.py                     # WebApp модели
├── services/                         # 🆕 Бизнес-логика
│   ├── __init__.py
│   ├── bot_service.py               # Сервис управления ботами
│   ├── webapp_service.py            # Сервис генерации WebApp
│   ├── cache_service.py             # Redis кэширование
│   └── core_api_client.py           # HTTP клиент для основного API
└── tests/                           # 🆕 Тесты
    ├── __init__.py
    ├── test_bots.py
    └── test_webapp.py
```

### Этап 2: Миграция компонентов

#### A. Bot Engine (полная копия без изменений)
```bash
# Копируем весь bot_engine
cp -r 05-server-launchers/bot_engine/ webapp-bot-service/bot_engine/
```

#### B. WebApp Generator (полная копия без изменений)
```bash
# Копируем весь webapp_generator включая все templates/blocks/
cp -r 05-server-launchers/webapp_generator/ webapp-bot-service/webapp_generator/
```

#### C. API Routes (рефакторинг под новую архитектуру)
- **bot_routes.py** → Убрать авторизацию, оставить только CRUD операции
- **webapp_routes.py** → Добавить Redis кэширование
- **webhook_routes.py** → Без изменений, только перенос

### Этап 3: Новые API endpoints (без авторизации)

#### Управление ботами:
```python
# GET  /bots/{shop_id}/status - статус бота
# POST /bots/{shop_id}/start - запуск бота
# POST /bots/{shop_id}/stop - остановка бота  
# GET  /bots/health - проверка всех активных ботов
# GET  /bots/stats - статистика ботов
```

#### WebApp генерация (с кэшированием):
```python
# GET  /webapp/{shop_id} - генерация WebApp (с Redis кэшем)
# POST /webapp/{shop_id}/invalidate - очистка кэша дизайна
# GET  /webapp/{shop_id}/preview - превью без кэша
# GET  /webapp/health - проверка работоспособности генератора
```

#### Webhooks (без изменений):
```python
# POST /telegram/webhook/{shop_id} - обработка Telegram updates
```

### Этап 4: Интеграция с основным FastAPI

#### HTTP клиент для получения данных:
```python
class CoreAPIClient:
    """Клиент для обращения к основному FastAPI сервису"""
    
    async def get_shop_data(self, shop_id: int) -> Dict:
        """Получить данные магазина"""
        
    async def get_design_data(self, shop_id: int) -> Dict:
        """Получить дизайн магазина"""
        
    async def get_products(self, shop_id: int) -> List[Dict]:
        """Получить товары магазина"""
        
    async def validate_shop_active(self, shop_id: int) -> bool:
        """Проверить что магазин активен"""
```

#### Прямое подключение к БД (только для критических данных):
```python
# Только чтение из таблиц: shops, designs, bot_subscribers
# Остальные данные (products, orders, users) через HTTP API
```

### Этап 5: Redis кэширование (SSR + Cache архитектура)

#### Cache Service:
```python
class WebAppCacheService:
    """Сервис кэширования WebApp HTML"""
    
    async def get_cached_webapp(self, shop_id: int) -> Optional[str]:
        """Получить готовый HTML из кэша"""
        
    async def cache_webapp(self, shop_id: int, html: str, ttl: int = 3600):
        """Сохранить HTML в кэш"""
        
    async def invalidate_cache(self, shop_id: int):
        """Очистить кэш при изменении дизайна"""
        
    async def get_cache_stats(self) -> Dict:
        """Статистика кэширования"""
```

#### Фоновые задачи:
```python
# Регенерация кэша при изменении дизайна
# Предварительный прогрев кэша для популярных магазинов
# Очистка устаревших кэшей
```

### Этап 6: Docker конфигурация

#### Dockerfile для нового сервиса:
```dockerfile
FROM python:3.9-slim

WORKDIR /app

# Установка зависимостей
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Копирование кода
COPY . .

# Открытие порта
EXPOSE 8001

# Запуск сервиса
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001", "--workers", "1"]
```

#### Обновленный docker-compose.yml:
```yaml
version: '3.8'
services:
  # Существующие сервисы (frontend, backend, postgres, auth-bot)...
  
  webapp-bot-service:              # 🆕 Новый сервис
    build: ./webapp-bot-service
    ports:
      - "8001:8001"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - REDIS_URL=redis://redis:6379/0
      - CORE_API_URL=http://backend:8000
      - TELEGRAM_BOT_API_URL=https://api.telegram.org
    depends_on:
      - postgres
      - redis
      - backend
    networks:
      - teleshop-network
    restart: unless-stopped
  
  redis:                           # 🆕 Redis для кэширования  
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - teleshop-network
    restart: unless-stopped

volumes:
  redis_data:                      # 🆕 Том для Redis данных

networks:
  teleshop-network:
    driver: bridge
```

### Этап 7: Обновление основного FastAPI

#### Удаление компонентов (после успешной миграции):
```bash
# Удаляем из основного сервиса
rm -rf 05-server-launchers/bot_engine/
rm -rf 05-server-launchers/webapp_generator/
rm 05-server-launchers/main/routes/bot_routes.py
rm 05-server-launchers/main/routes/webapp_routes.py
rm 05-server-launchers/main/routes/webhook_routes.py
```

#### Обновление api_server.py:
```python
# Убираем:
# - BotManager из startup
# - bot_router, webapp_router, webhook_router из роутеров
# - get_bot_manager() функцию
```

#### Proxy endpoints (для совместимости с фронтендом):
```python
# Опционально: проксирование запросов к новому сервису
# GET  /secure/bots/* → http://webapp-bot-service:8001/bots/*
# POST /secure/bots/* → http://webapp-bot-service:8001/bots/*
```

---

## 🎯 РЕЗУЛЬТИРУЮЩАЯ АРХИТЕКТУРА

### Новая структура сервисов:
```
Основной FastAPI (port 8000)         WebApp-Bot Service (port 8001)
├── 🔐 Авторизация пользователей     ├── 🤖 BotManager (все пользовательские боты)
├── 👤 Управление пользователями     ├── 📱 WebApp Generator (HTML генерация)  
├── 📦 Товары и категории            ├── 🔗 Telegram Webhooks
├── 🛍️ Заказы и платежи             ├── ⚡ Redis Cache (SSR кэширование)
├── 📊 Аналитика и отчеты            ├── 📈 Bot Analytics (статистика ботов)
├── 👑 Админская панель              └── 🔧 Health Check и мониторинг
└── 🎨 Конструктор дизайнов          
```

### Коммуникация между сервисами:
- **Основной FastAPI** → **WebApp-Bot Service**: HTTP API calls
- **WebApp-Bot Service** → **Database**: Прямые запросы (только чтение: shops, designs, bot_subscribers)
- **WebApp-Bot Service** → **Redis**: Кэширование готового HTML
- **Frontend** → **Основной FastAPI** → **WebApp-Bot Service**: Proxy запросы (опционально)

### Отказоустойчивость:
- **Основной FastAPI упал** → WebApp работает из Redis кэша, боты продолжают работать
- **WebApp-Bot Service упал** → Основной API работает, админка доступна, новые боты не запускаются
- **Database упал** → WebApp из Redis кэша (если есть), новые боты/дизайны недоступны
- **Redis упал** → WebApp генерируется на лету (медленнее), но работает

---

## 📝 ПЛАН ВЫПОЛНЕНИЯ

### Фаза 1: Подготовка (1-2 дня)
1. ✅ Создать структуру webapp-bot-service/
2. ✅ Скопировать bot_engine/ и webapp_generator/
3. ✅ Создать базовую конфигурацию (settings.py, database.py)
4. ✅ Настроить Docker и requirements.txt

### Фаза 2: Миграция API (2-3 дня)
1. ✅ Перенести и адаптировать routes (убрать авторизацию)
2. ✅ Создать CoreAPIClient для связи с основным сервисом
3. ✅ Добавить Redis кэширование
4. ✅ Тестирование базовой функциональности

### Фаза 3: Интеграция (1-2 дня)
1. ✅ Обновить docker-compose.yml
2. ✅ Настроить связь между сервисами
3. ✅ Обновить основной FastAPI (убрать bot/webapp компоненты)
4. ✅ Добавить proxy endpoints (если нужно)

### Фаза 4: Тестирование и оптимизация (1-2 дня)
1. ✅ Полное тестирование работы ботов
2. ✅ Тестирование WebApp генерации
3. ✅ Проверка отказоустойчивости
4. ✅ Мониторинг производительности

---

## 🔧 ТЕХНИЧЕСКИЕ ДЕТАЛИ

### Переменные окружения для нового сервиса:
```env
# Database
DATABASE_URL=postgresql+asyncpg://user:pass@postgres:5432/teleshop

# Redis Cache
REDIS_URL=redis://redis:6379/0

# Core API Integration
CORE_API_URL=http://backend:8000
CORE_API_TIMEOUT=30

# Service Configuration
SERVICE_PORT=8001
SERVICE_HOST=0.0.0.0
LOG_LEVEL=INFO

# Telegram Bot API
TELEGRAM_BOT_API_URL=https://api.telegram.org
```

### Мониторинг и логирование:
```python
# Health check endpoints
GET /health - общий статус сервиса
GET /health/bots - статус всех ботов
GET /health/cache - статус Redis кэша
GET /health/database - статус подключения к БД

# Metrics endpoints  
GET /metrics/bots - метрики ботов
GET /metrics/webapp - метрики генерации WebApp
GET /metrics/cache - метрики кэширования
```

---

## ⚠️ ВАЖНЫЕ ЗАМЕЧАНИЯ

### Что НЕ переносится:
- **Авторизация пользователей** - остается в основном сервисе
- **Управление пользователями** - остается в основном сервисе  
- **CRUD товаров/заказов** - остается в основном сервисе
- **Админская панель** - остается в основном сервисе
- **Auth Bot** - остается отдельным сервисом

### Критические зависимости:
- **PostgreSQL** - должен быть доступен для обоих сервисов
- **Redis** - новая зависимость для кэширования
- **Сетевая связность** - сервисы должны видеть друг друга

### Безопасность:
- WebApp-Bot Service работает БЕЗ пользовательской авторизации
- Все проверки прав доступа остаются в основном сервисе
- Внутренняя сеть Docker для связи между сервисами

---

**ГОТОВ К РЕАЛИЗАЦИИ!** 🚀 