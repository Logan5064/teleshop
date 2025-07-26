'use client'

/**
 * ✨ ANIMATED MENU - Анимированное меню (НОВАЯ СТРУКТУРА)
 * С пульсирующими элементами точно как _pulseAnimation в Flutter
 */

import React, { useEffect, useState } from 'react'
import { BaseBlockProps } from '../../shared/types'
import { 
  TelegramColors,
  BorderRadius,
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

export interface AnimatedMenuData {
  items?: MenuItem[]
  selectedIndex?: number
  animation?: number
  backgroundColor?: string
  selectedColor?: string
  primaryColor?: string  // Для совместимости с PreviewPanel
}

export interface AnimatedMenuProps extends BaseBlockProps {
  data: AnimatedMenuData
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

export const AnimatedMenu: React.FC<AnimatedMenuProps> = ({
  data = {},
  className = '',
  style = {},
  onTap,
  onItemSelected
}) => {
  const { screenWidth } = useScreenSize()
  const [pulseValue, setPulseValue] = useState(0.9)
  const [pulseDirection, setPulseDirection] = useState(1)
  
  const {
    items = [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'favorites', badge: 3 },
      { id: 'cart', title: 'Корзина', icon: 'cart', badge: 1 },
      { id: 'profile', title: 'Профиль', icon: 'profile' }
    ],
    selectedIndex = 0,
    animation = 0,
    backgroundColor = '#FFFFFF',
    selectedColor = '#673AB7'
  } = data

  // Пульсирующая анимация ТОЧНО как в Flutter:
  // _pulseAnimation = Tween<double>(begin: 0.9, end: 1.1).animate(_pulseController);
  // _pulseController.repeat(reverse: true);
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseValue(prev => {
        const newValue = prev + (pulseDirection * 0.008) // Плавный переход
        
        // Реверс направления как в Flutter .repeat(reverse: true)
        if (newValue >= 1.1) {
          setPulseDirection(-1)
          return 1.1
        }
        if (newValue <= 0.9) {
          setPulseDirection(1)
          return 0.9
        }
        return newValue
      })
    }, 16) // ~60fps
    
    return () => clearInterval(interval)
  }, [pulseDirection])

  // Стили ТОЧНО как в Flutter AnimatedMenu
  const getMenuStyle = (): React.CSSProperties => ({
    height: '70px',
    background: backgroundColor,          // Colors.white
    borderRadius: '35px',
    border: `1px solid #D1D5DB`,    // Colors.grey[300] - точный цвет из Flutter
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly', // MainAxisAlignment.spaceEvenly
    padding: '0 16px',
    position: 'relative',
    overflow: 'hidden',
    maxWidth: screenWidth > 480 ? '400px' : '90%',
    margin: '8px auto',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)', // Мягкая тень
    ...style
  })

  const getItemStyle = (index: number, isSelected: boolean): React.CSSProperties => {
    // ТОЧНАЯ копия Transform.scale из Flutter:
    // Transform.scale(scale: isSelected ? animation.value : 1.0)
    const scale = isSelected ? pulseValue : 1.0
    
    return {
      padding: '12px',           // EdgeInsets.all(12)
      borderRadius: '50%',       // shape: BoxShape.circle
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
        ? `${selectedColor}1A`   // Colors.deepPurple.withOpacity(0.1)
        : 'transparent',
      // ТОЧНАЯ копия Transform.scale с пульсацией
      transform: `scale(${scale})`,
      zIndex: isSelected ? 10 : 1
    }
  }

  const getIconStyle = (isSelected: boolean): React.CSSProperties => ({
    fontSize: '24px',            // size: 24
    // ТОЧНЫЕ цвета из Flutter:
    color: isSelected ? selectedColor : '#666666', // Colors.deepPurple : Colors.grey[600]
    transition: Transitions.colors,
    filter: isSelected 
      ? `drop-shadow(0 2px 6px ${selectedColor}50)` // Мягкая тень для выделения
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
      aria-label="Animated menu"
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

            {/* Бэдж с пульсирующей анимацией */}
            {item.badge && (
              <div
                style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  background: TelegramColors.destructive,
                  color: TelegramColors.buttonText,
                  borderRadius: '10px',
                  minWidth: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 600,
                  boxShadow: '0 2px 6px rgba(255,59,48,0.4)',
                  zIndex: 20,
                  // Дополнительная CSS анимация для бэджа
                  animation: isSelected ? 'badgePulse 1.5s ease-in-out infinite' : 'none'
                }}
              >
                {item.badge > 99 ? '99+' : item.badge}
              </div>
            )}
          </div>
        )
      })}

      {/* CSS анимации для бэджа */}
      <style jsx>{`
        @keyframes badgePulse {
          0%, 100% { 
            transform: scale(1); 
          }
          50% { 
            transform: scale(1.1); 
          }
        }
      `}</style>
    </div>
  )
} 