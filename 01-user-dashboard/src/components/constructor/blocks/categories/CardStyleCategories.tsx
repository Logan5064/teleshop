'use client'

/**
 * 🃏 CARD STYLE CATEGORIES - Категории в стиле карточек
 * Элегантные карточки с изображениями (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React from 'react'
import { CategoryProps, CategoryData } from './types'

export const CardStyleCategories: React.FC<CategoryProps> = ({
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
      productCount: 856
    }
  ]

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    height: '240px',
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

// Компонент отдельной карточки
const CategoryCard: React.FC<{ category: CategoryData }> = ({ category }) => {
  const cardStyle: React.CSSProperties = {
    width: '200px',
    height: '100%',
    flexShrink: 0,
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column'
  }

  const imageContainerStyle: React.CSSProperties = {
    height: '120px',
    position: 'relative',
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor || category.primaryColor})`,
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

  const badgeStyle: React.CSSProperties = {
    position: 'absolute',
    top: '12px',
    right: '12px',
    padding: '4px 8px',
    backgroundColor: '#FF0000',
    color: 'white',
    fontSize: '10px',
    fontWeight: 'bold',
    borderRadius: '12px'
  }

  const contentStyle: React.CSSProperties = {
    flex: 1,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column'
  }

  const nameStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
    margin: '0 0 4px 0'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#666',
    margin: '0 0 16px 0',
    flex: 1
  }

  const footerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const countStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#666'
  }

  const buttonStyle: React.CSSProperties = {
    padding: '6px 12px',
    backgroundColor: category.primaryColor,
    color: 'white',
    fontSize: '12px',
    fontWeight: '600',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer'
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-4px)'
    e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.15)'
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0)'
    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)'
  }

  return (
    <div 
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={category.onTap}
    >
      {/* Изображение */}
      <div style={imageContainerStyle}>
        {category.image ? (
          <img 
            src={category.image} 
            alt={category.name}
            style={imageStyle}
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        ) : (
          <div style={fallbackIconStyle}>
            {category.icon}
          </div>
        )}

        {category.isPopular && (
          <div style={badgeStyle}>
            ХИТ
          </div>
        )}
      </div>

      {/* Контент */}
      <div style={contentStyle}>
        <h3 style={nameStyle}>{category.name}</h3>
        <p style={descriptionStyle}>{category.description}</p>
        
        <div style={footerStyle}>
          <span style={countStyle}>{category.productCount} товаров</span>
          <button style={buttonStyle}>
            Открыть
          </button>
        </div>
      </div>
    </div>
  )
} 