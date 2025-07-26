'use client'

/**
 * 🖼️ IMAGE CATEGORIES - Категории с изображениями
 * Фоновые изображения с градиентами (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React from 'react'
import { CategoryProps, CategoryData } from './types'

export const ImageCategories: React.FC<CategoryProps> = ({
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
      icon: '📱',
      productCount: 1234,
      isNew: true
    },
    {
      id: '2',
      name: 'Одежда',
      description: 'Стиль и мода',
      image: 'https://via.placeholder.com/200x150/E91E63/ffffff?text=Fashion',
      primaryColor: '#E91E63',
      icon: '👕',
      productCount: 856
    },
    {
      id: '3',
      name: 'Спорт',
      description: 'Здоровье и фитнес',
      image: 'https://via.placeholder.com/200x150/4CAF50/ffffff?text=Sport',
      primaryColor: '#4CAF50',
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
        {categories.map((category: CategoryData, index: number) => (
          <CategoryCard key={category.id || index} category={category} />
        ))}
      </div>
    </div>
  )
}

// Компонент отдельной карточки с изображением
const CategoryCard: React.FC<{ category: CategoryData }> = ({ category }) => {
  const cardStyle: React.CSSProperties = {
    width: '180px',
    height: '100%',
    flexShrink: 0,
    position: 'relative',
    borderRadius: '20px',
    overflow: 'hidden',
    cursor: 'pointer',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease'
  }

  const backgroundImageStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: category.image ? `url(${category.image})` : 'none',
    backgroundColor: category.primaryColor,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }

  const gradientOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))'
  }

  const fallbackIconStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '50px',
    color: 'white'
  }

  const contentStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '20px',
    left: '20px',
    right: '20px',
    zIndex: 1
  }

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '4px 8px',
    backgroundColor: '#00C853',
    color: 'white',
    fontSize: '10px',
    fontWeight: 'bold',
    borderRadius: '8px',
    marginBottom: '8px'
  }

  const nameStyle: React.CSSProperties = {
    color: 'white',
    fontSize: '18px',
    fontWeight: 'bold',
    margin: '0 0 4px 0'
  }

  const descriptionStyle: React.CSSProperties = {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: '12px',
    margin: '0 0 8px 0'
  }

  const footerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const countStyle: React.CSSProperties = {
    color: 'white',
    fontSize: '12px',
    margin: 0
  }

  const arrowButtonStyle: React.CSSProperties = {
    width: '32px',
    height: '32px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    border: 'none',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer'
  }

  const arrowIconStyle: React.CSSProperties = {
    color: 'white',
    fontSize: '16px'
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)'
    e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.15)'
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0) scale(1)'
    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)'
  }

  return (
    <div 
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={category.onTap}
    >
      {/* Фоновое изображение */}
      <div style={backgroundImageStyle}>
        {!category.image && (
          <div style={fallbackIconStyle}>
            {category.icon}
          </div>
        )}
      </div>

      {/* Градиент */}
      <div style={gradientOverlayStyle} />

      {/* Контент */}
      <div style={contentStyle}>
        {category.isNew && (
          <div style={badgeStyle}>
            НОВИНКА
          </div>
        )}

        <h3 style={nameStyle}>{category.name}</h3>
        <p style={descriptionStyle}>{category.description}</p>

        <div style={footerStyle}>
          <span style={countStyle}>{category.productCount} товаров</span>
          
          <button style={arrowButtonStyle}>
            <span style={arrowIconStyle}>→</span>
          </button>
        </div>
      </div>
    </div>
  )
} 