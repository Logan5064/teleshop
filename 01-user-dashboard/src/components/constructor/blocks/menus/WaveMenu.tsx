'use client'

/**
 * 🌊 WAVE MENU - Волнистое меню (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * С кастомным WaveMenuPainter и математическими волнами
 */

import React, { useEffect, useState, useRef } from 'react'
import { 
  TelegramColors,
  Shadows,
  Spacing,
  Transitions,
  FontSizes,
  FontWeights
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
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline'

// Иконки точно как в Flutter Icons
const iconMap: Record<string, React.ReactNode> = {
  home: <HomeIcon className="w-6 h-6" />,
  search: <MagnifyingGlassIcon className="w-6 h-6" />, 
  favorites: <HeartIcon className="w-6 h-6" />,
  cart: <ShoppingCartIcon className="w-6 h-6" />,
  profile: <UserIcon className="w-6 h-6" />,
  catalog: <DevicePhoneMobileIcon className="w-6 h-6" />,
  messages: <ChatBubbleLeftRightIcon className="w-6 h-6" />
}

// WaveMenuPainter - точная копия из Flutter
const WaveMenuPainter: React.FC<{
  animation: number;
  width: number;
  height: number;
}> = ({ animation, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Очистка канваса
    ctx.clearRect(0, 0, width, height)

    // Paint настройки из Flutter
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)' // Colors.white.withOpacity(0.1)
    
    // Path из Flutter
    ctx.beginPath()
    ctx.moveTo(0, height * 0.7)

    // Рисуем волну точно как в Flutter: x += 5, sin((x / 50) + (animation.value * 2 * π)) * 10
    for (let x = 0; x < width; x += 5) {
      const y = height * 0.7 + Math.sin((x / 50) + (animation * 2 * Math.PI)) * 10
      ctx.lineTo(x, y)
    }

    ctx.lineTo(width, height)
    ctx.lineTo(0, height)
    ctx.closePath()
    ctx.fill()
  }, [animation, width, height])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 1
      }}
    />
  )
}

export const WaveMenu: React.FC<AnimatedMenuProps> = ({
  items,
  selectedIndex,
  onItemSelected,
  animation = 0,
  className = '',
  style = {}
}) => {
  const { screenWidth } = useScreenSize()
  const [waveAnimation, setWaveAnimation] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Автономная анимация волн (как в Flutter AnimationController)
  useEffect(() => {
    const interval = setInterval(() => {
      setWaveAnimation(prev => (prev + 0.016) % 1) // ~60fps
    }, 16)
    
    return () => clearInterval(interval)
  }, [])

  // Стили ТОЧНО как в Flutter WaveMenu
  const getMenuStyle = (): React.CSSProperties => ({
    height: '70px',
    background: '#673AB7',        // Colors.deepPurple из Flutter
    borderRadius: '35px',
    boxShadow: `0 8px 25px rgba(103, 58, 183, 0.3)`, // Colors.deepPurple.withOpacity(0.3), offset: Offset(0, 8), blurRadius: 25
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    padding: '0 16px',
    position: 'relative',
    overflow: 'hidden',
    maxWidth: screenWidth > 480 ? '400px' : '90%',
    margin: '0 auto',
    ...style
  })

  const getItemStyle = (index: number): React.CSSProperties => ({
    padding: '12px',           // EdgeInsets.all(12)
    cursor: 'pointer',
    transition: Transitions.all,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 10,
    minWidth: '50px',
    gap: '4px'  // SizedBox(height: 4) из Flutter
  })

  const getIconStyle = (isSelected: boolean): React.CSSProperties => ({
    fontSize: '24px',              // size: 24
    color: isSelected 
      ? '#FFFFFF'                  // Colors.white
      : 'rgba(255,255,255,0.6)',   // Colors.white.withOpacity(0.6)
    transition: Transitions.colors,
    filter: isSelected 
      ? 'drop-shadow(0 2px 6px rgba(255,255,255,0.3))' 
      : 'none'
  })

  const getTextStyle = (isSelected: boolean): React.CSSProperties => ({
    fontSize: '10px',              // fontSize: 10 из Flutter
    fontWeight: isSelected ? FontWeights.bold : FontWeights.normal,
    color: isSelected 
      ? '#FFFFFF'                  // Colors.white
      : 'rgba(255,255,255,0.6)',   // Colors.white.withOpacity(0.6)
    transition: Transitions.colors,
    textAlign: 'center' as const,
    lineHeight: 1,
    textShadow: isSelected ? '0 1px 2px rgba(0,0,0,0.3)' : 'none'
  })

  return (
    <div 
      ref={containerRef}
      className={className}
      style={getMenuStyle()}
      role="navigation"
      aria-label="Wave menu"
    >
      {/* WaveMenuPainter - кастомная отрисовка волн */}
      <WaveMenuPainter 
        animation={waveAnimation} 
        width={containerRef.current?.offsetWidth || 400}
        height={70}
      />

      {/* Пункты меню */}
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
            style={getItemStyle(index)}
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

            {/* Название */}
            <div style={getTextStyle(isSelected)}>
              {item.title}
            </div>

            {/* Индикатор бэджа */}
            {item.badge && (
              <div
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  background: TelegramColors.destructive,
                  color: TelegramColors.buttonText,
                  borderRadius: '8px',
                  minWidth: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: 600,
                  boxShadow: Shadows.sm,
                  zIndex: 20
                }}
              >
                {item.badge > 9 ? '9+' : item.badge}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
} 