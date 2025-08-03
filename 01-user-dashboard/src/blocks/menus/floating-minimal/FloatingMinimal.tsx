'use client'

/**
 * ⚪ FLOATING MINIMAL MENU - Парящее минимальное меню
 * Размеры как в SSR, чистый минимальный дизайн
 */

import React from 'react'
import { BaseBlockProps } from '../../shared/types'

export interface MenuItem {
  id: string
  title: string
  icon: string
  badge?: number
}

export interface FloatingMinimalData {
  items?: MenuItem[]
  selectedIndex?: number
  primaryColor?: string
  backgroundColor?: string
  accentColor?: string
}

export interface FloatingMinimalProps extends BaseBlockProps {
  data: FloatingMinimalData
  onItemSelected?: (index: number) => void
}

export const FloatingMinimal: React.FC<FloatingMinimalProps> = ({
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
    primaryColor = '#1F2937',
    backgroundColor = '#F9FAFB',
    accentColor = '#3B82F6'
  } = data

  const handleItemClick = (index: number) => {
    onItemSelected?.(index)
    onTap?.()
  }

  return (
    <div className={className} style={style}>
      {/* 🌟 ПАРЯЩИЙ МИНИМАЛЬНЫЙ КОНТЕЙНЕР - КАК У FULLWIDTH! */}
      <div
        style={{
          position: 'relative',
          margin: '16px',
          width: 'calc(100% - 32px)',
          backgroundColor: backgroundColor,
          padding: '5px 16px 5px',
          borderRadius: '20px',
          boxShadow: `
            0 8px 32px rgba(0, 0, 0, 0.12),
            0 2px 8px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.1)
          `,
          border: '1px solid rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px) saturate(180%)',
          overflow: 'hidden',
          pointerEvents: 'auto',
          transform: 'translateZ(0)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          animation: 'minimalFloat 6s ease-in-out infinite'
        }}
      >
        {/* Элементы меню */}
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
                  borderRadius: '12px',
                  background: isSelected ? accentColor : 'transparent',
                  color: isSelected ? '#ffffff' : primaryColor,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  ':hover': {
                    transform: 'translateY(-2px) scale(1.05)',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                  },
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: '50px',
                  position: 'relative'
                }}
                onClick={() => handleItemClick(index)}
              >
                {/* Иконка */}
                <div
                  style={{
                    fontSize: '21.6px', // SSR размеры
                    marginBottom: '3.6px', // SSR размеры
                    opacity: isSelected ? 1 : 0.7,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  {item.icon}
                </div>

                {/* Название */}
                <div
                  style={{
                    fontSize: '10.8px', // SSR размеры
                    fontWeight: isSelected ? 600 : 500,
                    textAlign: 'center',
                    opacity: isSelected ? 1 : 0.6,
                    transition: 'all 0.2s ease'
                  }}
                >
                  {item.title}
                </div>

                {/* Активный индикатор - ОГРАНИЧЕН ГРАНИЦАМИ */}
                {isSelected && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '0px',
                      left: '50%',
                      width: '20px',
                      height: '2px',
                      backgroundColor: '#ffffff',
                      borderRadius: '1px',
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
                      right: '0px',
                      background: '#EF4444',
                      color: '#FFFFFF',
                      borderRadius: '10px',
                      minWidth: '16px',
                      height: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: '600',
                      border: '2px solid ' + backgroundColor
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

      <style jsx>{`
        @keyframes minimalFloat {
          0%, 100% { 
            transform: translateZ(0) translateY(0px); 
            box-shadow: 
              0 8px 32px rgba(0, 0, 0, 0.12),
              0 2px 8px rgba(0, 0, 0, 0.08);
          }
          50% { 
            transform: translateZ(0) translateY(-1px); 
            box-shadow: 
              0 10px 36px rgba(0, 0, 0, 0.15),
              0 3px 10px rgba(0, 0, 0, 0.1);
          }
        }
      `}</style>
    </div>
  )
}