'use client'

/**
 * 🌊 FLOATING WAVE MENU - Парящее волновое меню
 * Размеры как в SSR сервисе, но с отступами от краев
 */

import React from 'react'
import { BaseBlockProps } from '../../shared/types'

export interface MenuItem {
  id: string
  title: string
  icon: string
  badge?: number
}

export interface FloatingWaveData {
  items?: MenuItem[]
  selectedIndex?: number
  waveColor?: string
  backgroundColor?: string
  primaryColor?: string
}

export interface FloatingWaveProps extends BaseBlockProps {
  data: FloatingWaveData
  onItemSelected?: (index: number) => void
}

export const FloatingWave: React.FC<FloatingWaveProps> = ({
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
    waveColor = '#8B5CF6',
    backgroundColor = '#8B5CF6',
    primaryColor = '#ffffff'
  } = data

  const handleItemClick = (index: number) => {
    onItemSelected?.(index)
    onTap?.()
  }

  return (
    <div className={className} style={style}>
      {/* 🌊 ПАРЯЩИЙ ВОЛНОВОЙ КОНТЕЙНЕР - КАК У FULLWIDTH! */}
      <div
        style={{
          position: 'relative',
          margin: '16px', // Отступы для парящего эффекта
          width: 'calc(100% - 32px)',
          backgroundColor: backgroundColor,
          padding: '5px 16px 5px',
          borderRadius: '20px',
          boxShadow: `
            0 12px 40px rgba(139, 92, 246, 0.4),
            0 4px 16px rgba(139, 92, 246, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.1)
          `,
          overflow: 'hidden',
          pointerEvents: 'auto',
          transform: 'translateZ(0)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          animation: 'floatPulse 4s ease-in-out infinite'
        }}
      >
        {/* Волновой фон - ОГРАНИЧЕН ГРАНИЦАМИ */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(circle at center, ${waveColor}80 0%, transparent 70%)`,
            opacity: 0.3,
            animation: 'waveFlow 8s ease-in-out infinite, waveGlow 4s ease-in-out infinite',
            pointerEvents: 'none',
            overflow: 'hidden'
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
                  padding: '9px', // ТОЧНО как в SSR
                  borderRadius: '10.8px', // ТОЧНО как в SSR
                  background: isSelected ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  color: primaryColor,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  ':hover': {
                    transform: 'translateY(-3px) scale(1.1)',
                    background: 'rgba(255, 255, 255, 0.25)',
                    boxShadow: '0 6px 20px rgba(139, 92, 246, 0.4)'
                  },
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: '50px'
                }}
                onClick={() => handleItemClick(index)}
              >
                {/* Иконка */}
                <div
                  style={{
                    fontSize: '21.6px', // ТОЧНО как в SSR
                    marginBottom: '3.6px', // ТОЧНО как в SSR
                    filter: isSelected ? 'drop-shadow(0 2px 4px rgba(255,255,255,0.3))' : 'none'
                  }}
                >
                  {item.icon}
                </div>

                {/* Название */}
                <div
                  style={{
                    fontSize: '10.8px', // ТОЧНО как в SSR
                    fontWeight: 500, // ТОЧНО как в SSR
                    textAlign: 'center',
                    opacity: isSelected ? 1 : 0.8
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

      {/* CSS Keyframes для анимации волн */}
      <style jsx>{`
        @keyframes waveFlow {
          0%, 100% { transform: translateX(0px) rotate(0deg); }
          25% { transform: translateX(2px) rotate(0.5deg); }
          50% { transform: translateX(0px) rotate(0deg); }
          75% { transform: translateX(-2px) rotate(-0.5deg); }
        }
        
        @keyframes waveGlow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        
        @keyframes floatPulse {
          0%, 100% { 
            transform: translateZ(0) translateY(0px); 
            box-shadow: 
              0 12px 40px rgba(139, 92, 246, 0.4),
              0 4px 16px rgba(139, 92, 246, 0.2);
          }
          50% { 
            transform: translateZ(0) translateY(-2px); 
            box-shadow: 
              0 16px 48px rgba(139, 92, 246, 0.5),
              0 6px 20px rgba(139, 92, 246, 0.3);
          }
        }
      `}</style>
    </div>
  )
}