#!/bin/bash

# 🛠️ TeleShop Constructor - Development Docker Launcher
echo "🛠️ ЗАПУСК TELESHOP CONSTRUCTOR В DOCKER (DEVELOPMENT)"
echo "================================================"

# Проверяем наличие Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker не установлен!"
    exit 1
fi

if ! command -v docker-compose &> /dev/null && ! command -v docker compose &> /dev/null; then
    echo "❌ Docker Compose не установлен!"
    exit 1
fi

# Останавливаем возможные запущенные контейнеры
echo "🛑 Останавливаем существующие контейнеры..."
docker-compose -f docker-compose.dev.yml down 2>/dev/null || docker compose -f docker-compose.dev.yml down 2>/dev/null || true

# Очищаем volumes для свежего старта в dev режиме
echo "🧹 Очищаем volumes..."
if command -v docker-compose &> /dev/null; then
    docker-compose -f docker-compose.dev.yml down -v
else
    docker compose -f docker-compose.dev.yml down -v
fi

# Собираем и запускаем
echo "🔨 Собираем и запускаем сервисы..."
if command -v docker-compose &> /dev/null; then
    docker-compose -f docker-compose.dev.yml up --build -d
else
    docker compose -f docker-compose.dev.yml up --build -d
fi

# Ждем запуска
echo "⏳ Ждем запуска сервисов..."
sleep 15

# Проверяем статус
echo "📊 Проверяем статус сервисов:"
if command -v docker-compose &> /dev/null; then
    docker-compose -f docker-compose.dev.yml ps
else
    docker compose -f docker-compose.dev.yml ps
fi

echo ""
echo "✅ DEV СЕРВИСЫ ЗАПУЩЕНЫ!"
echo "📱 Frontend (Hot Reload): http://localhost:3000"
echo "🔧 Backend API (Auto Reload): http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "🔥 Hot Reload активен для:"
echo "  - Frontend: 01-user-dashboard/"
echo "  - Backend: 05-server-launchers/"
echo ""
echo "Логи можно посмотреть командой:"
echo "  docker-compose -f docker-compose.dev.yml logs -f"
echo ""
echo "Для остановки используйте:"
echo "  docker-compose -f docker-compose.dev.yml down" 