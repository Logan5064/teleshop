'use client'

/**
 * 📋 VERTICAL SLIDER - Вертикальный слайдер
 * Стильный вертикальный скролл с индикаторами (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React, { useState, useRef } from 'react'
import { SliderProps, SliderItem } from './types'

export const VerticalSlider: React.FC<SliderProps> = ({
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
    height: '200px',
    display: 'flex',
    ...style
  }

  const sliderContainerStyle: React.CSSProperties = {
    flex: 1,
    height: '100%',
    overflow: 'hidden',
    position: 'relative'
  }

  const sliderStyle: React.CSSProperties = {
    height: '100%',
    transition: 'transform 0.3s ease',
    transform: `translateY(${-currentIndex * 100}%)`
  }

  const indicatorStyle: React.CSSProperties = {
    width: '4px',
    marginLeft: '16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  }

  const handleSlideChange = (index: number) => {
    setCurrentIndex(index)
  }

  const handleTouchStart = useRef<{ y: number }>({ y: 0 })

  const handleTouchStartEvent = (e: React.TouchEvent) => {
    handleTouchStart.current = { y: e.touches[0].clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaY = e.changedTouches[0].clientY - handleTouchStart.current.y
    
    if (Math.abs(deltaY) > 50) {
      if (deltaY > 0 && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1)
      } else if (deltaY < 0 && currentIndex < items.length - 1) {
        setCurrentIndex(prev => prev + 1)
      }
    }
  }

  return (
    <div className={className} style={containerStyle}>
      {/* Слайдер */}
      <div 
        style={sliderContainerStyle}
        onTouchStart={handleTouchStartEvent}
        onTouchEnd={handleTouchEnd}
      >
        <div style={sliderStyle}>
          {items.map((item: SliderItem, index: number) => (
            <SlideItem 
              key={item.id || index} 
              item={item}
              isActive={index === currentIndex}
            />
          ))}
        </div>
      </div>

      {/* Вертикальные индикаторы */}
      <div style={indicatorStyle}>
        {items.map((_, index) => (
          <div
            key={index}
            style={{
              width: '4px',
              height: currentIndex === index ? '20px' : '8px',
              backgroundColor: currentIndex === index ? '#673AB7' : '#E0E0E0',
              borderRadius: '2px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={() => handleSlideChange(index)}
          />
        ))}
      </div>
    </div>
  )
}

// Компонент отдельного элемента слайда
const SlideItem: React.FC<{ item: SliderItem; isActive: boolean }> = ({ item, isActive }) => {
  const itemStyle: React.CSSProperties = {
    display: 'flex',
    height: '100%',
    marginBottom: '8px',
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    cursor: 'pointer'
  }

  const imageContainerStyle: React.CSSProperties = {
    width: '120px',
    height: '100%',
    position: 'relative',
    background: `linear-gradient(135deg, ${item.primaryColor}, ${item.secondaryColor})`,
    flexShrink: 0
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
    fontSize: '40px',
    color: 'white'
  }

  const contentStyle: React.CSSProperties = {
    flex: 1,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  }

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    width: 'fit-content',
    padding: '2px 6px',
    backgroundColor: `${item.primaryColor}1A`,
    color: item.primaryColor,
    fontSize: '10px',
    fontWeight: 'bold',
    borderRadius: '6px',
    marginBottom: '8px'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    margin: '0 0 4px 0'
  }

  const subtitleStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#666',
    margin: 0
  }

  return (
    <div style={itemStyle} onClick={item.onTap}>
      {/* Image */}
      <div style={imageContainerStyle}>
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

      {/* Content */}
      <div style={contentStyle}>
        <div style={badgeStyle}>{item.badge}</div>
        <h4 style={titleStyle}>{item.title}</h4>
        <p style={subtitleStyle}>{item.subtitle}</p>
      </div>
    </div>
  )
} 