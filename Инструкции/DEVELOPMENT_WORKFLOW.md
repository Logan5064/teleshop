# 🚀 TeleShop Development Workflow

## 📋 Обзор

Этот документ описывает полный workflow для разработки проекта **TeleShop** с использованием удаленного сервера в режиме разработки.

**Архитектура:**
- 🖥️ **Локальная разработка**: Windows с редактированием файлов
- 🌐 **Удаленный сервер**: Ubuntu 20.04 с Docker контейнерами в dev режиме
- 🔄 **Синхронизация**: SCP для отправки изменений
- 🌍 **Тестирование**: `https://agorum.ru` с SSL и hot reload

---

## 🔑 Настройка SSH подключения

### 1. Генерация SSH ключей (выполняется один раз)

```bash
# На локальной машине (Windows)
ssh-keygen -t rsa -b 4096 -C "your-email@example.com"
# Сохраняем в: C:\Users\GTX\.ssh\id_rsa

# Копируем публичный ключ на сервер
ssh-copy-id -i ~/.ssh/id_rsa.pub root@31.128.44.208
```

### 2. Проверка подключения

```bash
# Подключение без пароля
ssh root@31.128.44.208

# Если успешно - вы в терминале сервера
root@server:~# 
```

### 3. Настройка SSH конфига (опционально)

Создайте файл `C:\Users\GTX\.ssh\config`:

```
Host agorum
    HostName 31.128.44.208
    User root
    IdentityFile ~/.ssh/id_rsa
    ServerAliveInterval 60
```

Теперь можно подключаться: `ssh agorum`

---

## 📁 Структура проекта

```
/var/www/sitetest/                    # Корень проекта на сервере
├── 01-user-dashboard/                # Frontend (Next.js)
│   ├── src/
│   │   ├── components/constructor/   # Компоненты конструктора
│   │   ├── hooks/constructor/        # Кастомные хуки
│   │   ├── services/                 # API сервисы
│   │   └── types/                    # TypeScript типы
│   ├── Dockerfile.dev
│   └── package.json
├── 05-server-launchers/              # Backend (FastAPI)
│   ├── main/
│   │   └── routes/                   # API роуты
│   ├── config/shared/
│   │   ├── config/config.env         # Основная конфигурация
│   │   └── schemas/                  # Pydantic схемы
│   ├── Dockerfile.dev
│   └── requirements.txt
├── webapp-bot-service/               # Bot Service (FastAPI)
│   ├── bot_engine/
│   ├── routes/
│   ├── config/settings.py            # Настройки бот-сервиса
│   └── main.py
├── ssr-service/                      # SSR Service (Node.js)
│   ├── src/
│   └── Dockerfile.dev
├── docker-compose.dev.yml            # Docker конфигурация для разработки
├── docker-compose.yml                # Docker конфигурация для продакшена
├── nginx-agorum-final.conf           # Nginx конфигурация
├── .gitignore                        # Git исключения
├── .dockerignore                     # Docker исключения
└── secrets/                          # Секреты и пароли (НЕ В РЕПОЗИТОРИИ!)
    ├── admin_password.txt
    └── telegram_tokens/
```

---

## ⚙️ Важные конфигурационные файлы

### Основная конфигурация Backend
`05-server-launchers/config/shared/config/config.env`:
- DATABASE_URL - подключение к PostgreSQL
- TELEGRAM_BOT_TOKEN - токен основного бота
- WEB_APP_URL, API_BASE_URL - URL приложения
- CORS_ORIGINS - разрешенные домены

### Настройки Bot Service
`webapp-bot-service/config/settings.py`:
- SERVICE_PORT=8001 - порт бот-сервиса
- CORE_API_URL - интеграция с основным API
- TEST_MODE - режим тестирования

### Docker конфигурации
- `docker-compose.dev.yml` - для разработки (hot reload)
- `docker-compose.yml` - для продакшена
- `.dockerignore` - исключения для Docker build

### Секреты (НЕ В РЕПОЗИТОРИИ!)
- `secrets/admin_password.txt` - пароль админа
- `secrets/telegram_tokens/` - токены ботов

---

## 🐳 Управление Docker контейнерами

### Запуск всех сервисов

```bash
# Подключаемся к серверу
ssh root@31.128.44.208

# Переходим в папку проекта (НА СЕРВЕРЕ!)
cd /var/www/sitetest

# Запускаем все контейнеры в dev режиме
docker-compose -f docker-compose.dev.yml up -d

# Проверяем статус
docker-compose -f docker-compose.dev.yml ps
```

### Просмотр логов

```bash
# Все логи
docker-compose -f docker-compose.dev.yml logs -f

# Логи конкретного сервиса
docker-compose -f docker-compose.dev.yml logs -f frontend
docker-compose -f docker-compose.dev.yml logs -f backend  
docker-compose -f docker-compose.dev.yml logs -f webapp-bot-service
docker-compose -f docker-compose.dev.yml logs -f ssr-service

# Последние N строк логов
docker logs teleshop-backend --tail=50
```

### Перезапуск сервисов

```bash
# Перезапуск всех контейнеров
docker-compose -f docker-compose.dev.yml restart

# Перезапуск конкретного сервиса
docker-compose -f docker-compose.dev.yml restart frontend
docker-compose -f docker-compose.dev.yml restart backend
docker-compose -f docker-compose.dev.yml restart ssr-service
```

### Остановка сервисов

```bash
# Остановка всех контейнеров
docker-compose -f docker-compose.dev.yml down

# Остановка с удалением volumes (ОСТОРОЖНО!)
docker-compose -f docker-compose.dev.yml down -v
```

---

## 🔄 Workflow разработки

### 1. Редактирование файлов локально

Работайте с файлами в папке `C:\Users\GTX\Desktop\sitetest\`:

```
C:\Users\GTX\Desktop\sitetest\
├── 01-user-dashboard\src\...         # Frontend код
├── 05-server-launchers\main\...      # Backend код  
├── webapp-bot-service\...            # Bot Service код
└── ssr-service\src\...               # SSR Service код
```

### 2. Отправка изменений на сервер

**⚠️ ВАЖНО: Правильные пути на сервере!**
- Проект находится в `/var/www/sitetest/` (НЕ `/root/sitetest/`)
- Всегда проверяйте путь перед отправкой

**Отправка одного файла:**
```bash
# Frontend файл
scp 01-user-dashboard/src/app/dashboard/page.tsx root@31.128.44.208:/var/www/sitetest/01-user-dashboard/src/app/dashboard/page.tsx

# Backend файл
scp 05-server-launchers/main/routes/auth_routes.py root@31.128.44.208:/var/www/sitetest/05-server-launchers/main/routes/auth_routes.py

# Bot service файл
scp webapp-bot-service/bot_engine/bot_instance.py root@31.128.44.208:/var/www/sitetest/webapp-bot-service/bot_engine/bot_instance.py
```

**Отправка в Docker контейнер (если файл не монтирован):**
```bash
# Сначала в /tmp на сервере
scp file.tsx root@31.128.44.208:/tmp/

# Потом в контейнер
ssh root@31.128.44.208 "docker cp /tmp/file.tsx teleshop-frontend:/app/src/path/"
```

**Отправка папки целиком:**
```bash
# Отправка всей папки src
scp -r 01-user-dashboard/src/ root@31.128.44.208:/var/www/sitetest/01-user-dashboard/

# Отправка папки с исключениями (рекомендуется)
rsync -av --exclude 'node_modules' --exclude '.next' --exclude '__pycache__' --exclude '*.pyc' 01-user-dashboard/ root@31.128.44.208:/var/www/sitetest/01-user-dashboard/
```

**Отправка конфигурационных файлов:**
```bash
# Backend конфигурация
scp 05-server-launchers/config/shared/config/config.env root@31.128.44.208:/var/www/sitetest/05-server-launchers/config/shared/config/config.env

# Bot service настройки
scp webapp-bot-service/config/settings.py root@31.128.44.208:/var/www/sitetest/webapp-bot-service/config/settings.py

# Docker compose файлы
scp docker-compose.dev.yml root@31.128.44.208:/var/www/sitetest/docker-compose.dev.yml
```

### 3. Проверка изменений

1. **Откройте браузер**: `https://agorum.ru`
2. **Проверьте логи**: `docker-compose -f docker-compose.dev.yml logs -f`
3. **Hot reload**: Изменения подхватываются автоматически

---

## 🌐 Доступные URL

| Сервис | URL | Описание |
|--------|-----|----------|
| **Frontend** | `https://agorum.ru` | Основное приложение |
| **Backend API** | `https://agorum.ru/api` | REST API |
| **Bot Service** | `https://agorum.ru/bot` | Telegram бот сервис |
| **SSR Service** | `https://agorum.ru/webapp` | Server-side rendering |
| **Bot Webhooks** | `https://agorum.ru/bot/webhook/{shop_id}` | Telegram webhooks |

---

## 🚨 Практические проблемы и решения

### 🔧 Nginx проблемы

**Проблема**: Сайт не загружается / 502 Bad Gateway
```bash
# 1. Проверяем статус nginx
ssh root@31.128.44.208 "systemctl status nginx"

# 2. Проверяем конфигурацию
ssh root@31.128.44.208 "nginx -t"

# 3. Проверяем активные сайты
ssh root@31.128.44.208 "ls -la /etc/nginx/sites-enabled/"

# 4. Если нет активных сайтов - создаем симлинк
ssh root@31.128.44.208 "ln -s /etc/nginx/sites-available/agorum.ru /etc/nginx/sites-enabled/"

# 5. Перезагружаем nginx
ssh root@31.128.44.208 "systemctl reload nginx"
```

**Проблема**: Nginx не может подключиться к Docker сервисам
```bash
# Nginx запущен на хосте, поэтому использует localhost:порт
# НЕ имена Docker сервисов!

# Правильная конфигурация в nginx:
proxy_pass http://localhost:3000;  # ✅ Правильно
proxy_pass http://frontend:3000;   # ❌ Неправильно
```

### 🐳 Docker проблемы

**Проблема**: Контейнер не может найти файлы после изменений
```bash
# 1. Проверяем что файл скопировался
ssh root@31.128.44.208 "ls -la /var/www/sitetest/path/to/file"

# 2. Если файл не в volume mount - копируем в контейнер
ssh root@31.128.44.208 "docker cp /tmp/file.tsx teleshop-frontend:/app/src/path/"

# 3. Проверяем логи hot reload
docker-compose -f docker-compose.dev.yml logs -f frontend
```

**Проблема**: Контейнер не запускается
```bash
# 1. Смотрим подробные логи
docker-compose -f docker-compose.dev.yml logs service-name

# 2. Проверяем статус всех контейнеров
docker ps -a

# 3. Пересобираем контейнер
docker-compose -f docker-compose.dev.yml build service-name --no-cache

# 4. Перезапускаем
docker-compose -f docker-compose.dev.yml up -d service-name
```

### 🔍 Отладка API ошибок

**Ошибка 422 Unprocessable Entity:**
```bash
# 1. Смотрим логи backend
docker logs teleshop-backend --tail=100

# 2. Проверяем структуру данных в Pydantic схемах
# Файлы: 05-server-launchers/config/shared/schemas/

# 3. Добавляем недостающие поля (например, order для блоков)
# Пример: blocks.map((block, index) => ({ ...block, order: index }))
```

**Ошибка 401 Unauthorized:**
```bash
# 1. Проверяем сессию пользователя
# Frontend: проверить cookies в DevTools

# 2. Создаем временный endpoint без авторизации для тестирования
# Backend: @router.get("/test/endpoint")

# 3. Проверяем middleware авторизации
```

**Ошибка 404 Not Found:**
```bash
# 1. Проверяем роутинг в nginx
ssh root@31.128.44.208 "cat /etc/nginx/sites-enabled/agorum.ru"

# 2. Проверяем API роуты в backend
# Файлы: 05-server-launchers/main/routes/

# 3. Проверяем Next.js API роуты
# Файлы: 01-user-dashboard/src/app/api/
```

### 🎯 Frontend проблемы

**React Warning: Controlled/Uncontrolled Input:**
```typescript
// ❌ Проблема:
value={selectedDesign?.id || ''}

// ✅ Решение:
value={selectedDesign?.id ? String(selectedDesign.id) : ''}
```

**TypeScript ошибки:**
```bash
# 1. Проверяем типы в файлах
# 01-user-dashboard/src/types/

# 2. Добавляем недостающие поля в интерфейсы
interface Design {
  id: number
  name: string
  is_default: boolean  // Добавляем если нужно
}

# 3. Перезапускаем TypeScript сервер в IDE
```

### 📊 Мониторинг и диагностика

**Проверка ресурсов:**
```bash
# Использование ресурсов контейнерами
ssh root@31.128.44.208 "docker stats --no-stream"

# Использование диска
ssh root@31.128.44.208 "df -h"

# Использование памяти
ssh root@31.128.44.208 "free -h"
```

**Проверка сетевых подключений:**
```bash
# Проверка портов
ssh root@31.128.44.208 "netstat -tlnp | grep -E ':(3000|3001|8000|8001|80|443)'"

# Проверка доступности сервисов
curl -s https://agorum.ru/api/health
curl -s https://agorum.ru/bot/health
```

---

## 🔧 Полезные команды

### Мониторинг системы

```bash
# Использование диска
df -h

# Использование памяти
free -h

# Процессы Docker
docker ps

# Использование ресурсов контейнерами
docker stats
```

### Работа с базой данных

```bash
# Подключение к PostgreSQL (если есть контейнер БД)
docker exec -it teleshop-db psql -U teleshop_user -d teleshop_db

# Или через внешнее подключение
# psql postgresql://user:password@host:5432/database

# Просмотр таблиц
\dt

# Выход
\q
```

### Просмотр файлов на сервере

```bash
# Подключение к серверу
ssh root@31.128.44.208

# Просмотр структуры проекта
tree /var/www/sitetest -L 2

# Поиск файлов
find /var/www/sitetest -name "*.py" -type f

# Просмотр содержимого файла
cat /var/www/sitetest/01-user-dashboard/src/lib/config.ts
```

---

## 🔐 Безопасность и секреты

### Управление секретами
```bash
# Просмотр паролей (ТОЛЬКО для разработки!)
ssh root@31.128.44.208 "cat /var/www/sitetest/secrets/admin_password.txt"

# Редактирование конфигурации на сервере
ssh root@31.128.44.208 "nano /var/www/sitetest/05-server-launchers/config/shared/config/config.env"

# Проверка переменных окружения в контейнере
docker exec -it teleshop-backend env | grep DATABASE_URL
```

### ⚠️ ВАЖНО: НЕ КОММИТЬТЕ СЕКРЕТЫ!
- Папка `secrets/` в `.gitignore`
- Токены ботов только на сервере
- Пароли БД только в конфигурации

---

## 🚨 Troubleshooting

### Проблема: Контейнер не запускается

```bash
# Проверяем логи
docker-compose -f docker-compose.dev.yml logs service-name

# Пересобираем контейнер
docker-compose -f docker-compose.dev.yml build service-name --no-cache

# Перезапускаем
docker-compose -f docker-compose.dev.yml up -d service-name
```

### Проблема: Изменения не применяются

```bash
# Проверяем что файл скопировался
ssh root@31.128.44.208 "ls -la /var/www/sitetest/path/to/file"

# Проверяем логи hot reload
docker-compose -f docker-compose.dev.yml logs -f frontend
```

### Проблема: SSL сертификат

```bash
# Проверка сертификата
ssh root@31.128.44.208 "certbot certificates"

# Обновление сертификата
ssh root@31.128.44.208 "certbot renew"

# Перезапуск Nginx
ssh root@31.128.44.208 "systemctl reload nginx"
```

---

## 📝 Чек-лист перед разработкой

- [ ] SSH подключение настроено и работает без пароля
- [ ] Docker контейнеры запущены: `docker-compose -f docker-compose.dev.yml ps`
- [ ] Nginx работает и сайт открывается: `https://agorum.ru`
- [ ] Логи не показывают критических ошибок
- [ ] База данных доступна

## 📝 Чек-лист после изменений

- [ ] Файлы скопированы на сервер через SCP
- [ ] Hot reload сработал (проверить логи)
- [ ] Функционал работает на `https://agorum.ru`
- [ ] Нет новых ошибок в логах
- [ ] Изменения протестированы в браузере

## 📝 Чек-лист при проблемах

- [ ] Проверить статус всех контейнеров: `docker ps`
- [ ] Проверить логи проблемного сервиса
- [ ] Проверить nginx статус и конфигурацию
- [ ] Проверить правильность путей файлов
- [ ] Создать временные endpoints для отладки
- [ ] Проверить сетевые подключения между сервисами

---

## 🎯 Быстрые команды

```bash
# Быстрое подключение и проверка статуса
ssh root@31.128.44.208 "cd /var/www/sitetest && docker-compose -f docker-compose.dev.yml ps"

# Быстрая отправка файла и проверка логов
scp file.py root@31.128.44.208:/var/www/sitetest/path/ && ssh root@31.128.44.208 "cd /var/www/sitetest && docker-compose -f docker-compose.dev.yml logs -f --tail=50"

# Полный перезапуск всех сервисов
ssh root@31.128.44.208 "cd /var/www/sitetest && docker-compose -f docker-compose.dev.yml restart"

# Проверка работоспособности всей системы
curl -s https://agorum.ru/api/health && echo "✅ Backend OK" || echo "❌ Backend Error"

# Мониторинг ресурсов в реальном времени
ssh root@31.128.44.208 "cd /var/www/sitetest && docker stats --format 'table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.NetIO}}'"

# Быстрая диагностика проблем
ssh root@31.128.44.208 "systemctl status nginx && docker ps && docker-compose -f /var/www/sitetest/docker-compose.dev.yml ps"
```

## 📋 Алиасы для удобства (добавьте в ~/.bashrc)

```bash
# Windows PowerShell Profile (добавьте в $PROFILE)
function agorum-ssh { ssh root@31.128.44.208 }
function agorum-status { ssh root@31.128.44.208 "cd /var/www/sitetest && docker-compose -f docker-compose.dev.yml ps" }
function agorum-logs { ssh root@31.128.44.208 "cd /var/www/sitetest && docker-compose -f docker-compose.dev.yml logs -f" }
function agorum-restart { ssh root@31.128.44.208 "cd /var/www/sitetest && docker-compose -f docker-compose.dev.yml restart" }
function agorum-nginx { ssh root@31.128.44.208 "systemctl status nginx && nginx -t" }

# Использование:
# agorum-ssh
# agorum-status  
# agorum-logs
# agorum-restart
# agorum-nginx
```

---

## 🎓 Извлеченные уроки

### 🔍 Диагностика проблем
1. **Всегда начинать с логов** - `docker logs container-name --tail=50`
2. **Проверять статус сервисов** - nginx, docker containers
3. **Создавать временные endpoints без авторизации** для изоляции проблем
4. **Проверять правильность путей** - `/var/www/sitetest/` vs `/root/sitetest/`

### 🔧 Работа с Docker
1. **Различать volume mounts и copy** - не все файлы автоматически синхронизируются
2. **Использовать имена контейнеров** - `teleshop-frontend`, а не ID
3. **Проверять docker network** - nginx на хосте использует localhost:порт

### 🌐 Frontend разработка
1. **Всегда проверять TypeScript типы** перед отправкой на сервер
2. **Использовать контролируемые inputs** - избегать undefined values
3. **Добавлять обязательные поля API** - order, id для блоков
4. **Тестировать в браузере** после каждого изменения

### 🔐 API разработка
1. **Pydantic схемы - основа валидации** - всегда проверять required fields
2. **Создавать test endpoints** для отладки без авторизации
3. **Логировать подробности ошибок** в backend
4. **Проверять CORS и routing** в nginx

---

**🎉 Готово! Теперь у вас есть полная инструкция для эффективной разработки TeleShop на основе реального опыта.** 