FROM node:18-alpine

# 🏗️ Устанавливаем рабочую директорию
WORKDIR /app

# 📦 Копируем package.json для кэширования зависимостей
COPY package.json ./

# 📥 Устанавливаем ВСЕ зависимости (включая dev для webpack)
RUN npm install

# 📂 Копируем исходный код
COPY . .

# 👤 Создаем пользователя для безопасности
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# 📁 Меняем владельца файлов
RUN chown -R nodejs:nodejs /app
USER nodejs

# 🌐 Открываем порт
EXPOSE 3001

# 🏥 Добавляем healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3001/health', (res) => { \
    process.exit(res.statusCode === 200 ? 0 : 1); \
  }).on('error', () => process.exit(1));"

# 🚀 Запускаем сервер
CMD ["npm", "start"] 