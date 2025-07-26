# Backend Dockerfile для TeleShop FastAPI
FROM python:3.11-slim AS base

# Устанавливаем системные зависимости
RUN apt-get update && apt-get install -y \
    gcc \
    g++ \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Создаем рабочую директорию
WORKDIR /app

# Копируем requirements.txt
COPY main/requirements.txt .

# Устанавливаем Python зависимости
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Создаем непривилегированного пользователя
RUN groupadd -r teleshop && useradd -r -g teleshop teleshop

# Копируем весь backend код
COPY . .

# Создаем директорию для логов и назначаем права
RUN mkdir -p /app/logs && chown -R teleshop:teleshop /app

# Переключаемся на непривилегированного пользователя
USER teleshop

# Открываем порт 8000
EXPOSE 8000

# Переменные окружения
ENV PYTHONPATH=/app/main:/app/config
ENV PYTHONUNBUFFERED=1

# Рабочая директория для запуска
WORKDIR /app/main

# Healthcheck
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8000/health || exit 1

# Команда запуска
CMD ["python", "api_server.py"] 