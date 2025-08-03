import axios from 'axios'
import { logger } from '@/lib/logger'

// Unified API configuration
import { API_CONFIG } from '@/lib/config';
// Используем основной backend вместо webapp-bot сервиса для данных о ботах
const API_BASE_URL = API_CONFIG.BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Включаем cookies для авторизации
  headers: {
    'Content-Type': 'application/json',
  },
})

// Добавляем интерцептор для автоматического добавления токена
api.interceptors.request.use((config) => {
  logger.apiRequest(config.url || '', config.method || '')
  
  // СНАЧАЛА проверяем session_token из cookies (для обычных пользователей)
  const allCookies = document.cookie.split('; ').filter(c => c.length > 0)
  const sessionCookie = allCookies.find(row => row.startsWith('session_token='))
  logger.debug(`Session cookie check`, { found: !!sessionCookie, count: allCookies.length })
  
  const sessionToken = sessionCookie?.split('=')[1]
  
  if (sessionToken && sessionToken.length > 10) {
    // НЕ устанавливаем Cookie заголовок вручную - браузер сделает это автоматически через withCredentials
    logger.debug(`Using session token authentication`, { tokenLength: sessionToken.length })
    return config
  }
  
  // ТОЛЬКО если нет session_token, проверяем admin_token в localStorage
  const adminToken = localStorage.getItem('admin_token')
  
  // Очищаем некорректные admin_token (они должны начинаться с "admin_")
  if (adminToken && !adminToken.startsWith('admin_')) {
    logger.warn(`Removing invalid admin token format`)
    localStorage.removeItem('admin_token')
  } else if (adminToken && adminToken.startsWith('admin_')) {
    config.headers.Authorization = `Bearer ${adminToken}`
    logger.debug(`Using admin token authentication`)
    return config
  }

  // Если нет авторизации, логируем это
  logger.warn(`No valid authentication found`)
  return config
})

api.interceptors.response.use(
  (response) => {
    logger.apiResponse(response.config.url || '', response.status)
    return response
  },
  (error) => {
    const status = error.response?.status || 0
    const url = error.config?.url || ''
    logger.apiError(url, status, error.message)
    
    if (status === 401) {
      logger.warn(`Authentication failed for ${url}`, { status })
      // Можно добавить редирект на страницу логина
    }
    
    return Promise.reject(error)
  }
)

export interface Bot {
  id: number
  shop_name: string
  description?: string
  bot_token: string
  bot_username?: string
  is_active: boolean
  user_id: number
  created_at: string
  updated_at: string
  bot_settings?: any
}

export interface CreateBotRequest {
  bot_token: string
  shop_name: string
  description?: string
  bot_username?: string
}

export const botsApi = {
  // Получить все боты пользователя
  getAll: async (): Promise<Bot[]> => {
    const response = await api.get<Bot[]>('/secure/bots')
    return response.data
  },

  // Создать нового бота
  create: async (botData: CreateBotRequest): Promise<Bot> => {
    const response = await api.post<Bot>('/secure/bots', botData)
    return response.data
  },

  // Получить бота по ID
  getById: async (id: number): Promise<Bot> => {
    const response = await api.get<Bot>(`/secure/bots/${id}`)
    return response.data
  },

  // Запустить бота
  start: async (id: number): Promise<{ message: string }> => {
    const response = await api.post<{ message: string }>(`/secure/bots/${id}/start`)
    return response.data
  },

  // Остановить бота
  stop: async (id: number): Promise<{ message: string }> => {
    const response = await api.post<{ message: string }>(`/secure/bots/${id}/stop`)
    return response.data
  },

  // Удалить бота
  delete: async (id: number): Promise<void> => {
    await api.delete(`/secure/bots/${id}`)
  },

  // Обновить бота
  update: async (id: number, botData: Partial<CreateBotRequest>): Promise<Bot> => {
    const response = await api.put<Bot>(`/secure/bots/${id}`, botData)
    return response.data
  }
} 
