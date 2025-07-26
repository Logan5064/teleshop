'use client'

/**
 * 🎮 VIDEO CARD CATEGORIES - Видеокарты категории
 * Трёхмерные карточки с глубиной и тенями (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React from 'react'
import { CategoryProps, CategoryData } from './types'

export const VideoCardCategories: React.FC<CategoryProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const categories = data?.categories || [
    {
      id: '1',
      name: 'Электроника',
      description: 'Гаджеты и устройства',
      image: 'https://via.placeholder.com/200x150/2196F3/ffffff?text=Tech',
      primaryColor: '#2196F3',
      secondaryColor: '#1976D2',
      icon: '📱',
      productCount: 1234,
      isPopular: true
    },
    {
      id: '2',
      name: 'Одежда',
      description: 'Стиль и мода',
      image: 'https://via.placeholder.com/200x150/E91E63/ffffff?text=Fashion',
      primaryColor: '#E91E63',
      secondaryColor: '#C2185B',
      icon: '👕',
      productCount: 856,
      isNew: true
    },
    {
      id: '3',
      name: 'Спорт',
      description: 'Здоровье и фитнес',
      image: 'https://via.placeholder.com/200x150/4CAF50/ffffff?text=Sport',
      primaryColor: '#4CAF50',
      secondaryColor: '#388E3C',
      icon: '⚽',
      productCount: 567
    }
  ]

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    height: '200px',
    overflowX: 'auto',
    overflowY: 'hidden',
    ...style
  }

  const scrollContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '16px',
    height: '100%',
    paddingBottom: '8px'
  }

  return (
    <div className={className} style={containerStyle}>
      <div style={scrollContainerStyle}>
        {categories.map((category, index) => (
          <CategoryCard key={category.id || index} category={category} />
        ))}
      </div>
    </div>
  )
}

// Компонент отдельной карточки
const CategoryCard: React.FC<{ category: CategoryData }> = ({ category }) => {
  const cardStyle: React.CSSProperties = {
    width: '160px',
    height: '100%',
    flexShrink: 0,
    perspective: '1000px'
  }

  const innerCardStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    position: 'relative',
    transform: 'rotateY(6deg)',
    transformStyle: 'preserve-3d',
    borderRadius: '20px',
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor})`,
    boxShadow: `0 10px 20px ${category.primaryColor}4D`,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    overflow: 'hidden'
  }

  const backgroundImageStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: '20px',
    backgroundImage: category.image ? `url(${category.image})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: category.image ? 1 : 0
  }

  const gradientOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
    borderRadius: '20px'
  }

  const contentStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '16px',
    left: '16px',
    right: '16px',
    zIndex: 1
  }

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '2px 6px',
    backgroundColor: category.isPopular ? '#FF0000' : '#00C853',
    color: 'white',
    fontSize: '8px',
    fontWeight: 'bold',
    borderRadius: '8px',
    marginBottom: '8px'
  }

  const nameStyle: React.CSSProperties = {
    color: 'white',
    fontSize: '16px',
    fontWeight: 'bold',
    margin: '0 0 4px 0'
  }

  const descriptionStyle: React.CSSProperties = {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: '12px',
    margin: '0 0 8px 0'
  }

  const countStyle: React.CSSProperties = {
    color: 'white',
    fontSize: '10px',
    fontWeight: '500',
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
    e.currentTarget.style.transform = 'rotateY(0deg) scale(1.05)'
    e.currentTarget.style.boxShadow = `0 15px 30px ${category.primaryColor}66`
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'rotateY(6deg)'
    e.currentTarget.style.boxShadow = `0 10px 20px ${category.primaryColor}4D`
  }

  return (
    <div style={cardStyle}>
      <div 
        style={innerCardStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Фоновое изображение */}
        {category.image ? (
          <div style={backgroundImageStyle} />
        ) : (
          <div style={fallbackIconStyle}>
            {category.icon}
          </div>
        )}

        {/* Градиент */}
        <div style={gradientOverlayStyle} />

        {/* Контент */}
        <div style={contentStyle}>
          {(category.isPopular || category.isNew) && (
            <div style={badgeStyle}>
              {category.isPopular ? 'ПОПУЛЯРНО' : 'NEW'}
            </div>
          )}
          
          <h3 style={nameStyle}>{category.name}</h3>
          <p style={descriptionStyle}>{category.description}</p>
          <p style={countStyle}>{category.productCount} товаров</p>
        </div>
      </div>
    </div>
  )
} 