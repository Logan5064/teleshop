import axios from 'axios'
import { logger } from '@/lib/logger'

// 🔧 ИСПРАВЛЕНИЕ CORS: используем Next.js API routes вместо прямых запросов к Backend ✅
const api = axios.create({
  baseURL: '', // Относительные URL - через Next.js API proxy
  withCredentials: true, // Включаем cookies для авторизации
  headers: {
    'Content-Type': 'application/json',
  },
})

// Добавляем интерцептор для логирования
api.interceptors.request.use((config) => {
  logger.apiRequest(config.url || '', config.method || '', 'ConstructorService')
  return config
})

// Добавляем интерцептор для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    logger.apiError('Request failed', error.response?.data || error.message, 'ConstructorService')
    if (error.response?.status === 401) {
      logger.info('401 error - session expired, middleware will handle redirect', undefined, 'ConstructorService')
    }
    return Promise.reject(error)
  }
)

export interface Design {
  id: number
  shop_id: number
  user_id: number
  theme_name: string
  primary_color: string
  secondary_color: string
  font_family: string
  blocks_data: any[]
  bottom_menu?: any
  is_active: boolean
  name: string
  description: string
  is_template: boolean
  page_settings?: any  // Настройки страниц ✅
  created_at: string
  updated_at: string
}

export interface CreateDesignRequest {
  shop_id: number
  theme_name: string
  primary_color: string
  secondary_color: string
  font_family: string
  blocks_data: any[]
  bottom_menu?: any
  is_active: boolean
  name: string
  description: string
  is_template: boolean
  page_settings?: any  // Настройки страниц ✅
}

export const constructorApi = {
  // Получить дизайны для бота - через Next.js API proxy ✅
  getDesigns: async (shopId: number): Promise<Design[]> => {
    const response = await api.get<Design[]>(`/api/constructor/designs?shop_id=${shopId}`)
    return response.data
  },

  // Получить дизайны для конкретного магазина - NEW ✅
  getShopDesigns: async (shopId: number): Promise<Design[]> => {
    const response = await api.get<any>(`/api/test/designs/shop/${shopId}`)
    return response.data.designs || []
  },

  // Создать новый дизайн - через Next.js API proxy ✅  
  createDesign: async (designData: CreateDesignRequest): Promise<Design> => {
    const response = await api.post<Design>('/api/secure/constructor/designs', designData)
    return response.data
  },

  // Обновить дизайн - через Next.js API proxy ✅
  updateDesign: async (id: number, designData: Partial<CreateDesignRequest>): Promise<Design> => {
    const response = await api.put<Design>(`/api/secure/constructor/designs/${id}`, designData)
    return response.data
  },

  // Удалить дизайн - через Next.js API proxy ✅
  deleteDesign: async (id: number): Promise<void> => {
    await api.delete(`/api/secure/constructor/designs/${id}`)
  },

  // Дублировать дизайн - NEW ✅
  duplicateDesign: async (id: number): Promise<Design> => {
    const response = await api.post<Design>(`/api/secure/constructor/designs/${id}/duplicate`)
    return response.data
  }
} 