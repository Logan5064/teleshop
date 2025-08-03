'use client'

/**
 * 🫧 FLOATING BUBBLE MENU - Парящее пузырьковое меню
 * Размеры как в SSR, стиль с пузырьками
 */

import React from 'react'
import { BaseBlockProps } from '../../shared/types'

export interface MenuItem {
  id: string
  title: string
  icon: string
  badge?: number
}

export interface FloatingBubbleData {
  items?: MenuItem[]
  selectedIndex?: number
  primaryColor?: string
  backgroundColor?: string
  bubbleColor?: string
}

export interface FloatingBubbleProps extends BaseBlockProps {
  data: FloatingBubbleData
  onItemSelected?: (index: number) => void
}

export const FloatingBubble: React.FC<FloatingBubbleProps> = ({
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
    backgroundColor = '#4F46E5',
    bubbleColor = '#6366F1'
  } = data

  const handleItemClick = (index: number) => {
    onItemSelected?.(index)
    onTap?.()
  }

  return (
    <div className={className} style={style}>
      {/* 🫧 ПАРЯЩИЙ ПУЗЫРЬКОВЫЙ КОНТЕЙНЕР - КАК У FULLWIDTH! */}
      <div
        style={{
          position: 'relative',
          margin: '16px',
          width: 'calc(100% - 32px)',
          backgroundColor: backgroundColor,
          padding: '5px 16px 5px',
          borderRadius: '24px',
          boxShadow: `
            0 16px 48px rgba(79, 70, 229, 0.4),
            0 6px 20px rgba(79, 70, 229, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.2)
          `,
          overflow: 'hidden',
          backdropFilter: 'blur(10px) saturate(120%)',
          pointerEvents: 'auto',
          transform: 'translateZ(0)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          animation: 'bubbleFloat 5s ease-in-out infinite'
        }}
      >
        {/* Пузырьковый фон */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 50%, ${bubbleColor}40 0%, transparent 30%),
              radial-gradient(circle at 80% 20%, ${bubbleColor}30 0%, transparent 40%),
              radial-gradient(circle at 40% 80%, ${bubbleColor}20 0%, transparent 50%)
            `,
            pointerEvents: 'none'
          }}
        />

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
                  borderRadius: '50%', // Круглые пузырьки
                  background: isSelected 
                    ? `linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))`
                    : 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(8px)',
                  border: isSelected ? '1px solid rgba(255,255,255,0.2)' : 'none',
                  color: primaryColor,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  ':hover': {
                    transform: 'translateY(-3px) scale(1.15)',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))',
                    boxShadow: '0 8px 24px rgba(79, 70, 229, 0.5)'
                  },
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: '50px',
                  transform: isSelected ? 'translateY(-2px) scale(1.05)' : 'translateY(0) scale(1)'
                }}
                onClick={() => handleItemClick(index)}
              >
                {/* Иконка */}
                <div
                  style={{
                    fontSize: '21.6px', // SSR размеры
                    marginBottom: '3.6px', // SSR размеры
                    filter: isSelected ? 'drop-shadow(0 4px 8px rgba(255,255,255,0.4))' : 'none',
                    transform: isSelected ? 'scale(1.1)' : 'scale(1)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {item.icon}
                </div>

                {/* Название */}
                <div
                  style={{
                    fontSize: '10.8px', // SSR размеры
                    fontWeight: 500,
                    textAlign: 'center',
                    opacity: isSelected ? 1 : 0.8,
                    textShadow: isSelected ? '0 1px 2px rgba(0,0,0,0.3)' : 'none'
                  }}
                >
                  {item.title}
                </div>

                {/* Badge */}
                {item.badge && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '0px',
                      right: '0px',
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
                      boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)'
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
        @keyframes bubbleFloat {
          0%, 100% { 
            transform: translateZ(0) translateY(0px) scale(1); 
            box-shadow: 
              0 16px 48px rgba(79, 70, 229, 0.4),
              0 6px 20px rgba(79, 70, 229, 0.3);
          }
          33% { 
            transform: translateZ(0) translateY(-3px) scale(1.02); 
            box-shadow: 
              0 20px 56px rgba(79, 70, 229, 0.5),
              0 8px 24px rgba(79, 70, 229, 0.4);
          }
          66% { 
            transform: translateZ(0) translateY(-1px) scale(0.98); 
            box-shadow: 
              0 18px 52px rgba(79, 70, 229, 0.45),
              0 7px 22px rgba(79, 70, 229, 0.35);
          }
        }
      `}</style>
    </div>
  )
}