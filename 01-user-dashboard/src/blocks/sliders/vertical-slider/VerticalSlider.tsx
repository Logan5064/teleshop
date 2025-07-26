'use client'

/**
 * 📱 VERTICAL SLIDER - Вертикальный слайдер (НОВАЯ СТРУКТУРА)
 * Вертикальная прокрутка слайдов (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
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

export interface VerticalSliderData {
  title?: string
  items?: SliderItem[]
  autoplay?: boolean
  showIndicators?: boolean
  duration?: number
}

export interface VerticalSliderProps extends BaseSliderProps {
  data: VerticalSliderData
}

export const VerticalSlider: React.FC<VerticalSliderProps> = ({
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
        title: 'Летняя коллекция',
        subtitle: 'Новые поступления',
        description: 'Стильная одежда для лета',
        image: 'https://via.placeholder.com/400x300/FF6B6B/ffffff?text=Summer',
        primaryColor: '#FF6B6B',
        secondaryColor: '#FF8E53',
        badge: 'HOT'
      },
      {
        id: '2',
        title: 'Распродажа',
        subtitle: 'До -70%',
        description: 'Огромные скидки на все',
        image: 'https://via.placeholder.com/400x300/4ECDC4/ffffff?text=Sale',
        primaryColor: '#4ECDC4',
        secondaryColor: '#44A08D',
        badge: 'SALE'
      },
      {
        id: '3',
        title: 'Премиум',
        subtitle: 'Эксклюзив',
        description: 'Премиальные товары',
        image: 'https://via.placeholder.com/400x300/A8E6CF/ffffff?text=Premium',
        primaryColor: '#A8E6CF',
        secondaryColor: '#88D8A3',
        badge: 'VIP'
      }
    ],
    autoplay = true,
    showIndicators = true,
    duration = 3500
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
    height: getResponsiveSize(250, screenSize.screenWidth),
    overflow: 'hidden',
    borderRadius: BorderRadius.telegram.card,
    boxShadow: Shadows.telegram.card
  }

  const slidesWrapperStyle: React.CSSProperties = {
    height: '100%',
    transform: `translateY(-${currentIndex * 100}%)`,
    transition: Transitions.all
  }

  const slideStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer'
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

  const indicatorsStyle: React.CSSProperties = {
    position: 'absolute',
    right: Spacing.md,
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'flex',
    flexDirection: 'column',
    gap: Spacing.xs,
    zIndex: 2
  }

  const indicatorStyle = (index: number): React.CSSProperties => ({
    width: getResponsiveSize(4, screenSize.screenWidth),
    height: getResponsiveSize(20, screenSize.screenWidth),
    borderRadius: BorderRadius.sm,
    backgroundColor: index === currentIndex ? TelegramColors.button : 'rgba(255, 255, 255, 0.5)',
    cursor: 'pointer',
    transition: Transitions.all,
    border: 'none'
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
  const handleSlideClick = () => {
    onTap?.()
  }

  const handleIndicatorClick = (index: number) => {
    setCurrentIndex(index)
    onSlideChange?.(index)
  }

  // Уведомляем о смене слайда
  useEffect(() => {
    onSlideChange?.(currentIndex)
  }, [currentIndex, onSlideChange])

  return (
    <div className={className} style={containerStyle}>
      {title && <h2 style={titleStyle}>{title}</h2>}
      
      <div style={sliderContainerStyle}>
        <div style={slidesWrapperStyle}>
          {items.map((item, index) => (
            <div
              key={item.id || index}
              style={slideStyle}
              onClick={handleSlideClick}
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

        {showIndicators && items.length > 1 && (
          <div style={indicatorsStyle}>
            {items.map((_, index) => (
              <button
                key={index}
                style={indicatorStyle(index)}
                onClick={() => handleIndicatorClick(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
} 