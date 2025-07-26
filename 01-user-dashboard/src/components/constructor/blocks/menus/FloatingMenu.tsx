'use client'

/**
 * 🎈 FLOATING MENU - Плавающее меню (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * Парящее в воздухе меню с многослойными тенями точно как в Flutter
 */

import React from 'react'
import { 
  TelegramColors,
  Shadows,
  BorderRadius,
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
  ArchiveBoxIcon
} from '@heroicons/react/24/outline'
import {
  HomeIcon as HomeIconSolid,
  MagnifyingGlassIcon as MagnifyingGlassIconSolid,
  HeartIcon as HeartIconSolid,
  ShoppingCartIcon as ShoppingCartIconSolid,
  UserIcon as UserIconSolid,
  DevicePhoneMobileIcon as DevicePhoneMobileIconSolid,
  BuildingStorefrontIcon as BuildingStorefrontIconSolid,
  ArchiveBoxIcon as ArchiveBoxIconSolid
} from '@heroicons/react/24/solid'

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

// Активные иконки (filled версии)
const activeIconMap: Record<string, React.ReactNode> = {
  home: <HomeIconSolid className="w-6 h-6" />,
  search: <MagnifyingGlassIconSolid className="w-6 h-6" />, 
  favorites: <HeartIconSolid className="w-6 h-6" />,
  cart: <ShoppingCartIconSolid className="w-6 h-6" />,
  profile: <UserIconSolid className="w-6 h-6" />,
  catalog: <DevicePhoneMobileIconSolid className="w-6 h-6" />,
  shop: <BuildingStorefrontIconSolid className="w-6 h-6" />,
  orders: <ArchiveBoxIconSolid className="w-6 h-6" />
}

export const FloatingMenu: React.FC<BaseMenuProps> = ({
  items,
  selectedIndex,
  onItemSelected,
  className = '',
  style = {}
}) => {
  const { screenWidth } = useScreenSize()

  // Стили ТОЧНО как в Flutter FloatingMenu
  const getMenuStyle = (): React.CSSProperties => ({
    height: '70px',
    background: '#FFFFFF',       // Colors.white
    borderRadius: '35px',        // BorderRadius.circular(35)
    // ТОЧНАЯ копия многослойных теней из Flutter:
    // BoxShadow(color: Colors.black.withOpacity(0.1), offset: Offset(0, 20), blurRadius: 40),
    // BoxShadow(color: Colors.black.withOpacity(0.05), offset: Offset(0, 10), blurRadius: 20),
    boxShadow: `
      0 20px 40px rgba(0, 0, 0, 0.1),
      0 10px 20px rgba(0, 0, 0, 0.05)
    `,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly', // mainAxisAlignment: MainAxisAlignment.spaceEvenly
    padding: '0 16px',
    position: 'relative',
    overflow: 'hidden',
    transition: Transitions.all,
    maxWidth: screenWidth > 480 ? '400px' : '90%',
    margin: '0 auto',
    ...style
  })

  const getItemStyle = (index: number, isSelected: boolean): React.CSSProperties => {
    return {
      padding: '12px',           // EdgeInsets.all(12)
      borderRadius: '50%',       // shape: BoxShape.circle
      cursor: 'pointer',
      transition: 'all 300ms ease', // Duration(milliseconds: 300)
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      minWidth: '44px',
      minHeight: '44px',
      // ТОЧНАЯ копия AnimatedContainer с conditional colors:
      backgroundColor: isSelected 
        ? '#673AB7'    // Colors.deepPurple (из Flutter)
        : 'transparent',
      // ТОЧНАЯ копия conditional boxShadow:
      // BoxShadow(color: Colors.deepPurple.withOpacity(0.3), offset: Offset(0, 8), blurRadius: 20)
      boxShadow: isSelected 
        ? `0 8px 20px rgba(103, 58, 183, 0.3)` 
        : 'none',
      transform: isSelected ? 'scale(1.05)' : 'scale(1)',
      zIndex: isSelected ? 10 : 1
    }
  }

  const getIconStyle = (isSelected: boolean): React.CSSProperties => ({
    // ТОЧНЫЕ цвета из Flutter:
    color: isSelected 
      ? '#FFFFFF'              // Colors.white
      : '#666666',             // Colors.grey[600]
    transition: Transitions.colors,
    filter: isSelected ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'none'
  })

  return (
    <div 
      className={className}
      style={getMenuStyle()}
      role="navigation"
      aria-label="Floating menu"
    >
      {items.map((item, index) => {
        const isSelected = index === selectedIndex
        
        // Получаем иконку - либо кастомную, либо из карты
        let displayIcon: React.ReactNode
        if (React.isValidElement(item.icon)) {
          displayIcon = item.icon
        } else if (typeof item.icon === 'string') {
          // Выбираем активную или обычную иконку как в Flutter (isSelected ? item.activeIcon : item.icon)
          displayIcon = isSelected 
            ? (item.activeIcon ? 
                (React.isValidElement(item.activeIcon) ? item.activeIcon : activeIconMap[item.activeIcon as string]) :
                activeIconMap[item.icon]
              )
            : iconMap[item.icon]
        } else {
          displayIcon = iconMap.home // fallback
        }
        
        return (
          <div
            key={item.id}
            style={getItemStyle(index, isSelected)}
            onClick={() => onItemSelected(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onItemSelected(index)
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={item.title}
            aria-pressed={isSelected}
          >
            {/* Иконка */}
            <div style={getIconStyle(isSelected)}>
              {displayIcon}
            </div>

            {/* Индикатор бэджа с плавающими эффектами */}
            {item.badge && (
              <div
                style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  background: TelegramColors.destructive,
                  color: TelegramColors.buttonText,
                  borderRadius: '10px',
                  minWidth: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 600,
                  // Многослойные тени для плавающего эффекта
                  boxShadow: `
                    0 4px 8px rgba(255,59,48,0.4),
                    0 2px 4px rgba(255,59,48,0.6)
                  `,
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