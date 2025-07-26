'use client'

/**
 * 🎴 STACK SLIDER - Стек слайдер
 * Карточки друг на друге с переключением (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React, { useState } from 'react'
import { SliderProps, SliderItem } from './types'

export const StackSlider: React.FC<SliderProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)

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
    ...style
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length)
  }

  const maxVisibleCards = Math.min(3, items.length)

  return (
    <div className={className} style={containerStyle}>
      {/* Стек карточек */}
      {Array.from({ length: maxVisibleCards }).map((_, stackIndex) => {
        const reverseIndex = maxVisibleCards - 1 - stackIndex
        const itemIndex = (currentIndex + reverseIndex) % items.length
        const item = items[itemIndex]

        return (
          <StackCard
            key={`${itemIndex}-${stackIndex}`}
            item={item}
            stackIndex={stackIndex}
            isTopCard={reverseIndex === 0}
            onClick={reverseIndex === 0 ? handleNext : undefined}
          />
        )
      })}

      {/* Индикатор */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          padding: '6px 12px',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          borderRadius: '12px',
          color: 'white',
          fontSize: '12px',
          fontWeight: 'bold',
          zIndex: 10
        }}
      >
        {currentIndex + 1} / {items.length}
      </div>
    </div>
  )
}

// Компонент отдельной карточки в стеке
const StackCard: React.FC<{
  item: SliderItem
  stackIndex: number
  isTopCard: boolean
  onClick?: () => void
}> = ({ item, stackIndex, isTopCard, onClick }) => {
  const cardStyle: React.CSSProperties = {
    position: 'absolute',
    top: `${stackIndex * 8}px`,
    left: `${stackIndex * 8}px`,
    right: `${stackIndex * 8}px`,
    bottom: 0,
    borderRadius: '20px',
    overflow: 'hidden',
    cursor: isTopCard ? 'pointer' : 'default',
    background: `linear-gradient(135deg, ${item.primaryColor}, ${item.secondaryColor})`,
    boxShadow: `0 ${4 + stackIndex * 2}px ${15 + stackIndex * 5}px rgba(0, 0, 0, ${0.1 + stackIndex * 0.02})`,
    zIndex: 10 - stackIndex,
    transition: 'all 0.3s ease'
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
    background: 'linear-gradient(transparent, rgba(0,0,0,0.6))'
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

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTopCard) {
      e.currentTarget.style.transform = 'scale(1.02)'
    }
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTopCard) {
      e.currentTarget.style.transform = 'scale(1)'
    }
  }

  return (
    <div 
      style={cardStyle} 
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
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