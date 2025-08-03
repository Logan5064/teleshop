'use client'

import React from 'react'
import { ConstructorIcon } from '../icons'

// Типы вкладок для правой панели
export type SettingsTabType = 'structure' | 'settings' | 'inline-settings' | 'product-card' | 'cart' | 'profile' | 'checkout' | 'categories' | 'menu'

interface ActionPanelProps {
  activeTab: SettingsTabType
  onTabChange: (tab: SettingsTabType) => void
}

export default function ActionPanel({
  activeTab,
  onTabChange
}: ActionPanelProps) {
  const tabButtons = [
    {
      id: 'structure' as SettingsTabType,
      title: 'Структура',
      shortTitle: 'Структура',
      icon: 'blocks-panel',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'settings' as SettingsTabType,
      title: 'Настройки блока',
      shortTitle: 'Блок',
      icon: 'settings',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'inline-settings' as SettingsTabType,
      title: 'Инлайн настройки',
      shortTitle: 'Инлайн',
      icon: 'settings',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      id: 'product-card' as SettingsTabType,
      title: 'Страница товара',
      shortTitle: 'Товар',
      icon: 'product-card',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'cart' as SettingsTabType,
      title: 'Корзина',
      shortTitle: 'Корзина',
      icon: 'cart',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'profile' as SettingsTabType,
      title: 'Профиль пользователя',
      shortTitle: 'Профиль',
      icon: 'profile',
      color: 'from-pink-500 to-pink-600'
    },
    {
      id: 'checkout' as SettingsTabType,
      title: 'Оформление заказа',
      shortTitle: 'Заказ',
      icon: 'checkout',
      color: 'from-red-500 to-red-600'
    },
    {
      id: 'categories' as SettingsTabType,
      title: 'Категории',
      shortTitle: 'Категории',
      icon: 'categories',
      color: 'from-teal-500 to-teal-600'
    },
    {
      id: 'menu' as SettingsTabType,
      title: 'Меню навигации',
      shortTitle: 'Меню',
      icon: 'menu',
      color: 'from-violet-500 to-violet-600'
    }
  ]

  return (
    <div className="w-24 bg-white border-r border-gray-200/80 flex flex-col shadow-xl">
      {/* ✨ ПЕРЕКЛЮЧАТЕЛИ ВКЛАДОК - ЦЕНТРИРОВАНЫ ВЕРТИКАЛЬНО */}
      <div className="flex-1 p-2 space-y-2 bg-gray-50/30 overflow-y-auto flex flex-col justify-center">
        {tabButtons.map((tab) => {
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`group w-full h-16 border rounded-xl transition-all duration-200 flex flex-col items-center justify-center gap-1 ${
                isActive
                  ? 'bg-white border-blue-500/50 shadow-md ring-2 ring-blue-500/20'
                  : 'bg-white hover:bg-gray-50 border-gray-200/50 hover:border-gray-300 shadow-sm hover:shadow-md hover:-translate-y-0.5'
              }`}
              title={tab.title}
            >
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center shadow-sm transition-all duration-200 ${
                isActive
                  ? `bg-gradient-to-br ${tab.color} shadow-md ring-1 ring-blue-500/20`
                  : `bg-gradient-to-br ${tab.color} group-hover:shadow-md`
              }`}>
                <ConstructorIcon name={tab.icon as any} className="text-white" size="xs" />
              </div>
              <span className={`text-xs font-medium transition-colors leading-tight text-center px-1 max-w-full ${
                isActive
                  ? 'text-blue-600'
                  : 'text-gray-600 group-hover:text-gray-900'
              }`}>
                {tab.shortTitle}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
} 