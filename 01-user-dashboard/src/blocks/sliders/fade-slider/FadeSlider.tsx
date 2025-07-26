'use client'

/**
 * 🌅 FADE SLIDER - Слайдер с плавным переходом (НОВАЯ СТРУКТУРА)
 * Smooth fade transition между слайдами (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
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

export interface FadeSliderData {
  title?: string
  items?: SliderItem[]
  autoplay?: boolean
  showDots?: boolean
  duration?: number
  fadeSpeed?: number
}

export interface FadeSliderProps extends BaseSliderProps {
  data: FadeSliderData
}

export const FadeSlider: React.FC<FadeSliderProps> = ({
  data,
  className = '',
  style = {},
  onTap,
  onSlideChange
}) => {
  const screenSize = useScreenSize()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const {
    title,
    items = [
      {
        id: '1',
        title: 'Магия заката',
        subtitle: 'Вдохновляющие моменты',
        description: 'Красота природы в каждом кадре',
        image: 'https://via.placeholder.com/500x300/FF6B6B/ffffff?text=Sunset',
        primaryColor: '#FF6B6B',
        secondaryColor: '#FF8E53',
        badge: 'MAGIC'
      },
      {
        id: '2',
        title: 'Океанские волны',
        subtitle: 'Безграничная синева',
        description: 'Спокойствие и умиротворение',
        image: 'https://via.placeholder.com/500x300/4ECDC4/ffffff?text=Ocean',
        primaryColor: '#4ECDC4',
        secondaryColor: '#44A08D',
        badge: 'CALM'
      },
      {
        id: '3',
        title: 'Горные вершины',
        subtitle: 'Покорение высот',
        description: 'Достижение новых целей',
        image: 'https://via.placeholder.com/500x300/A8E6CF/ffffff?text=Mountains',
        primaryColor: '#A8E6CF',
        secondaryColor: '#88D8A3',
        badge: 'PEAK'
      }
    ],
    autoplay = true,
    showDots = true,
    duration = 5000,
    fadeSpeed = 800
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
    borderRadius: BorderRadius.telegram.card,
    overflow: 'hidden',
    boxShadow: Shadows.telegram.card
  }

  const slideStyle = (index: number): React.CSSProperties => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: index === currentIndex ? 1 : 0,
    transition: `opacity ${fadeSpeed}ms ease-in-out`,
    cursor: 'pointer'
  })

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

  const dotsContainerStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: Spacing.md,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: Spacing.sm,
    zIndex: 10
  }

  const dotStyle = (index: number): React.CSSProperties => ({
    width: getResponsiveSize(12, screenSize.screenWidth),
    height: getResponsiveSize(12, screenSize.screenWidth),
    borderRadius: '50%',
    backgroundColor: index === currentIndex ? 'white' : 'rgba(255, 255, 255, 0.5)',
    cursor: 'pointer',
    transition: Transitions.all,
    border: 'none'
  })

  const navButtonStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    width: getResponsiveSize(40, screenSize.screenWidth),
    height: getResponsiveSize(40, screenSize.screenWidth),
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    color: 'white',
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    cursor: 'pointer',
    transition: Transitions.all,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const prevButtonStyle: React.CSSProperties = {
    ...navButtonStyle,
    left: Spacing.md
  }

  const nextButtonStyle: React.CSSProperties = {
    ...navButtonStyle,
    right: Spacing.md
  }

  // Автопроигрывание
  useEffect(() => {
    if (autoplay && items.length > 1 && !isTransitioning) {
      intervalRef.current = setInterval(() => {
        handleNext()
      }, duration)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [autoplay, duration, items.length, isTransitioning])

  // Обработчики
  const handleNext = () => {
    if (isTransitioning) return
    
    setIsTransitioning(true)
    const nextIndex = (currentIndex + 1) % items.length
    setCurrentIndex(nextIndex)
    onSlideChange?.(nextIndex)
    
    setTimeout(() => setIsTransitioning(false), fadeSpeed)
  }

  const handlePrev = () => {
    if (isTransitioning) return
    
    setIsTransitioning(true)
    const prevIndex = (currentIndex - 1 + items.length) % items.length
    setCurrentIndex(prevIndex)
    onSlideChange?.(prevIndex)
    
    setTimeout(() => setIsTransitioning(false), fadeSpeed)
  }

  const handleDotClick = (index: number) => {
    if (isTransitioning || index === currentIndex) return
    
    setIsTransitioning(true)
    setCurrentIndex(index)
    onSlideChange?.(index)
    
    setTimeout(() => setIsTransitioning(false), fadeSpeed)
  }

  const handleSlideClick = () => {
    onTap?.()
  }

  return (
    <div className={className} style={containerStyle}>
      {title && <h2 style={titleStyle}>{title}</h2>}
      
      <div style={sliderContainerStyle}>
        {items.map((item, index) => (
          <div
            key={item.id || index}
            style={slideStyle(index)}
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

        {/* Navigation buttons */}
        <button 
          style={prevButtonStyle}
          onClick={handlePrev}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
        >
          ←
        </button>
        
        <button 
          style={nextButtonStyle}
          onClick={handleNext}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
        >
          →
        </button>

        {/* Dots indicator */}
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
    </div>
  )
} 