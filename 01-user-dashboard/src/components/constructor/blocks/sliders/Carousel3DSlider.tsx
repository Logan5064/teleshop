'use client'

/**
 * 🎠 3D CAROUSEL SLIDER - 3D Карусель
 * Объемная карусель с перспективой (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React, { useState, useRef, useEffect } from 'react'
import { SliderProps, SliderItem } from './types'

export const Carousel3DSlider: React.FC<SliderProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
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
    perspective: '1000px',
    ...style
  }

  const sliderStyle: React.CSSProperties = {
    display: 'flex',
    height: '100%',
    transition: 'transform 0.3s ease',
    transform: `translateX(${-currentIndex * 85}%)`,
    paddingLeft: '10%'
  }

  const handleSlideChange = (direction: 'prev' | 'next') => {
    if (direction === 'next') {
      setCurrentIndex((prev) => (prev + 1) % items.length)
    } else {
      setCurrentIndex((prev) => (prev - 1 + items.length) % items.length)
    }
  }

  const handleTouchStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  const handleTouchStartEvent = (e: React.TouchEvent) => {
    handleTouchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    }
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
      <div style={sliderStyle}>
        {items.map((item: SliderItem, index: number) => (
          <SlideCard 
            key={item.id || index} 
            item={item} 
            isActive={index === currentIndex}
            index={index}
            currentIndex={currentIndex}
          />
        ))}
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
          zIndex: 2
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
          zIndex: 2
        }}
      >
        →
      </button>
    </div>
  )
}

// Компонент отдельной карточки с 3D эффектом
const SlideCard: React.FC<{ 
  item: SliderItem; 
  isActive: boolean; 
  index: number; 
  currentIndex: number 
}> = ({ item, isActive, index, currentIndex }) => {
  const offset = index - currentIndex
  const isVisible = Math.abs(offset) <= 1

  const cardStyle: React.CSSProperties = {
    width: '80%',
    height: '100%',
    flexShrink: 0,
    marginRight: '8px',
    borderRadius: '20px',
    overflow: 'hidden',
    position: 'relative',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    transform: isActive 
      ? 'rotateY(0deg) scale(1)' 
      : `rotateY(${offset * 30}deg) scale(0.9)`,
    transformOrigin: 'center',
    transformStyle: 'preserve-3d',
    background: `linear-gradient(135deg, ${item.primaryColor}, ${item.secondaryColor})`,
    boxShadow: `0 10px 20px ${item.primaryColor}4D`,
    opacity: isVisible ? 1 : 0.3,
    zIndex: isActive ? 2 : 1
  }

  const backgroundImageStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: item.image ? `url(${item.image})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }

  const gradientOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))'
  }

  const contentStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '20px',
    left: '20px',
    right: '20px',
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

  const fallbackIconStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '50px',
    color: 'white'
  }

  return (
    <div style={cardStyle} onClick={item.onTap}>
      {/* Background */}
      {item.image ? (
        <div style={backgroundImageStyle} />
      ) : (
        <div style={fallbackIconStyle}>🖼️</div>
      )}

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