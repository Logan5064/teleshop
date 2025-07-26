'use client'

/**
 * 💎 GLOW MENU - Меню с подсветкой (НОВАЯ СТРУКТУРА)
 * Яркое свечение и киберпанк стиль точно как в Flutter
 */

import React, { useEffect, useState } from 'react'
import { BaseBlockProps } from '../../shared/types'
import { 
  TelegramColors,
  Shadows,
  Spacing,
  Transitions
} from '../../../lib/teleshop-design-system'
import {
  HomeIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  DevicePhoneMobileIcon,
  BuildingStorefrontIcon,
  ArchiveBoxIcon
} from '@heroicons/react/24/outline'
import { MenuItem } from '../floating-menu/FloatingMenu'

export interface GlowMenuData {
  items?: MenuItem[]
  selectedIndex?: number
  animation?: number
  glowColor?: string
  backgroundColor?: string
  primaryColor?: string  // Для совместимости с PreviewPanel
}

export interface GlowMenuProps extends BaseBlockProps {
  data: GlowMenuData
  onItemSelected?: (index: number) => void
}

// Хук для размера экрана
const useScreenSize = () => {
  const [screenWidth, setScreenWidth] = React.useState(390)
  
  React.useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth)
    }
    
    if (typeof window !== 'undefined') {
      setScreenWidth(window.innerWidth)
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])
  
  return { screenWidth }
}

// Иконки точно как в Flutter Icons
const iconMap: Record<string, React.ReactNode> = {
  home: <HomeIcon className="w-6 h-6" />,
  search: <MagnifyingGlassIcon className="w-6 h-6" />, 
  favorites: <HeartIcon className="w-6 h-6" />,
  cart: <ShoppingCartIcon className="w-6 h-6" />,
  profile: <UserIcon className="w-6 h-6" />,
  catalog: <DevicePhoneMobileIcon className="w-6 h-6" />,
  shop: <BuildingStorefrontIcon className="w-6 h-6" />,
  orders: <ArchiveBoxIcon className="w-6 h-6" />
}

export const GlowMenu: React.FC<GlowMenuProps> = ({
  data = {},
  className = '',
  style = {},
  onTap,
  onItemSelected
}) => {
  const { screenWidth } = useScreenSize()
  const [glowIntensity, setGlowIntensity] = useState(0.5)
  
  const {
    items = [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'favorites', badge: 7 },
      { id: 'cart', title: 'Корзина', icon: 'cart', badge: 2 },
      { id: 'profile', title: 'Профиль', icon: 'profile' }
    ],
    selectedIndex = 0,
    animation = 0,
    glowColor = '#00FFFF',
    backgroundColor = '#0D1B2A'
  } = data

  // Анимация пульсации свечения ТОЧНО как в Flutter:
  // final glowIntensity = 0.5 + (animation.value * 0.5);
  useEffect(() => {
    const interval = setInterval(() => {
      setGlowIntensity(prev => 0.5 + (Math.sin(Date.now() * 0.003) * 0.3))
    }, 16)
    
    return () => clearInterval(interval)
  }, [])

  // Стили ТОЧНО как в Flutter GlowMenu
  const getMenuStyle = (): React.CSSProperties => {
    return {
      height: '70px',
      background: backgroundColor,        // Color(0xFF0D1B2A) из Flutter - точный цвет!
      borderRadius: '35px',
      // ТОЧНАЯ копия boxShadow из Flutter:
      // BoxShadow(color: Colors.cyan.withOpacity(glowIntensity * 0.5), offset: Offset(0, 0), blurRadius: 25)
      boxShadow: `0 0 25px ${glowColor}${Math.round(glowIntensity * 0.5 * 255).toString(16).padStart(2, '0')}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-evenly', // MainAxisAlignment.spaceEvenly
      padding: '0 16px',
      position: 'relative',
      overflow: 'hidden',
      maxWidth: screenWidth > 480 ? '400px' : '90%',
      margin: '8px auto',
      border: `1px solid ${glowColor}4D`, // Киберпанк граница (30% opacity)
      ...style
    }
  }

  const getItemStyle = (index: number, isSelected: boolean): React.CSSProperties => ({
    padding: '12px',             // EdgeInsets.all(12)
    borderRadius: '50%',         // shape: BoxShape.circle
    cursor: 'pointer',
    transition: Transitions.all,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    minWidth: '44px',
    minHeight: '44px',
    // ТОЧНЫЕ цвета из Flutter:
    backgroundColor: isSelected 
      ? `${glowColor}33`    // Colors.cyan.withOpacity(0.2)
      : 'transparent',
    // ТОЧНАЯ копия boxShadow с динамической интенсивностью:
    // BoxShadow(color: Colors.cyan.withOpacity(glowIntensity), offset: Offset(0, 0), blurRadius: 15)
    boxShadow: isSelected 
      ? `0 0 15px ${glowColor}${Math.round(glowIntensity * 255).toString(16).padStart(2, '0')}`
      : 'none',
    border: isSelected 
      ? `1px solid ${glowColor}99` // Яркая циан граница (60% opacity)
      : '1px solid transparent'
  })

  const getIconStyle = (isSelected: boolean): React.CSSProperties => ({
    fontSize: '24px',            // size: 24
    // ТОЧНЫЕ цвета из Flutter:
    color: isSelected ? glowColor : '#999999', // Colors.cyan : Colors.grey[400]
    transition: Transitions.colors,
    // Сложные эффекты свечения как в Flutter
    filter: isSelected 
      ? `drop-shadow(0 0 8px ${glowColor}CC)`  // Яркое свечение (80% opacity)
      : 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))',   // Простая тень
    // textShadow с динамической интенсивностью
    textShadow: isSelected 
      ? `0 0 10px ${glowColor}${Math.round(glowIntensity * 255).toString(16).padStart(2, '0')}` 
      : 'none'
  })

  const handleItemClick = (index: number) => {
    onItemSelected?.(index)
    onTap?.()
  }

  return (
    <div 
      className={className}
      style={getMenuStyle()}
      role="navigation"
      aria-label="Glow menu"
    >
      {items.map((item, index) => {
        const isSelected = index === selectedIndex
        
        // Получаем иконку - либо кастомную, либо из карты
        let displayIcon: React.ReactNode
        if (React.isValidElement(item.icon)) {
          displayIcon = item.icon
        } else if (typeof item.icon === 'string') {
          displayIcon = iconMap[item.icon] || iconMap.home
        } else {
          displayIcon = iconMap.home // fallback
        }
        
        return (
          <div
            key={item.id}
            style={getItemStyle(index, isSelected)}
            onClick={() => handleItemClick(index)}
            role="button"
            tabIndex={0}
            aria-label={item.title}
            aria-pressed={isSelected}
          >
            <div style={getIconStyle(isSelected)}>
              {displayIcon}
            </div>

            {/* Бэдж с киберпанк эффектами */}
            {item.badge && (
              <div
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  // Киберпанк градиент для бэджа
                  background: `linear-gradient(135deg, #FF0080, #FF4060)`,
                  color: '#FFFFFF',
                  borderRadius: '10px',
                  minWidth: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: 600,
                  // Пульсирующее свечение бэджа
                  boxShadow: `0 0 15px rgba(255,0,128,0.8)`,
                  border: '1px solid rgba(255,0,128,0.6)',
                  zIndex: 20
                }}
              >
                {item.badge > 99 ? '99+' : item.badge}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
} 