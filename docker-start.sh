#!/bin/bash

# 🚀 TeleShop Constructor - Production Docker Launcher
echo "🚀 ЗАПУСК TELESHOP CONSTRUCTOR В DOCKER (PRODUCTION)"
echo "=============================================="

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
docker-compose down 2>/dev/null || docker compose down 2>/dev/null || true

# Собираем и запускаем
echo "🔨 Собираем и запускаем сервисы..."
if command -v docker-compose &> /dev/null; then
    docker-compose up --build -d
else
    docker compose up --build -d
fi

# Ждем запуска
echo "⏳ Ждем запуска сервисов..."
sleep 10

# Проверяем статус
echo "📊 Проверяем статус сервисов:"
if command -v docker-compose &> /dev/null; then
    docker-compose ps
else
    docker compose ps
fi

echo ""
echo "✅ СЕРВИСЫ ЗАПУЩЕНЫ!"
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "Логи можно посмотреть командой:"
echo "  docker-compose logs -f"
echo ""
echo "Для остановки используйте:"
echo "  docker-compose down" 