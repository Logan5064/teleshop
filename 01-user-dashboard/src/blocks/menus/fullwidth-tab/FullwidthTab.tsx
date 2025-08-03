'use client'

/**
 * 📑 FULLWIDTH TAB MENU - Прижатое табовое меню
 * Полная ширина, классический tab-стиль
 */

import React from 'react'
import { BaseBlockProps } from '../../shared/types'

export interface MenuItem {
  id: string
  title: string
  icon: string
  badge?: number
}

export interface FullwidthTabData {
  items?: MenuItem[]
  selectedIndex?: number
  primaryColor?: string
  backgroundColor?: string
  activeColor?: string
  borderColor?: string
}

export interface FullwidthTabProps extends BaseBlockProps {
  data: FullwidthTabData
  onItemSelected?: (index: number) => void
}

export const FullwidthTab: React.FC<FullwidthTabProps> = ({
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
    primaryColor = '#64748B',
    backgroundColor = '#FFFFFF',
    activeColor = '#3B82F6',
    borderColor = '#E2E8F0'
  } = data

  const handleItemClick = (index: number) => {
    onItemSelected?.(index)
    onTap?.()
  }

  return (
    <div className={className} style={style}>
      {/* Прижатый контейнер с табами */}
      <div
        style={{
          position: 'relative',
          bottom: 0,
          left: 0,
          right: 0,
          width: '100%',
          backgroundColor: backgroundColor,
          padding: '5px 16px 5px', // SSR размеры
          borderTop: `1px solid ${borderColor}`,
          borderRadius: 0,
          overflow: 'hidden'
        }}
      >
        {/* Элементы табов */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1
          }}
        >
          {items.map((item, index) => {
            const isSelected = index === selectedIndex
            
            return (
              <div
                key={item.id}
                style={{
                  padding: '9px', // SSR размеры
                  borderRadius: '8px',
                  background: 'transparent',
                  color: isSelected ? activeColor : primaryColor,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  flex: 1,
                  position: 'relative',
                  borderTop: isSelected ? `2px solid ${activeColor}` : '2px solid transparent',
                  marginTop: isSelected ? '-5px' : '0' // Компенсируем border
                }}
                onClick={() => handleItemClick(index)}
              >
                {/* Иконка */}
                <div
                  style={{
                    fontSize: '21.6px', // SSR размеры
                    marginBottom: '3.6px', // SSR размеры
                    opacity: isSelected ? 1 : 0.6,
                    transform: isSelected ? 'scale(1.1)' : 'scale(1)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {item.icon}
                </div>

                {/* Название */}
                <div
                  style={{
                    fontSize: '10.8px', // SSR размеры
                    fontWeight: isSelected ? 600 : 400,
                    textAlign: 'center',
                    opacity: isSelected ? 1 : 0.7,
                    transition: 'all 0.2s ease'
                  }}
                >
                  {item.title}
                </div>

                {/* Активная подчеркивающая линия */}
                {isSelected && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '-5px',
                      left: '50%',
                      width: '24px',
                      height: '2px',
                      backgroundColor: activeColor,
                      borderRadius: '1px',
                      transform: 'translateX(-50%)'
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
                      background: '#EF4444',
                      color: '#FFFFFF',
                      borderRadius: '10px',
                      minWidth: '16px',
                      height: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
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
    </div>
  )
}