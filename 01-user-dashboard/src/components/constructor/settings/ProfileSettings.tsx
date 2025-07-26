'use client'

import React from 'react'
import { ConstructorIcon } from '../icons'

interface ProfileSettingsProps {
  showAvatar?: boolean
  showName?: boolean
  showEmail?: boolean
  showPhone?: boolean
  showOrderHistory?: boolean
  allowEdit?: boolean
  onShowAvatarChange?: (show: boolean) => void
  onShowNameChange?: (show: boolean) => void
  onShowEmailChange?: (show: boolean) => void
  onShowPhoneChange?: (show: boolean) => void
  onShowOrderHistoryChange?: (show: boolean) => void
  onAllowEditChange?: (allow: boolean) => void
}

export default function ProfileSettings({
  showAvatar = true,
  showName = true,
  showEmail = false,
  showPhone = true,
  showOrderHistory = true,
  allowEdit = true,
  onShowAvatarChange,
  onShowNameChange,
  onShowEmailChange,
  onShowPhoneChange,
  onShowOrderHistoryChange,
  onAllowEditChange
}: ProfileSettingsProps) {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* 👤 ЗАГОЛОВОК */}
      <div className="p-6 border-b border-gray-200/80 bg-gradient-to-b from-white to-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-pink-500/20">
            <span className="text-white text-lg">👤</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Профиль пользователя</h3>
            <p className="text-sm text-gray-500">Настройка отображения профиля</p>
          </div>
        </div>
      </div>

      {/* 📝 КОНТЕНТ */}
      <div className="flex-1 overflow-y-auto">
        {/* ОТОБРАЖАЕМЫЕ ПОЛЯ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Отображаемые поля
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Аватар пользователя</span>
                <p className="text-sm text-gray-500">Фото профиля</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAvatar}
                  onChange={(e) => onShowAvatarChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Имя пользователя</span>
                <p className="text-sm text-gray-500">Отображаемое имя</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showName}
                  onChange={(e) => onShowNameChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Email адрес</span>
                <p className="text-sm text-gray-500">Электронная почта</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showEmail}
                  onChange={(e) => onShowEmailChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Номер телефона</span>
                <p className="text-sm text-gray-500">Контактный телефон</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPhone}
                  onChange={(e) => onShowPhoneChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">История заказов</span>
                <p className="text-sm text-gray-500">Список предыдущих покупок</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showOrderHistory}
                  onChange={(e) => onShowOrderHistoryChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* РАЗРЕШЕНИЯ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Разрешения
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Редактирование профиля</span>
                <p className="text-sm text-gray-500">Разрешить пользователю изменять данные</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowEdit}
                  onChange={(e) => onAllowEditChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* ПРЕВЬЮ */}
        <div className="p-6 bg-gray-50/50">
          <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
            <span className="text-pink-500">👁️</span>
            Предварительный просмотр
          </h5>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Аватар</span>
                <span className={showAvatar ? 'text-green-600' : 'text-gray-400'}>
                  {showAvatar ? '✓ Включен' : '✗ Отключен'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Имя</span>
                <span className={showName ? 'text-green-600' : 'text-gray-400'}>
                  {showName ? '✓ Включено' : '✗ Отключено'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Email</span>
                <span className={showEmail ? 'text-green-600' : 'text-gray-400'}>
                  {showEmail ? '✓ Включен' : '✗ Отключен'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Телефон</span>
                <span className={showPhone ? 'text-green-600' : 'text-gray-400'}>
                  {showPhone ? '✓ Включен' : '✗ Отключен'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">История заказов</span>
                <span className={showOrderHistory ? 'text-green-600' : 'text-gray-400'}>
                  {showOrderHistory ? '✓ Включена' : '✗ Отключена'}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Редактирование</span>
                  <span className={allowEdit ? 'text-green-600' : 'text-gray-400'}>
                    {allowEdit ? '✓ Разрешено' : '✗ Запрещено'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 