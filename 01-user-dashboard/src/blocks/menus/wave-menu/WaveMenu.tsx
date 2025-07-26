'use client'

/**
 * 🌊 WAVE MENU - Волновое меню (НОВАЯ СТРУКТУРА)
 * Меню с волновым эффектом при выборе элементов
 */

import React from 'react'
import { BaseBlockProps } from '../../shared/types'
import { MenuItem } from '../floating-menu/FloatingMenu'

export interface WaveMenuData {
  items?: MenuItem[]
  selectedIndex?: number
  waveColor?: string
  backgroundColor?: string
  primaryColor?: string  // Для совместимости с PreviewPanel
}

export interface WaveMenuProps extends BaseBlockProps {
  data: WaveMenuData
  onItemSelected?: (index: number) => void
}

// Простые иконки для демонстрации
const icons: Record<string, React.ReactNode> = {
  home: '🏠',
  search: '🔍', 
  heart: '❤️',
  cart: '🛒',
  user: '👤',
  star: '⭐',
  settings: '⚙️'
}

export const WaveMenu: React.FC<WaveMenuProps> = ({
  data = {},
  className = '',
  style = {},
  onTap,
  onItemSelected
}) => {
  const {
    items = [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'heart' },
      { id: 'profile', title: 'Профиль', icon: 'user' }
    ],
    selectedIndex = 0,
    waveColor = '#4F46E5',
    backgroundColor = '#F8FAFC'
  } = data

  const handleItemClick = (index: number) => {
    onItemSelected?.(index)
    onTap?.()
  }

  return (
    <div
      className={className}
      style={{
        margin: '8px 0',
        padding: '12px',
        backgroundColor: backgroundColor,
        borderRadius: '16px',
        position: 'relative',
        overflow: 'hidden',
        ...style
      }}
    >
      {/* Волновой эффект */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: `${(selectedIndex / Math.max(items.length - 1, 1)) * 100}%`,
          width: `${100 / items.length}%`,
          height: '4px',
          background: waveColor,
          borderRadius: '2px 2px 0 0',
          transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
          transform: 'translateX(-50%)'
        }}
      />
      
      {/* Элементы меню */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {items.map((item, index) => {
          const isSelected = index === selectedIndex
          
          return (
            <div
              key={item.id}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 8px',
                cursor: 'pointer',
                transition: 'all 300ms ease',
                transform: isSelected ? 'translateY(-2px)' : 'translateY(0)',
                opacity: isSelected ? 1 : 0.6
              }}
              onClick={() => handleItemClick(index)}
            >
              {/* Иконка */}
              <div style={{
                fontSize: '24px',
                filter: isSelected ? `drop-shadow(0 4px 8px ${waveColor}40)` : 'none',
                transition: 'filter 300ms ease'
              }}>
                {icons[item.icon] || icons.home}
              </div>

              {/* Название */}
              <span style={{
                fontSize: '12px',
                color: isSelected ? waveColor : '#64748B',
                fontWeight: isSelected ? '600' : '400',
                transition: 'all 300ms ease'
              }}>
                {item.title}
              </span>

              {/* Badge */}
              {item.badge && (
                <div
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: '#EF4444',
                    color: '#FFFFFF',
                    borderRadius: '10px',
                    minWidth: '18px',
                    height: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: '600'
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
  )
} 