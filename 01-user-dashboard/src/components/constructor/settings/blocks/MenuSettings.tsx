'use client'

/**
 * 🍔 НАСТРОЙКИ МЕНЮ - управление пунктами menu
 * Позволяет включать/выключать пункты меню и менять их порядок
 */

import React, { useState } from 'react'
import { motion, Reorder } from 'framer-motion'
import { 
  HomeIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  DevicePhoneMobileIcon,
  BuildingStorefrontIcon,
  PhoneIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline'
import { MenuItemModel } from '../../blocks/menus/types'

interface MenuSettingsProps {
  menuData: {
    items?: MenuItemModel[]
  }
  onUpdateMenu: (newData: { items: MenuItemModel[] }) => void
}

// Все возможные пункты меню
const AVAILABLE_MENU_ITEMS: MenuItemModel[] = [
  { id: 'home', title: 'Главная', icon: 'home' },
  { id: 'catalog', title: 'Каталог', icon: 'catalog' }, 
  { id: 'search', title: 'Поиск', icon: 'search' },
  { id: 'favorites', title: 'Избранное', icon: 'favorites' },
  { id: 'cart', title: 'Корзина', icon: 'cart' },
  { id: 'profile', title: 'Профиль', icon: 'profile' },
  { id: 'contacts', title: 'Контакты', icon: 'contacts' },
]

// Иконки для отображения
const iconMap: Record<string, React.ReactNode> = {
  home: <HomeIcon className="w-4 h-4" />,
  search: <MagnifyingGlassIcon className="w-4 h-4" />, 
  favorites: <HeartIcon className="w-4 h-4" />,
  cart: <ShoppingCartIcon className="w-4 h-4" />,
  profile: <UserIcon className="w-4 h-4" />,
  catalog: <DevicePhoneMobileIcon className="w-4 h-4" />,
  contacts: <PhoneIcon className="w-4 h-4" />
}

export default function MenuSettings({ menuData, onUpdateMenu }: MenuSettingsProps) {
  const currentItems = menuData.items || []
  
  // Определяем активные пункты
  const getActiveItems = () => {
    return currentItems.length > 0 ? currentItems : AVAILABLE_MENU_ITEMS.slice(0, 4)
  }
  
  const [activeItems, setActiveItems] = useState<MenuItemModel[]>(getActiveItems())

  // Обработчик включения/выключения пункта
  const toggleMenuItem = (itemId: string) => {
    const item = AVAILABLE_MENU_ITEMS.find(i => i.id === itemId)
    if (!item) return

    let newItems: MenuItemModel[]
    
    const isActive = activeItems.some(i => i.id === itemId)
    
    if (isActive) {
      // Убираем пункт
      newItems = activeItems.filter(i => i.id !== itemId)
    } else {
      // Добавляем пункт
      newItems = [...activeItems, item]
    }
    
    setActiveItems(newItems)
    onUpdateMenu({ items: newItems })
  }

  // Обработчик изменения порядка
  const handleReorder = (newOrder: MenuItemModel[]) => {
    setActiveItems(newOrder)
    onUpdateMenu({ items: newOrder })
  }

  const isItemActive = (itemId: string) => activeItems.some(i => i.id === itemId)

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Настройки меню</h3>
        <p className="text-sm text-gray-600">
          Выберите пункты для отображения в меню и измените их порядок
        </p>
      </div>

      {/* Доступные пункты меню */}
      <div>
        <h4 className="font-medium text-gray-900 mb-3">Доступные пункты</h4>
        <div className="space-y-2">
          {AVAILABLE_MENU_ITEMS.map((item) => {
            const isActive = isItemActive(item.id)
            
            return (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => toggleMenuItem(item.id)}
                className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                  isActive
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${
                    isActive 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {typeof item.icon === 'string' ? iconMap[item.icon] || iconMap.home : item.icon}
                  </div>
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-xs opacity-60">ID: {item.id}</div>
                  </div>
                </div>

                <div className={`flex items-center justify-center w-6 h-6 rounded-full ${
                  isActive 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {isActive ? (
                    <EyeIcon className="w-4 h-4" />
                  ) : (
                    <EyeSlashIcon className="w-4 h-4" />
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Активные пункты с drag & drop */}
      {activeItems.length > 0 && (
        <div>
          <h4 className="font-medium text-gray-900 mb-3">
            Порядок в меню ({activeItems.length} пунктов)
          </h4>
          
          <Reorder.Group
            axis="y"
            values={activeItems}
            onReorder={handleReorder}
            className="space-y-2"
          >
            {activeItems.map((item, index) => (
              <Reorder.Item
                key={item.id}
                value={item}
                className="cursor-grab active:cursor-grabbing"
              >
                <motion.div
                  layout
                  className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-green-500 text-white">
                    {typeof item.icon === 'string' ? iconMap[item.icon] || iconMap.home : item.icon}
                  </div>
                  
                  <div className="flex-1">
                    <div className="font-medium text-green-800">{item.title}</div>
                    <div className="text-xs text-green-600">Активен в меню</div>
                  </div>

                  <div className="text-green-600 text-xs">
                    ⋮⋮ Drag
                  </div>
                </motion.div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>
      )}

      {/* Информация */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5">
            💡
          </div>
          <div className="text-sm">
            <div className="font-medium text-blue-800 mb-1">Как использовать:</div>
            <ul className="text-blue-700 space-y-1">
              <li>• Нажмите на пункт чтобы включить/выключить</li>
              <li>• Перетаскивайте зеленые карточки для изменения порядка</li>
              <li>• Изменения применяются мгновенно</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
} 