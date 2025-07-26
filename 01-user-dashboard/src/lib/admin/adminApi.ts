import { API_CONFIG } from '@/lib/config';
import type {
  PlatformStats,
  PlatformUser,
  PlatformBot,
  SystemLog,
  AnalyticsData,
  RevenueData,
  SystemHealth,
  AdminActivity,
  UserFilters,
  BotFilters,
  LogFilters
} from './adminTypes';

// Создаем локальный API объект для админских запросов
const api = {
  get: async (url: string) => {
    const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response;
  },
  
  post: async (url: string, data?: any) => {
    const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response;
  },
  
  patch: async (url: string, data?: any) => {
    const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response;
  },
  
  delete: async (url: string) => {
    const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response;
  }
};

// Админ API для SaaS платформы TeleShop
export const adminApi = {
  // ==================== DASHBOARD ====================
  
  // Общая статистика платформы
  getPlatformStats: async (): Promise<PlatformStats> => {
    const response = await api.get('/admin/platform/stats');
    return response.json();
  },

  // Системное здоровье
  getSystemHealth: async (): Promise<SystemHealth> => {
    const response = await api.get('/admin/system/health');
    return response.json();
  },

  // Последняя активность админов
  getAdminActivity: async (limit = 20): Promise<AdminActivity[]> => {
    const response = await api.get(`/admin/activity?limit=${limit}`);
    return response.json();
  },

  // ==================== ПОЛЬЗОВАТЕЛИ ====================
  
  // Все пользователи платформы
  getAllUsers: async (
    page = 1, 
    limit = 50, 
    filters: UserFilters = {}
  ): Promise<{
    users: PlatformUser[];
    total: number;
    page: number;
    pages: number;
  }> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== undefined && v !== '')
      )
    });
    
    const response = await api.get(`/admin/users?${params}`);
    return response.json();
  },

  // Детальная информация о пользователе
  getUserDetails: async (userId: number): Promise<PlatformUser> => {
    const response = await api.get(`/admin/users/${userId}`);
    return response.json();
  },

  // Заблокировать/разблокировать пользователя
  toggleUserStatus: async (userId: number, isActive: boolean): Promise<void> => {
    await api.patch(`/admin/users/${userId}/status`, { is_active: isActive });
  },

  // Изменить подписку пользователя
  updateUserSubscription: async (
    userId: number, 
    plan: string, 
    expiresAt?: string
  ): Promise<void> => {
    await api.patch(`/admin/users/${userId}/subscription`, {
      subscription_plan: plan,
      subscription_expires: expiresAt
    });
  },

  // Статистика пользователя
  getUserStats: async (userId: number): Promise<{
    bots: PlatformBot[];
    revenue_history: Array<{ date: string; revenue: number }>;
    activity_log: SystemLog[];
  }> => {
    const response = await api.get(`/admin/users/${userId}/stats`);
    return response.json();
  },

  // ==================== БОТЫ ====================
  
  // Все боты в системе
  getAllBots: async (
    page = 1,
    limit = 50,
    filters: BotFilters = {}
  ): Promise<{
    bots: PlatformBot[];
    total: number;
    page: number;
    pages: number;
  }> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== undefined && v !== '')
      )
    });
    
    const response = await api.get(`/admin/bots?${params}`);
    return response.json();
  },

  // Детальная информация о боте
  getBotDetails: async (botId: number): Promise<PlatformBot & {
    subscribers: Array<{
      telegram_id: string;
      username?: string;
      first_name?: string;
      join_date: string;
      last_activity?: string;
      orders_count: number;
    }>;
    recent_orders: Array<{
      id: number;
      customer_name: string;
      total: number;
      status: string;
      created_at: string;
    }>;
    performance_history: Array<{
      date: string;
      messages: number;
      orders: number;
      revenue: number;
      response_time: number;
    }>;
  }> => {
    const response = await api.get(`/admin/bots/${botId}`);
    return response.json();
  },

  // Принудительно остановить/запустить бота
  toggleBotStatus: async (botId: number, isActive: boolean): Promise<void> => {
    if (isActive) {
      await api.post(`/admin/bots/${botId}/start`);
    } else {
      await api.post(`/admin/bots/${botId}/stop`);
    }
  },

  // Удалить бота (админский доступ)
  deleteBot: async (botId: number): Promise<void> => {
    await api.delete(`/admin/bots/${botId}`);
  },

  // ==================== АНАЛИТИКА ====================
  
  // Полная аналитика платформы
  getAnalytics: async (period = '30d'): Promise<AnalyticsData> => {
    const response = await api.get(`/admin/analytics?period=${period}`);
    return response.json();
  },

  // Финансовая аналитика
  getRevenueData: async (period = '30d'): Promise<RevenueData> => {
    const response = await api.get(`/admin/revenue?period=${period}`);
    return response.json();
  },

  // Метрики производительности
  getPerformanceMetrics: async (): Promise<{
    api_calls: Array<{ endpoint: string; calls: number; avg_time: number }>;
    error_rates: Array<{ service: string; errors: number; rate: number }>;
    database_queries: Array<{ query_type: string; count: number; avg_time: number }>;
    cache_hits: { hits: number; misses: number; ratio: number };
  }> => {
    const response = await api.get('/admin/performance');
    return response.json();
  },

  // ==================== ЛОГИ И МОНИТОРИНГ ====================
  
  // Системные логи
  getSystemLogs: async (
    page = 1,
    limit = 100,
    filters: LogFilters = {}
  ): Promise<{
    logs: SystemLog[];
    total: number;
    page: number;
    pages: number;
  }> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== undefined && v !== '')
      )
    });
    
    const response = await api.get(`/admin/logs?${params}`);
    return response.json();
  },

  // Логи ошибок
  getErrorLogs: async (limit = 50): Promise<SystemLog[]> => {
    const response = await api.get(`/admin/logs/errors?limit=${limit}`);
    return response.json();
  },

  // Статистика по логам
  getLogsStats: async (): Promise<{
    total_logs: number;
    error_count: number;
    warning_count: number;
    logs_by_service: Array<{ service: string; count: number }>;
    recent_errors: SystemLog[];
  }> => {
    const response = await api.get('/admin/logs/stats');
    return response.json();
  },

  // ==================== СИСТЕМА ====================
  
  // Настройки платформы
  getPlatformSettings: async (): Promise<{
    maintenance_mode: boolean;
    max_bots_per_user: number;
    subscription_plans: Array<{
      name: string;
      price: number;
      features: string[];
      limits: Record<string, number>;
    }>;
    email_settings: {
      smtp_enabled: boolean;
      notifications_enabled: boolean;
    };
    telegram_settings: {
      webhook_url: string;
      bot_token_validation: boolean;
    };
  }> => {
    const response = await api.get('/admin/settings');
    return response.json();
  },

  // Обновить настройки
  updatePlatformSettings: async (settings: any): Promise<void> => {
    await api.patch('/admin/settings', settings);
  },

  // Резервное копирование
  createBackup: async (): Promise<{ backup_id: string; status: string }> => {
    const response = await api.post('/admin/backup');
    return response.json();
  },

  // Список резервных копий
  getBackups: async (): Promise<Array<{
    id: string;
    created_at: string;
    size: number;
    status: string;
    download_url?: string;
  }>> => {
    const response = await api.get('/admin/backups');
    return response.json();
  },

  // ==================== УВЕДОМЛЕНИЯ ====================
  
  // Отправить системное уведомление
  sendSystemNotification: async (
    title: string,
    message: string,
    target: 'all' | 'admins' | 'users' | number[] = 'all'
  ): Promise<void> => {
    await api.post('/admin/notifications', {
      title,
      message,
      target
    });
  },

  // ==================== СТАТИСТИКА РЕАЛЬНОГО ВРЕМЕНИ ====================
  
  // Live статистика
  getLiveStats: async (): Promise<{
    online_users: number;
    active_bots: number;
    current_load: number;
    requests_per_minute: number;
    errors_per_minute: number;
    database_connections: number;
  }> => {
    const response = await api.get('/admin/live-stats');
    return response.json();
  },

  // WebSocket для live обновлений (если понадобится)
  subscribeToLiveUpdates: (callback: (data: any) => void) => {
    // Здесь можно подключить WebSocket для real-time обновлений
    // const ws = new WebSocket(`${API_CONFIG.WS_URL}/admin/live`);
    // ws.onmessage = (event) => callback(JSON.parse(event.data));
    // return ws;
  }
};

export default adminApi; 