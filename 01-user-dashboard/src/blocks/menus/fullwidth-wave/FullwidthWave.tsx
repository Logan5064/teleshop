'use client'

/**
 * 🌊 FULLWIDTH WAVE MENU - Прижатое волновое меню
 * Полная ширина, прижато к краям, размеры как в SSR
 */

import React from 'react'
import { BaseBlockProps } from '../../shared/types'

export interface MenuItem {
  id: string
  title: string
  icon: string
  badge?: number
}

export interface FullwidthWaveData {
  items?: MenuItem[]
  selectedIndex?: number
  waveColor?: string
  backgroundColor?: string
  primaryColor?: string
}

export interface FullwidthWaveProps extends BaseBlockProps {
  data: FullwidthWaveData
  onItemSelected?: (index: number) => void
}

export const FullwidthWave: React.FC<FullwidthWaveProps> = ({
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
      {/* Прижатый к краям контейнер */}
      <div
        style={{
          position: 'relative',
          bottom: 0,
          left: 0,
          right: 0,
          width: '100%', // ПОЛНАЯ ширина
          backgroundColor: backgroundColor,
          padding: '5px 16px 5px', // SSR размеры
          borderRadius: 0, // БЕЗ скруглений - прижато к краям
          overflow: 'hidden'
        }}
      >
        {/* Волновой фон */}
        <div
          style={{
            position: 'absolute',
            top: '-50%',
            left: '-50%',
            right: '-50%',
            bottom: '-50%',
            background: `radial-gradient(circle at center, ${waveColor}80 0%, transparent 70%)`,
            opacity: 0.3,
            animation: 'waveFlow 8s ease-in-out infinite, waveGlow 4s ease-in-out infinite',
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
                  borderRadius: '10.8px', // SSR размеры
                  background: isSelected ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  color: primaryColor,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  flex: 1, // РАСТЯГИВАЕМ на всю ширину равномерно
                  maxWidth: 'none'
                }}
                onClick={() => handleItemClick(index)}
              >
                {/* Иконка */}
                <div
                  style={{
                    fontSize: '21.6px', // SSR размеры
                    marginBottom: '3.6px', // SSR размеры
                    filter: isSelected ? 'drop-shadow(0 2px 4px rgba(255,255,255,0.3))' : 'none'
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

      {/* CSS Keyframes для анимации волн */}
      <style jsx>{`
        @keyframes waveFlow {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.1); }
        }
        @keyframes waveGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}