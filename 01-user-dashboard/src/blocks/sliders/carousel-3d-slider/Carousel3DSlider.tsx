'use client'

/**
 * 🎠 3D CAROUSEL SLIDER - 3D Карусель (НОВАЯ СТРУКТУРА)
 * Объемная карусель с перспективой (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 * С ИНТЕГРАЦИЕЙ teleshop-design-system и Telegram Core
 */

import React, { useState, useRef, useEffect } from 'react'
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

export interface Carousel3DSliderData {
  title?: string
  items?: SliderItem[]
  autoplay?: boolean
  showDots?: boolean
  duration?: number
}

export interface Carousel3DSliderProps extends BaseSliderProps {
  data: Carousel3DSliderData
}

export const Carousel3DSlider: React.FC<Carousel3DSliderProps> = ({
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
        title: 'Новинки недели',
        subtitle: 'Лучшие товары',
        description: 'Лучшие товары этой недели',
        image: 'https://via.placeholder.com/400x200/3B82F6/ffffff?text=Slide+1',
        primaryColor: '#3B82F6',
        secondaryColor: '#1E40AF',
        badge: 'NEW'
      },
      {
        id: '2',
        title: 'Топ продаж',
        subtitle: 'Популярные',
        description: 'Самые популярные товары',
        image: 'https://via.placeholder.com/400x200/10B981/ffffff?text=Slide+2',
        primaryColor: '#10B981',
        secondaryColor: '#059669',
        badge: 'TOP'
      },
      {
        id: '3',
        title: 'Эксклюзивы',
        subtitle: 'Специальные',
        description: 'Эксклюзивные предложения',
        image: 'https://via.placeholder.com/400x200/F59E0B/ffffff?text=Slide+3',
        primaryColor: '#F59E0B',
        secondaryColor: '#D97706',
        badge: 'VIP'
      }
    ],
    autoplay = true,
    showDots = true,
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
    height: getResponsiveSize(220, screenSize.screenWidth),
    perspective: '1000px',
    overflow: 'hidden',
    borderRadius: BorderRadius.telegram.card
  }

  const slideStyle = (index: number): React.CSSProperties => {
    const offset = index - currentIndex
    const absOffset = Math.abs(offset)
    
    return {
      position: 'absolute',
      top: 0,
      left: '50%',
      width: '80%',
      height: '100%',
      transform: `
        translateX(-50%) 
        translateX(${offset * 60}px) 
        rotateY(${offset * 25}deg) 
        scale(${1 - absOffset * 0.15})
      `,
      zIndex: items.length - absOffset,
      opacity: absOffset > 2 ? 0 : 1 - absOffset * 0.2,
      transition: Transitions.all,
      borderRadius: BorderRadius.telegram.card,
      overflow: 'hidden',
      boxShadow: Shadows.telegram.card
    }
  }

  const slideContentStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    position: 'relative',
    borderRadius: BorderRadius.telegram.card,
    overflow: 'hidden'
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
    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
    padding: Spacing.md,
    color: 'white'
  }

  const slideTitleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    margin: `0 0 ${Spacing.xs} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const slideDescriptionStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    opacity: 0.9,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const dotsContainerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    gap: Spacing.xs,
    marginTop: Spacing.md
  }

  const dotStyle = (index: number): React.CSSProperties => ({
    width: getResponsiveSize(12, screenSize.screenWidth),
    height: getResponsiveSize(12, screenSize.screenWidth),
    borderRadius: '50%',
    backgroundColor: index === currentIndex ? TelegramColors.button : TelegramColors.hint,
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
  const handleSlideClick = (item: SliderItem, index: number) => {
    if (index === currentIndex) {
      onTap?.()
    } else {
      setCurrentIndex(index)
    }
  }

  const handleDotClick = (index: number) => {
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
        {items.map((item, index) => (
          <div
            key={item.id || index}
            style={slideStyle(index)}
            onClick={() => handleSlideClick(item, index)}
          >
            <div style={slideContentStyle}>
              <img 
                src={item.image} 
                alt={item.title}
                style={slideImageStyle}
              />
              <div style={slideOverlayStyle}>
                <h3 style={slideTitleStyle}>{item.title}</h3>
                {item.description && (
                  <p style={slideDescriptionStyle}>{item.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showDots && items.length > 1 && (
        <div style={dotsContainerStyle}>
          {items.map((_, index) => (
            <button
              key={index}
              style={dotStyle(index)}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      )}
    </div>
  )
} 