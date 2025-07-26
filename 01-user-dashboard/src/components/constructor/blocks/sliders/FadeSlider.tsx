'use client'

/**
 * 🌅 FADE SLIDER - Слайдер с затемнением
 * Плавные переходы затемнения между слайдами (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React, { useState, useRef, useEffect } from 'react'
import { SliderProps, SliderItem } from './types'

export const FadeSlider: React.FC<SliderProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const [currentPage, setCurrentPage] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const items = data?.items || [
    {
      id: '1',
      title: 'Премиум коллекция',
      subtitle: 'Эксклюзивные товары',
      description: 'Лучшие предложения сезона',
      image: 'https://via.placeholder.com/300x200/FF6B6B/ffffff?text=Premium',
      primaryColor: '#FF6B6B',
      secondaryColor: '#FF8E53',
      badge: 'NEW'
    },
    {
      id: '2',
      title: 'Скидки до 70%',
      subtitle: 'Мега распродажа',
      description: 'Успей купить по суперценам',
      image: 'https://via.placeholder.com/300x200/4ECDC4/ffffff?text=Sale',
      primaryColor: '#4ECDC4',
      secondaryColor: '#44A08D',
      badge: 'SALE'
    },
    {
      id: '3',
      title: 'Новинки 2024',
      subtitle: 'Трендовые товары',
      description: 'Будь в тренде с нами',
      image: 'https://via.placeholder.com/300x200/A8E6CF/ffffff?text=Trend',
      primaryColor: '#A8E6CF',
      secondaryColor: '#88D8A3',
      badge: 'HOT'
    }
  ]

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    height: '180px',
    position: 'relative',
    overflow: 'hidden',
    ...style
  }

  const handleSlideChange = (direction: 'prev' | 'next') => {
    if (direction === 'next') {
      setCurrentPage((prev) => (prev + 1) % items.length)
    } else {
      setCurrentPage((prev) => (prev - 1 + items.length) % items.length)
    }
  }

  const handleTouchStart = useRef<{ x: number }>({ x: 0 })

  const handleTouchStartEvent = (e: React.TouchEvent) => {
    handleTouchStart.current = { x: e.touches[0].clientX }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - handleTouchStart.current.x
    
    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        handleSlideChange('prev')
      } else {
        handleSlideChange('next')
      }
    }
  }

  return (
    <div 
      className={className} 
      style={containerStyle}
      ref={containerRef}
      onTouchStart={handleTouchStartEvent}
      onTouchEnd={handleTouchEnd}
    >
      {/* Фоновые изображения с fade эффектом */}
      {items.map((item, index) => {
        const offset = Math.abs(currentPage - index)
        const opacity = Math.max(0, 1 - offset)

        return (
          <BackgroundLayer
            key={item.id || index}
            item={item}
            opacity={opacity}
          />
        )
      })}

      {/* Контент слайдер */}
      <div
        style={{
          position: 'relative',
          height: '100%',
          zIndex: 2
        }}
      >
        {items.map((item, index) => {
          const isActive = index === currentPage

          return (
            <ContentSlide
              key={item.id || index}
              item={item}
              isActive={isActive}
            />
          )
        })}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={() => handleSlideChange('prev')}
        style={{
          position: 'absolute',
          left: '10px',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          zIndex: 3
        }}
      >
        ←
      </button>

      <button
        onClick={() => handleSlideChange('next')}
        style={{
          position: 'absolute',
          right: '10px',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          zIndex: 3
        }}
      >
        →
      </button>

      {/* Dots indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '8px',
          zIndex: 3
        }}
      >
        {items.map((_, index) => (
          <div
            key={index}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: currentPage === index ? 'white' : 'rgba(255, 255, 255, 0.5)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={() => setCurrentPage(index)}
          />
        ))}
      </div>
    </div>
  )
}

// Компонент фонового слоя с fade эффектом
const BackgroundLayer: React.FC<{ item: SliderItem; opacity: number }> = ({ item, opacity }) => {
  const layerStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity,
    transition: 'opacity 0.5s ease',
    background: `linear-gradient(135deg, ${item.primaryColor}, ${item.secondaryColor})`,
    borderRadius: '20px',
    overflow: 'hidden'
  }

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  }

  const fallbackIconStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '50px',
    color: 'white'
  }

  return (
    <div style={layerStyle}>
      {item.image ? (
        <img 
          src={item.image} 
          alt={item.title} 
          style={imageStyle}
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      ) : (
        <div style={fallbackIconStyle}>🖼️</div>
      )}
    </div>
  )
}

// Компонент контента слайда
const ContentSlide: React.FC<{ item: SliderItem; isActive: boolean }> = ({ item, isActive }) => {
  const slideStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: '20px',
    overflow: 'hidden',
    opacity: isActive ? 1 : 0,
    transition: 'opacity 0.5s ease',
    cursor: 'pointer'
  }

  const gradientOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.6))'
  }

  const contentStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '20px',
    left: '20px',
    right: '60px',
    color: 'white',
    zIndex: 1
  }

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '4px 8px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: '8px',
    fontSize: '10px',
    fontWeight: 'bold',
    marginBottom: '8px'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    margin: '0 0 4px 0'
  }

  const subtitleStyle: React.CSSProperties = {
    fontSize: '14px',
    opacity: 0.9,
    margin: 0
  }

  return (
    <div style={slideStyle} onClick={item.onTap}>
      {/* Gradient overlay */}
      <div style={gradientOverlayStyle} />

      {/* Content */}
      <div style={contentStyle}>
        <div style={badgeStyle}>{item.badge}</div>
        <h3 style={titleStyle}>{item.title}</h3>
        <p style={subtitleStyle}>{item.subtitle}</p>
      </div>
    </div>
  )
} 