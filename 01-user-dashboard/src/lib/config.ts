// TeleShop Configuration
// Используем NEXT_PUBLIC_DEPLOYMENT_TARGET для различения локального Docker и реального продакшн
const isRealProduction = process.env.NEXT_PUBLIC_DEPLOYMENT_TARGET === 'production';
const isDockerByEnv = process.env.NEXT_PUBLIC_DEPLOYMENT_TARGET === 'docker';
const prodHost = '178.236.17.93'; // Production server IP (для будущего использования)

// Альтернативный способ определения Docker среды
const isDockerByHostname = typeof window === 'undefined' && 
  (process.env.HOSTNAME?.includes('teleshop-frontend') || 
   process.env.CONTAINER_NAME?.includes('teleshop') ||
   // Дополнительная проверка - если мы внутри Docker контейнера, обычно есть /.dockerenv
   require('fs').existsSync('/.dockerenv'));

// Проверка по домену для client-side
const isDockerByDomain = typeof window !== 'undefined' && 
  (window.location.hostname === 'agorum.ru' || window.location.hostname.includes('agorum'));

const isDocker = isDockerByEnv || isDockerByHostname || isDockerByDomain;

// Определяем где мы выполняемся - на сервере или в браузере
const isServerSide = typeof window === 'undefined';

// Debug информация (только в development)
if (process.env.NODE_ENV === 'development') {
  console.log('🔧 TeleShop Config Debug:', {
    isRealProduction,
    isDockerByEnv,
    isDockerByHostname,
    isDockerByDomain,
    isDocker,
    isServerSide,
    NEXT_PUBLIC_DEPLOYMENT_TARGET: process.env.NEXT_PUBLIC_DEPLOYMENT_TARGET,
    NODE_ENV: process.env.NODE_ENV,
    HOSTNAME: process.env.HOSTNAME
  });
}

// Server-side и Client-side используют разные URLs в Docker
const getApiUrl = () => {
  if (isRealProduction) {
    return `http://${prodHost}:8000`;
  }
  
  if (isDocker) {
    // В Docker: server-side использует имя контейнера, client-side - через домен с HTTPS
    const url = isServerSide ? 'http://teleshop-backend:8000' : 'https://agorum.ru/api';
    if (process.env.NODE_ENV === 'development') {
      console.log(`🐳 Docker mode: ${isServerSide ? 'server-side' : 'client-side'} using ${url}`);
    }
    return url;
  }
  
  // Локальная разработка - всегда localhost
  const url = 'http://localhost:8000';
  if (process.env.NODE_ENV === 'development') {
    console.log(`🖥️ Local mode using ${url}`);
  }
  return url;
};

// Новый webapp-bot сервис на порту 8001
const getWebappBotServiceUrl = () => {
  if (isRealProduction) {
    return `http://${prodHost}:8001`;
  }
  
  if (isDocker) {
    // В Docker: server-side использует имя контейнера, client-side - через домен с HTTPS
    const url = isServerSide ? 'http://teleshop-webapp-bot-dev:8001' : 'https://agorum.ru/bot';
    if (process.env.NODE_ENV === 'development') {
      console.log(`🤖 WebApp-Bot Service: ${isServerSide ? 'server-side' : 'client-side'} using ${url}`);
    }
    return url;
  }
  
  // Локальная разработка - всегда localhost
  const url = 'http://localhost:8001';
  if (process.env.NODE_ENV === 'development') {
    console.log(`🤖 WebApp-Bot Service local mode using ${url}`);
  }
  return url;
};

export const API_CONFIG = {
  BASE_URL: getApiUrl(),
  AUTH_URL: `${getApiUrl()}/auth`,
  SECURE_URL: `${getApiUrl()}/secure`,
  CONSTRUCTOR_URL: `${getApiUrl()}/constructor`,
  
  // Новый микросервис для ботов и WebApp
  WEBAPP_BOT_SERVICE_URL: getWebappBotServiceUrl(),
  BOTS_URL: `${getWebappBotServiceUrl()}/bots`,
  WEBAPP_URL: `${getWebappBotServiceUrl()}/webapp`,
  
  TIMEOUT: 10000,
  VERSION: '2.0.0',
  RETRY_ATTEMPTS: 3,
  // Локальные туннели отключены для разработки
  IS_TUNNELED: false,
  TUNNEL_URL: undefined
};

export const FEATURES = {
  CONSTRUCTOR_ENABLED: true,
  ANALYTICS_ENABLED: true,
  PAYMENTS_ENABLED: false, // TODO: реализовать платежи
  NOTIFICATIONS_ENABLED: true,
  MULTI_LANGUAGE: false
};

export const TELEGRAM_CONFIG = {
  BOT_NAME: process.env.NEXT_PUBLIC_BOT_NAME || '@odnorazki_by_bot',
  WEBAPP_URL: isRealProduction 
    ? `http://${prodHost}:3000`
    : process.env.NEXT_PUBLIC_WEBAPP_URL || 'http://localhost:3000'
};

export const UI_CONFIG = {
  THEME: 'light',
  PRIMARY_COLOR: '#3B82F6',
  SECONDARY_COLOR: '#6B7280',
  SUCCESS_COLOR: '#10B981',
  ERROR_COLOR: '#EF4444',
  WARNING_COLOR: '#F59E0B'
};
