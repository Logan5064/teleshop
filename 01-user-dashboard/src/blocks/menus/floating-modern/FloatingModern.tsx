'use client'

/**
 * ✨ FLOATING MODERN MENU - Современное парящее меню
 * ТОЧНАЯ КОПИЯ из playground с адаптацией под конструктор
 */

import React, { useState } from 'react'
import { BaseBlockProps } from '../../types'

// Импортируем ТОЧНО те же иконки что в playground
import { 
  HomeIcon, 
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  BuildingStorefrontIcon,
  ArchiveBoxIcon,
  PhoneIcon,
  GiftIcon
} from '@heroicons/react/24/outline'

// Иконки - ТОЧНО как в playground
const InterfaceIcons = {
  Home: ({ size = 24 }: { size?: number }) => <HomeIcon style={{ width: size, height: size }} />,
  Search: ({ size = 24 }: { size?: number }) => <MagnifyingGlassIcon style={{ width: size, height: size }} />,
  Basket: ({ size = 24 }: { size?: number }) => <ShoppingCartIcon style={{ width: size, height: size }} />,
  Star: ({ size = 24 }: { size?: number }) => <HeartIcon style={{ width: size, height: size }} />,
  User: ({ size = 24 }: { size?: number }) => <UserIcon style={{ width: size, height: size }} />,
  Shop: ({ size = 24 }: { size?: number }) => <BuildingStorefrontIcon style={{ width: size, height: size }} />,
  Orders: ({ size = 24 }: { size?: number }) => <ArchiveBoxIcon style={{ width: size, height: size }} />,
  Phone: ({ size = 24 }: { size?: number }) => <PhoneIcon style={{ width: size, height: size }} />,
  Gift: ({ size = 24 }: { size?: number }) => <GiftIcon style={{ width: size, height: size }} />
}

export interface FloatingModernData {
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

export interface FloatingModernProps extends BaseBlockProps {
  data: FloatingModernData
  onItemSelected: (index: number) => void
}

export const FloatingModern: React.FC<FloatingModernProps> = ({ 
  data, 
  onItemSelected,
  className = '',
  style = {}
}) => {
  const [activeItem, setActiveItem] = useState(data.selectedIndex || 0)
  
  // Маппинг иконок
  const iconMapping: Record<string, any> = {
    '🏠': InterfaceIcons.Home,
    '🔍': InterfaceIcons.Search,
    '🛒': InterfaceIcons.Basket,
    '❤️': InterfaceIcons.Star,
    '👤': InterfaceIcons.User,
    '🏪': InterfaceIcons.Shop,
    '📦': InterfaceIcons.Orders,
    '📞': InterfaceIcons.Phone,
    '🎁': InterfaceIcons.Gift,
    'home': InterfaceIcons.Home,
    'search': InterfaceIcons.Search,
    'cart': InterfaceIcons.Basket,
    'favorites': InterfaceIcons.Star,
    'profile': InterfaceIcons.User
  }

  // Цвета для пунктов меню
  const colorMapping: Record<string, string> = {
    'home': '#6366F1',
    'search': '#8B5CF6', 
    'cart': '#EC4899',
    'favorites': '#F59E0B',
    'profile': '#10B981',
    'catalog': '#3B82F6',
    'orders': '#06B6D4',
    'contacts': '#84CC16'
  }

  // Используем динамические элементы из props
  const menuItems = data.items.map(item => ({
    id: item.id,
    label: item.title,
    icon: iconMapping[item.icon] || InterfaceIcons.Home,
    color: colorMapping[item.id] || '#6366F1',
    badge: item.badge
  }))

  const handleItemClick = (itemIndex: number) => {
    setActiveItem(itemIndex)
    onItemSelected(itemIndex)
  }

  // Определяем темную тему (упрощенно для конструктора)
  const isDarkMode = false // В конструкторе пока светлая тема

  return (
    <div className={className} style={{...style, backgroundColor: 'transparent', background: 'transparent'}}>
      {/* ТОЧНО КАК FloatingWave */}
      <div style={{
        position: 'relative',
        margin: '16px', // Отступы для парящего эффекта
        width: 'calc(100% - 32px)',
        height: '70px',
        background: isDarkMode 
          ? 'linear-gradient(135deg, rgba(30,30,30,0.95) 0%, rgba(45,45,45,0.98) 100%)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.98) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '35px',
        padding: '0 16px',
        boxShadow: isDarkMode
          ? '0 8px 25px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 8px 25px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8)',
        border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        overflow: 'hidden',
        pointerEvents: 'auto'
      }}>
        {menuItems.map((item, index) => {
          const isActive = activeItem === index
          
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
              {/* Icon - ТОЧНО как в playground */}
              <div style={{
                fontSize: '24px',
                color: isActive ? item.color : (isDarkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'),
                transition: 'all 0.3s ease',
                filter: isActive ? `drop-shadow(0 2px 6px ${item.color}40)` : 'none'
              }}>
                <item.icon size={24} />
              </div>
              
              {/* Label - ТОЧНО как в playground */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? item.color : (isDarkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'),
                textAlign: 'center',
                lineHeight: 1,
                textShadow: isActive ? `0 1px 2px ${item.color}40` : 'none',
                transition: 'all 0.3s ease'
              }}>
                {item.label}
              </span>

              {/* Badge - ТОЧНО как в playground */}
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