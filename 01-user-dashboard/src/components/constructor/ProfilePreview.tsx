'use client'

import React from 'react'
import TelegramHeader from './TelegramHeader'

export interface UserProfile {
  id: string
  name: string
  email?: string
  phone?: string
  avatar?: string
  orders?: OrderHistory[]
}

export interface OrderHistory {
  id: string
  orderNumber: string
  date: string
  total: number
  status: 'completed' | 'pending' | 'cancelled'
}

interface ProfilePreviewProps {
  showAvatar: boolean
  showName: boolean
  showEmail: boolean
  showPhone: boolean
  showOrderHistory: boolean
  allowEdit: boolean
  profile?: UserProfile
  botName?: string // Добавляем название бота для шапки
}

export default function ProfilePreview({
  showAvatar,
  showName,
  showEmail,
  showPhone,
  showOrderHistory,
  allowEdit,
  profile
}: ProfilePreviewProps) {
  // Демо профиль если не передан
  const demoProfile: UserProfile = profile || {
    id: '1',
    name: 'Иван Петров',
    email: 'ivan@example.com',
    phone: '+7 (999) 123-45-67',
    avatar: '/api/placeholder/120/120',
    orders: [
      {
        id: '1',
        orderNumber: '#1234',
        date: '15.01.2024',
        total: 2590,
        status: 'completed'
      },
      {
        id: '2',
        orderNumber: '#1235',
        date: '20.01.2024',
        total: 1890,
        status: 'completed'
      },
      {
        id: '3',
        orderNumber: '#1236',
        date: '25.01.2024',
        total: 3200,
        status: 'pending'
      }
    ]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50'
      case 'pending':
        return 'text-yellow-600 bg-yellow-50'
      case 'cancelled':
        return 'text-red-600 bg-red-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Выполнен'
      case 'pending':
        return 'В обработке'
      case 'cancelled':
        return 'Отменен'
      default:
        return 'Неизвестно'
    }
  }

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="flex-1 overflow-y-auto">
        {/* Заголовок профиля */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-6">
          <div className="text-center">
            {showAvatar && (
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-white/20 backdrop-blur-sm border-4 border-white/30">
                {demoProfile.avatar ? (
                  <img 
                    src={demoProfile.avatar} 
                    alt={demoProfile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
              </div>
            )}
            {showName && (
              <h1 className="text-2xl font-bold mb-2">{demoProfile.name}</h1>
            )}
            <div className="flex items-center justify-center gap-2 text-white/80">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-sm">Пользователь</span>
            </div>
          </div>
        </div>

        {/* Основная информация */}
        <div className="p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Контактная информация</h2>
          
          {showEmail && (
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">Email</div>
                <div className="text-sm text-gray-600">{demoProfile.email}</div>
              </div>
              {allowEdit && (
                <button className="text-pink-600 hover:text-pink-700 p-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              )}
            </div>
          )}

          {showPhone && (
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">Телефон</div>
                <div className="text-sm text-gray-600">{demoProfile.phone}</div>
              </div>
              {allowEdit && (
                <button className="text-pink-600 hover:text-pink-700 p-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              )}
            </div>
          )}

          {/* История заказов */}
          {showOrderHistory && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">История заказов</h2>
              <div className="space-y-3">
                {demoProfile.orders?.slice(0, 3).map((order) => (
                  <div key={order.id} className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:shadow-sm transition-shadow">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-medium text-gray-900">Заказ {order.orderNumber}</div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(order.status)}`}>
                          {getStatusText(order.status)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{order.date}</span>
                        <span className="font-medium">{order.total.toLocaleString()} ₽</span>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600 p-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                ))}
                
                {(demoProfile.orders?.length || 0) > 3 && (
                  <button className="w-full p-3 text-pink-600 hover:text-pink-700 font-medium text-sm border border-pink-200 rounded-xl hover:bg-pink-50 transition-colors">
                    Показать все заказы ({demoProfile.orders?.length})
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Кнопки действий */}
          {allowEdit && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="space-y-3">
                <button className="w-full py-3 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors">
                  Редактировать профиль
                </button>
                <button className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                  Изменить пароль
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 