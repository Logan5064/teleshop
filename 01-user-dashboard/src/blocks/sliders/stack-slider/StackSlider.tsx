'use client'

/**
 * 📚 STACK SLIDER - Стопка слайдов (НОВАЯ СТРУКТУРА)
 * Слайды накладываются друг на друга (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 * С ИНТЕГРАЦИЕЙ teleshop-design-system и Telegram Core
 */

import React, { useState, useEffect, useRef } from 'react'
import { BaseSliderProps, SliderItem } from '../shared/types'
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

export interface StackSliderData {
  title?: string
  items?: SliderItem[]
  autoplay?: boolean
  showProgress?: boolean
  duration?: number
}

export interface StackSliderProps extends BaseSliderProps {
  data: StackSliderData
}

export const StackSlider: React.FC<StackSliderProps> = ({
  data,
  className = '',
  style = {},
  onTap,
  onSlideChange
}) => {
  const screenSize = useScreenSize()
  const [currentIndex, setCurrentIndex] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const {
    title,
    items = [
      {
        id: '1',
        title: 'Инновации 2024',
        subtitle: 'Будущее уже здесь',
        description: 'Новейшие технологии',
        image: 'https://via.placeholder.com/400x250/667EEA/ffffff?text=Innovation',
        primaryColor: '#667EEA',
        secondaryColor: '#764BA2',
        badge: 'TECH'
      },
      {
        id: '2',
        title: 'Экологично',
        subtitle: 'Забота о планете',
        description: 'Eco-friendly товары',
        image: 'https://via.placeholder.com/400x250/48BB78/ffffff?text=ECO',
        primaryColor: '#48BB78',
        secondaryColor: '#38A169',
        badge: 'ECO'
      },
      {
        id: '3',
        title: 'Премиум качество',
        subtitle: 'Лучшее из лучшего',
        description: 'Премиальная линейка',
        image: 'https://via.placeholder.com/400x250/ED8936/ffffff?text=Premium',
        primaryColor: '#ED8936',
        secondaryColor: '#DD6B20',
        badge: 'PREMIUM'
      }
    ],
    autoplay = true,
    showProgress = true,
    duration = 4000
  } = data || {}

  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    ...style
  }

  const titleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.title,
    fontWeight: FontWeights.semibold,
    margin: `0 0 ${Spacing.lg} 0`,
    color: TelegramColors.text,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const sliderContainerStyle: React.CSSProperties = {
    position: 'relative',
    height: getResponsiveSize(200, screenSize.screenWidth),
    perspective: '1000px'
  }

  const stackItemStyle = (index: number): React.CSSProperties => {
    const isActive = index === currentIndex
    const offset = index - currentIndex
    const absOffset = Math.abs(offset)
    
    return {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: BorderRadius.telegram.card,
      overflow: 'hidden',
      cursor: 'pointer',
      transform: `
        scale(${isActive ? 1 : 1 - absOffset * 0.05})
        translateY(${absOffset * 4}px)
        translateZ(${-absOffset * 20}px)
      `,
      zIndex: items.length - absOffset,
      opacity: absOffset > 2 ? 0 : 1 - absOffset * 0.15,
      transition: Transitions.all,
      boxShadow: isActive ? Shadows.telegram.card : Shadows.sm
    }
  }

  const slideImageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  }

  const slideOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
    padding: Spacing.lg,
    color: 'white'
  }

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: `${Spacing.xs} ${Spacing.sm}`,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: BorderRadius.telegram.button,
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.bold,
    marginBottom: Spacing.sm,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const slideTitleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    margin: `0 0 ${Spacing.xs} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const slideSubtitleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    opacity: 0.9,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const progressContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: Spacing.xs,
    marginTop: Spacing.md,
    justifyContent: 'center'
  }

  const progressBarStyle = (index: number): React.CSSProperties => ({
    height: getResponsiveSize(4, screenSize.screenWidth),
    flex: 1,
    backgroundColor: TelegramColors.hint,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
    position: 'relative'
  })

  const progressFillStyle = (index: number): React.CSSProperties => ({
    height: '100%',
    width: index === currentIndex ? '100%' : index < currentIndex ? '100%' : '0%',
    backgroundColor: TelegramColors.button,
    transition: index === currentIndex ? `width ${duration}ms linear` : Transitions.all,
    borderRadius: BorderRadius.sm
  })

  // Автопроигрывание
  useEffect(() => {
    if (autoplay && items.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % items.length)
      }, duration)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [autoplay, duration, items.length])

  // Обработчики
  const handleSlideClick = (index: number) => {
    if (index === currentIndex) {
      onTap?.()
    } else {
      setCurrentIndex(index)
    }
  }

  // Уведомляем о смене слайда
  useEffect(() => {
    onSlideChange?.(currentIndex)
  }, [currentIndex, onSlideChange])

  return (
    <div className={className} style={containerStyle}>
      {title && <h2 style={titleStyle}>{title}</h2>}
      
      <div style={sliderContainerStyle}>
        {items.map((item, index) => (
          <div
            key={item.id || index}
            style={stackItemStyle(index)}
            onClick={() => handleSlideClick(index)}
          >
            <img 
              src={item.image} 
              alt={item.title}
              style={slideImageStyle}
            />
            <div style={slideOverlayStyle}>
              <div style={badgeStyle}>{item.badge}</div>
              <h3 style={slideTitleStyle}>{item.title}</h3>
              <p style={slideSubtitleStyle}>{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {showProgress && items.length > 1 && (
        <div style={progressContainerStyle}>
          {items.map((_, index) => (
            <div key={index} style={progressBarStyle(index)}>
              <div style={progressFillStyle(index)} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
} 