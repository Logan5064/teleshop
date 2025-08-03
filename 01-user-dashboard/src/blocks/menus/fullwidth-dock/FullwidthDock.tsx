'use client'

/**
 * ⚫ FULLWIDTH DOCK MENU - Прижатое dock-меню
 * Полная ширина, стиль как macOS dock
 */

import React from 'react'
import { BaseBlockProps } from '../../shared/types'

export interface MenuItem {
  id: string
  title: string
  icon: string
  badge?: number
}

export interface FullwidthDockData {
  items?: MenuItem[]
  selectedIndex?: number
  primaryColor?: string
  backgroundColor?: string
  dockColor?: string
  hoverScale?: number
}

export interface FullwidthDockProps extends BaseBlockProps {
  data: FullwidthDockData
  onItemSelected?: (index: number) => void
}

export const FullwidthDock: React.FC<FullwidthDockProps> = ({
  data = {},
  className = '',
  style = {},
  onTap,
  onItemSelected
}) => {
  const {
    items = [
      { id: 'home', title: 'Главная', icon: '🏠' },
      { id: 'search', title: 'Поиск', icon: '🔍' },
      { id: 'favorites', title: 'Избранное', icon: '❤️' },
      { id: 'profile', title: 'Профиль', icon: '👤' }
    ],
    selectedIndex = 0,
    primaryColor = '#ffffff',
    backgroundColor = '#1F2937',
    dockColor = '#374151',
    hoverScale = 1.2
  } = data

  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

  const handleItemClick = (index: number) => {
    onItemSelected?.(index)
    onTap?.()
  }

  return (
    <div className={className} style={style}>
      {/* Прижатый dock контейнер */}
      <div
        style={{
          position: 'relative',
          bottom: 0,
          left: 0,
          right: 0,
          width: '100%',
          backgroundColor: backgroundColor,
          padding: '5px 16px 5px', // SSR размеры
          borderRadius: 0,
          overflow: 'hidden',
          boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.2)'
        }}
      >
        {/* Dock фон */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(180deg, ${dockColor} 0%, ${backgroundColor} 100%)`,
            opacity: 0.8,
            pointerEvents: 'none'
          }}
        />

        {/* Элементы dock */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
            height: '60px' // Фиксированная высота для dock эффекта
          }}
        >
          {items.map((item, index) => {
            const isSelected = index === selectedIndex
            const isHovered = hoveredIndex === index
            const scale = isHovered ? hoverScale : (isSelected ? 1.1 : 1)
            
            return (
              <div
                key={item.id}
                style={{
                  padding: '9px', // SSR размеры базовые
                  borderRadius: '16px',
                  background: isSelected 
                    ? 'rgba(255, 255, 255, 0.15)' 
                    : (isHovered ? 'rgba(255, 255, 255, 0.1)' : 'transparent'),
                  backdropFilter: (isSelected || isHovered) ? 'blur(10px)' : 'none',
                  color: primaryColor,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  flex: 1,
                  transform: `scale(${scale}) translateY(${isSelected ? '-4px' : '0'})`,
                  transformOrigin: 'bottom center'
                }}
                onClick={() => handleItemClick(index)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Иконка */}
                <div
                  style={{
                    fontSize: '21.6px', // SSR размеры
                    marginBottom: '3.6px', // SSR размеры
                    filter: isSelected 
                      ? 'drop-shadow(0 4px 8px rgba(255,255,255,0.3))' 
                      : (isHovered ? 'drop-shadow(0 2px 4px rgba(255,255,255,0.2))' : 'none'),
                    transition: 'filter 0.3s ease'
                  }}
                >
                  {item.icon}
                </div>

                {/* Название (только у активного и при hover) */}
                {(isSelected || isHovered) && (
                  <div
                    style={{
                      fontSize: '10.8px', // SSR размеры
                      fontWeight: 500,
                      textAlign: 'center',
                      opacity: isSelected ? 1 : 0.8,
                      transition: 'opacity 0.3s ease',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                    }}
                  >
                    {item.title}
                  </div>
                )}

                {/* Активный индикатор (точка внизу) */}
                {isSelected && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '2px',
                      left: '50%',
                      width: '4px',
                      height: '4px',
                      backgroundColor: primaryColor,
                      borderRadius: '50%',
                      transform: 'translateX(-50%)',
                      opacity: 0.8
                    }}
                  />
                )}

                {/* Badge */}
                {item.badge && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '0px',
                      right: '8px',
                      background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                      color: '#FFFFFF',
                      borderRadius: '10px',
                      minWidth: '16px',
                      height: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: '600',
                      boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)',
                      border: '1px solid ' + backgroundColor
                    }}
                  >
                    {item.badge > 99 ? '99+' : item.badge}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}