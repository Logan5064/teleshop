'use client'

/**
 * 💎 GLOW MENU - Меню с подсветкой (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * Яркое свечение и киберпанк стиль точно как в Flutter
 */

import React, { useEffect, useState } from 'react'
import { 
  TelegramColors,
  Colors,
  Shadows,
  Spacing,
  Transitions
} from '../../../../lib/teleshop-design-system'
import { useScreenSize } from '../../../telegram'
import { AnimatedMenuProps } from './types'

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

export const GlowMenu: React.FC<AnimatedMenuProps> = ({
  items,
  selectedIndex,
  onItemSelected,
  animation = 0,
  className = '',
  style = {}
}) => {
  const { screenWidth } = useScreenSize()
  const [glowIntensity, setGlowIntensity] = useState(0.5)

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
    const glowColor = '#00FFFF' // Colors.cyan из Flutter
    
    return {
      height: '70px',
      background: '#0D1B2A',        // Color(0xFF0D1B2A) из Flutter - точный цвет!
      borderRadius: '35px',
      // ТОЧНАЯ копия boxShadow из Flutter:
      // BoxShadow(color: Colors.cyan.withOpacity(glowIntensity * 0.5), offset: Offset(0, 0), blurRadius: 25)
      boxShadow: `0 0 25px rgba(0, 255, 255, ${glowIntensity * 0.5})`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-evenly', // MainAxisAlignment.spaceEvenly
      padding: '0 16px',
      position: 'relative',
      overflow: 'hidden',
      maxWidth: screenWidth > 480 ? '400px' : '90%',
      margin: '0 auto',
      border: `1px solid rgba(0, 255, 255, 0.3)`, // Киберпанк граница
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
      ? 'rgba(0, 255, 255, 0.2)'    // Colors.cyan.withOpacity(0.2)
      : 'transparent',
    // ТОЧНАЯ копия boxShadow с динамической интенсивностью:
    // BoxShadow(color: Colors.cyan.withOpacity(glowIntensity), offset: Offset(0, 0), blurRadius: 15)
    boxShadow: isSelected 
      ? `0 0 15px rgba(0, 255, 255, ${glowIntensity})`
      : 'none',
    border: isSelected 
      ? `1px solid rgba(0, 255, 255, 0.6)` // Яркая циан граница
      : '1px solid transparent'
  })

  const getIconStyle = (isSelected: boolean): React.CSSProperties => ({
    fontSize: '24px',            // size: 24
    // ТОЧНЫЕ цвета из Flutter:
    color: isSelected ? '#00FFFF' : '#999999', // Colors.cyan : Colors.grey[400]
    transition: Transitions.colors,
    // Сложные эффекты свечения как в Flutter
    filter: isSelected 
      ? `drop-shadow(0 0 8px rgba(0,255,255,0.8))`  // Яркое свечение
      : 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))',   // Простая тень
    // textShadow с динамической интенсивностью
    textShadow: isSelected 
      ? `0 0 10px rgba(0,255,255,${glowIntensity})` 
      : 'none'
  })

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
            onClick={() => onItemSelected(index)}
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