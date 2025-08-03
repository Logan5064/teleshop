'use client'

/**
 * ✨ FLOATING MODERN MENU - Современное парящее меню 
 * Градиенты + blur эффекты с идеальными пропорциями Wave Menu
 */

import React, { useState } from 'react'
import { 
  TelegramColors,
  Shadows,
  Spacing,
  Transitions
} from '../../../../lib/teleshop-design-system'
import { useScreenSize } from '../../../telegram'
import { BaseMenuProps } from './types'
import {
  HomeIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  DevicePhoneMobileIcon,
  BuildingStorefrontIcon,
  ArchiveBoxIcon,
  PhoneIcon
} from '@heroicons/react/24/outline'

// Иконки для конструктора
const iconMap: Record<string, React.ReactNode> = {
  home: <HomeIcon className="w-6 h-6" />,
  search: <MagnifyingGlassIcon className="w-6 h-6" />, 
  favorites: <HeartIcon className="w-6 h-6" />,
  cart: <ShoppingCartIcon className="w-6 h-6" />,
  profile: <UserIcon className="w-6 h-6" />,
  catalog: <DevicePhoneMobileIcon className="w-6 h-6" />,
  shop: <BuildingStorefrontIcon className="w-6 h-6" />,
  orders: <ArchiveBoxIcon className="w-6 h-6" />,
  contacts: <PhoneIcon className="w-6 h-6" />
}

interface FloatingModernData {
  items: Array<{
    id: string
    title: string
    icon: string | React.ReactNode
    badge?: number
  }>
  selectedIndex: number
  primaryColor?: string
  backgroundColor?: string
}

interface FloatingModernProps extends BaseMenuProps {
  data: FloatingModernData
}

export const FloatingModern: React.FC<FloatingModernProps> = ({
  items,
  selectedIndex,
  onItemSelected,
  className = '',
  style = {},
  data
}) => {
  const { screenWidth } = useScreenSize()
  const [activeItem, setActiveItem] = useState(data?.selectedIndex || 0)
  
  // Используем данные из data или fallback на props
  const menuItems = data?.items || items || []
  
  const handleItemClick = (index: number) => {
    setActiveItem(index)
    onItemSelected(index)
  }

  // Определяем тему (темная/светлая)
  const isDarkMode = false // В конструкторе используем светлую тему

  // Цвета темы
  const themeColors = {
    background: TelegramColors.background,
    primary: data?.primaryColor || TelegramColors.button,
    hint: TelegramColors.hint
  }

  return (
    <div style={{ 
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif',
      ...style
    }}
    className={className}>
      {/* Floating Modern Menu - Wave Menu пропорции */}
      <div style={{
        height: '70px',
        maxWidth: '400px',
        width: '90%',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.98) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '35px',
        padding: '0 16px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8)',
        border: '1px solid rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        position: 'relative',
        margin: '0 auto'
      }}>
        {menuItems.map((item, index) => {
          const isActive = activeItem === index
          
          // Получаем иконку
          let displayIcon: React.ReactNode
          if (React.isValidElement(item.icon)) {
            displayIcon = item.icon
          } else if (typeof item.icon === 'string') {
            displayIcon = iconMap[item.icon] || iconMap.home
          } else {
            displayIcon = iconMap.home
          }
          
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(index)}
              style={{
                padding: '12px',
                minWidth: '50px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                gap: '4px'
              }}
            >
              {/* Icon - Wave Menu стиль */}
              <div style={{
                fontSize: '24px',
                color: isActive ? themeColors.primary : 'rgba(0,0,0,0.6)',
                transition: 'all 0.3s ease',
                filter: isActive ? `drop-shadow(0 2px 6px ${themeColors.primary}40)` : 'none'
              }}>
                {displayIcon}
              </div>
              
              {/* Label - Wave Menu стиль */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? themeColors.primary : 'rgba(0,0,0,0.6)',
                textAlign: 'center',
                lineHeight: 1,
                textShadow: isActive ? `0 1px 2px ${themeColors.primary}40` : 'none',
                transition: 'all 0.3s ease'
              }}>
                {item.title}
              </span>

              {/* Badge - Wave Menu стиль */}
              {item.badge && (
                <div style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  background: '#EF4444',
                  color: '#FFFFFF',
                  borderRadius: '8px',
                  minWidth: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: '600',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                  {item.badge > 9 ? '9+' : item.badge}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default FloatingModern