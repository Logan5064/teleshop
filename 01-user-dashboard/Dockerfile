# Frontend Dockerfile для TeleShop Next.js - Multi-stage build
FROM node:18-alpine AS deps

# Устанавливаем системные зависимости
RUN apk add --no-cache libc6-compat

# Создаем рабочую директорию
WORKDIR /app

# Копируем только package files для кэширования слоев
COPY package*.json ./

# Устанавливаем зависимости (включая dev для сборки)
RUN npm ci --legacy-peer-deps

# === BUILD STAGE ===
FROM node:18-alpine AS builder

WORKDIR /app

# Копируем node_modules из deps stage
COPY --from=deps /app/node_modules ./node_modules

# Копируем исходный код
COPY . .

# Устанавливаем переменные окружения для сборки
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Собираем приложение
RUN npm run build

# === PRODUCTION STAGE ===
FROM node:18-alpine AS runner

WORKDIR /app

# Создаем непривилегированного пользователя
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Копируем только необходимые файлы
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Переключаемся на непривилегированного пользователя
USER nextjs

# Устанавливаем переменные окружения
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Открываем порт
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:3000/api/health || exit 1

# Команда запуска
CMD ["node", "server.js"] 