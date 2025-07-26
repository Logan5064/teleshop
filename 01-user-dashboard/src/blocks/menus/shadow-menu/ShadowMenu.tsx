'use client'

/**
 * 🌑 SHADOW MENU - Меню с тенями (НОВАЯ СТРУКТУРА)
 * Темное меню с глубокими тенями точно как в Flutter
 */

import React from 'react'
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

export interface ShadowMenuData {
  items?: MenuItem[]
  selectedIndex?: number
  backgroundColor?: string
  selectedColor?: string
  shadowColor?: string
  primaryColor?: string  // Для совместимости с PreviewPanel
}

export interface ShadowMenuProps extends BaseBlockProps {
  data: ShadowMenuData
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

export const ShadowMenu: React.FC<ShadowMenuProps> = ({
  data = {},
  className = '',
  style = {},
  onTap,
  onItemSelected
}) => {
  const { screenWidth } = useScreenSize()
  
  const {
    items = [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'favorites', badge: 5 },
      { id: 'cart', title: 'Корзина', icon: 'cart', badge: 3 },
      { id: 'profile', title: 'Профиль', icon: 'profile' }
    ],
    selectedIndex = 0,
    backgroundColor = '#000000',
    selectedColor = '#FFFFFF',
    shadowColor = '#000000'
  } = data

  // Стили ТОЧНО как в Flutter ShadowMenu
  const getMenuStyle = (): React.CSSProperties => ({
    height: '70px',
    background: backgroundColor,          // Colors.black из Flutter
    borderRadius: '35px',
    // ТОЧНАЯ копия boxShadow из Flutter:
    // BoxShadow(color: Colors.black.withOpacity(0.8), offset: Offset(0, 15), blurRadius: 30)
    boxShadow: `0 15px 30px ${shadowColor}CC`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly', // MainAxisAlignment.spaceEvenly
    padding: '0 16px',
    position: 'relative',
    overflow: 'hidden',
    maxWidth: screenWidth > 480 ? '400px' : '90%',
    margin: '8px auto',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    ...style
  })

  const getItemStyle = (index: number, isSelected: boolean): React.CSSProperties => ({
    padding: '12px',             // EdgeInsets.all(12)
    borderRadius: '50%',         // shape: BoxShape.circle
    cursor: 'pointer',
    transition: Transitions.all, // Flutter transition
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    minWidth: '44px',
    minHeight: '44px',
    // AnimatedContainer colors из Flutter:
    backgroundColor: isSelected 
      ? 'rgba(255, 255, 255, 0.2)'  // Colors.white.withOpacity(0.2)
      : 'transparent',
    // ТОЧНАЯ копия boxShadow из Flutter для выбранного элемента:
    // BoxShadow(color: Colors.white.withOpacity(0.3), offset: Offset(0, 0), blurRadius: 20)
    boxShadow: isSelected 
      ? `0 0 20px rgba(255, 255, 255, 0.3)` 
      : 'none',
    border: isSelected 
      ? '1px solid rgba(255, 255, 255, 0.3)'
      : '1px solid transparent'
  })

  const getIconStyle = (isSelected: boolean): React.CSSProperties => ({
    // ТОЧНЫЕ цвета из Flutter:
    color: isSelected ? selectedColor : '#999999', // Colors.white : Colors.grey[400]
    transition: Transitions.colors,
    // Сложный фильтер для имитации Flutter эффектов
    filter: isSelected 
      ? `drop-shadow(0 2px 4px rgba(0,0,0,0.8)) drop-shadow(0 0 8px rgba(255,255,255,0.5))`
      : 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))',
    // textShadow для дополнительного свечения
    textShadow: isSelected 
      ? '0 0 10px rgba(255,255,255,0.6)' 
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
      aria-label="Shadow menu"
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

            {/* Бэдж с улучшенным стилем для темной темы */}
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
                  // Специальные эффекты для темного меню
                  boxShadow: `0 0 12px rgba(255,59,48,0.8)`,
                  border: '1px solid rgba(255,59,48,0.6)',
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