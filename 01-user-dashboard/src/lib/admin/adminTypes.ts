// Админ панель - типы данных для SaaS платформы TeleShop

export interface PlatformStats {
  // Основные метрики
  totalUsers: number;
  activeUsers: number;
  totalBots: number;
  activeBots: number;
  totalShops: number;
  totalOrders: number;
  totalRevenue: number;
  
  // Рост за период
  usersGrowth: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  
  // Активность
  dailyActiveUsers: number;
  weeklyActiveUsers: number;
  monthlyActiveUsers: number;
  
  // Боты
  botsCreatedToday: number;
  botsActiveToday: number;
  
  // Системные метрики
  systemHealth: {
    status: 'healthy' | 'warning' | 'critical';
    uptime: number;
    responseTime: number;
    errorRate: number;
  };
}

export interface PlatformUser {
  id: number;
  telegram_id: string;
  username?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  
  // Статус и подписка
  is_active: boolean;
  subscription_plan: 'free' | 'basic' | 'pro' | 'enterprise';
  subscription_expires?: string;
  
  // Статистика пользователя
  bots_count: number;
  shops_count: number;
  total_orders: number;
  total_revenue: number;
  
  // Активность
  created_at: string;
  last_login?: string;
  last_activity?: string;
  total_logins: number;
  
  // Дополнительные данные
  language_code?: string;
  country?: string;
  city?: string;
  referral_source?: string;
  
  // Telegram профиль
  telegram_profile?: {
    is_premium: boolean;
    photo_url?: string;
    bio?: string;
  };
}

export interface PlatformBot {
  id: number;
  user_id: number;
  shop_name: string;
  bot_token: string;
  bot_username?: string;
  
  // Статус
  is_active: boolean;
  status: 'running' | 'stopped' | 'error' | 'pending';
  
  // Статистика бота
  subscribers_count: number;
  orders_count: number;
  revenue: number;
  products_count: number;
  categories_count: number;
  
  // Активность
  created_at: string;
  last_activity?: string;
  messages_sent: number;
  commands_processed: number;
  
  // Владелец
  owner: {
    telegram_id: string;
    username?: string;
    first_name?: string;
  };
  
  // Производительность
  performance: {
    response_time: number;
    error_rate: number;
    uptime_percentage: number;
  };
}

export interface SystemLog {
  id: number;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'critical';
  service: 'backend' | 'frontend' | 'auth-bot' | 'user-bot' | 'database';
  message: string;
  details?: any;
  user_id?: number;
  bot_id?: number;
  ip_address?: string;
  user_agent?: string;
}

export interface AnalyticsData {
  // География
  usersByCountry: Array<{
    country: string;
    users: number;
    percentage: number;
  }>;
  
  // Устройства и платформы
  deviceStats: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
  
  // Языки
  languageStats: Array<{
    language: string;
    users: number;
    percentage: number;
  }>;
  
  // Трафик по времени
  hourlyTraffic: Array<{
    hour: number;
    users: number;
    requests: number;
  }>;
  
  // Конверсия
  conversionFunnel: {
    visitors: number;
    registrations: number;
    bot_creations: number;
    first_orders: number;
    repeat_customers: number;
  };
}

export interface RevenueData {
  // Доходы
  totalRevenue: number;
  monthlyRevenue: number;
  dailyRevenue: number;
  
  // По подпискам
  revenueByPlan: Array<{
    plan: string;
    revenue: number;
    users: number;
  }>;
  
  // Тренды
  revenueHistory: Array<{
    date: string;
    revenue: number;
    orders: number;
  }>;
  
  // Прогнозы
  projectedRevenue: number;
  growthRate: number;
}

export interface SystemHealth {
  // Серверы
  servers: Array<{
    name: string;
    status: 'online' | 'offline' | 'warning';
    cpu_usage: number;
    memory_usage: number;
    disk_usage: number;
    uptime: number;
  }>;
  
  // База данных
  database: {
    status: 'healthy' | 'warning' | 'critical';
    connections: number;
    query_time: number;
    size: number;
    backup_status: string;
  };
  
  // API
  api: {
    response_time: number;
    success_rate: number;
    requests_per_minute: number;
    error_rate: number;
  };
  
  // Внешние сервисы
  external_services: Array<{
    name: string;
    status: 'online' | 'offline';
    response_time?: number;
  }>;
}

export interface AdminActivity {
  id: number;
  admin_login: string;
  action: string;
  description: string;
  timestamp: string;
  ip_address?: string;
  affected_user_id?: number;
  affected_bot_id?: number;
  details?: any;
}

// Фильтры для таблиц
export interface UserFilters {
  search?: string;
  subscription_plan?: string;
  is_active?: boolean;
  country?: string;
  date_from?: string;
  date_to?: string;
  sort_by?: 'created_at' | 'last_activity' | 'revenue' | 'bots_count';
  sort_order?: 'asc' | 'desc';
}

export interface BotFilters {
  search?: string;
  status?: string;
  is_active?: boolean;
  user_id?: number;
  date_from?: string;
  date_to?: string;
  sort_by?: 'created_at' | 'subscribers_count' | 'revenue' | 'orders_count';
  sort_order?: 'asc' | 'desc';
}

export interface LogFilters {
  level?: string;
  service?: string;
  date_from?: string;
  date_to?: string;
  search?: string;
  user_id?: number;
  bot_id?: number;
} 