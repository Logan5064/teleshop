'use client'

/**
 * ⏰ SALE TIMER - Таймер распродажи (НОВАЯ СТРУКТУРА)
 * Красный градиент с обратным отсчётом
 * С ИНТЕГРАЦИЕЙ teleshop-design-system и Telegram Core
 */

import React, { useState, useEffect } from 'react'
import { BaseBlockProps } from '../../shared/types'
import { 
  TelegramColors,
  Shadows,
  BorderRadius,
  Spacing,
  Transitions,
  FontSizes,
  FontWeights,
  getResponsiveSize
} from '../../../lib/teleshop-design-system'
import { useScreenSize } from '../../../components/telegram'

// SVG Таймер
const TimerIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
    <path d="m13 7-1 5.414L8.586 16 10 17.414 13.414 14 14 13z"/>
  </svg>
)

export interface SaleTimerData {
  title?: string
  description?: string
  discount?: string
  primaryColor?: string
  secondaryColor?: string
  hours?: number
  minutes?: number
  seconds?: number
}

export interface SaleTimerProps extends BaseBlockProps {
  data: SaleTimerData
}

export const SaleTimer: React.FC<SaleTimerProps> = ({
  data,
  className = '',
  style = {},
  onTap
}) => {
  const screenSize = useScreenSize()
  
  const {
    title = 'Финальная распродажа',
    description = 'Скидки только сегодня',
    discount = '50%',
    primaryColor = '#EF4444',
    secondaryColor = '#F87171',
    hours: initialHours = 2,
    minutes: initialMinutes = 15,
    seconds: initialSeconds = 30
  } = data || {}

  // Таймер логика
  const [time, setTime] = useState({
    hours: initialHours,
    minutes: initialMinutes,
    seconds: initialSeconds
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    borderRadius: BorderRadius.telegram.card,
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    padding: Spacing.lg,
    color: '#FFFFFF',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    boxShadow: Shadows.telegram.card,
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md
  }

  const titleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    opacity: 0.9,
    margin: `${Spacing.xs} 0 ${Spacing.lg} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const bottomStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const timerContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: Spacing.xs,
    alignItems: 'center'
  }

  const timeItemStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.xs} ${Spacing.sm}`,
    borderRadius: BorderRadius.telegram.button,
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    minWidth: getResponsiveSize(40, screenSize.screenWidth),
    textAlign: 'center'
  }

  const discountStyle: React.CSSProperties = {
    fontSize: getResponsiveSize(28, screenSize.screenWidth),
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // Hover анимации
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-2px)'
    e.currentTarget.style.boxShadow = Shadows.telegram.floating
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0)'
    e.currentTarget.style.boxShadow = Shadows.telegram.card
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Header с таймером */}
      <div style={headerStyle}>
        <TimerIcon size={getResponsiveSize(24, screenSize.screenWidth)} />
        <span style={titleStyle}>{title}</span>
      </div>

      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Bottom с таймером и скидкой */}
      <div style={bottomStyle}>
        <div style={timerContainerStyle}>
          <div style={timeItemStyle}>{String(time.hours).padStart(2, '0')}</div>
          <span>:</span>
          <div style={timeItemStyle}>{String(time.minutes).padStart(2, '0')}</div>
          <span>:</span>
          <div style={timeItemStyle}>{String(time.seconds).padStart(2, '0')}</div>
        </div>
        
        <div style={discountStyle}>
          {discount}
        </div>
      </div>
    </div>
  )
} 