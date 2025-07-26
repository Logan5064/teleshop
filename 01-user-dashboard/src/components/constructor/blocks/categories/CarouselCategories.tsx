'use client'

/**
 * 🎠 CAROUSEL CATEGORIES - Карусель категорий
 * Горизонтальная прокрутка с круглыми иконками (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React from 'react'
import { CategoryProps, CategoryData } from './types'

export const CarouselCategories: React.FC<CategoryProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const categories = data?.categories || [
    {
      id: '1',
      name: 'Электроника',
      description: 'Гаджеты',
      primaryColor: '#2196F3',
      secondaryColor: '#1976D2',
      icon: '📱',
      productCount: 1234
    },
    {
      id: '2',
      name: 'Одежда',
      description: 'Мода',
      primaryColor: '#E91E63',
      secondaryColor: '#C2185B',
      icon: '👕',
      productCount: 856
    },
    {
      id: '3',
      name: 'Спорт',
      description: 'Фитнес',
      primaryColor: '#4CAF50',
      secondaryColor: '#388E3C',
      icon: '⚽',
      productCount: 567
    },
    {
      id: '4',
      name: 'Дом',
      description: 'Уют',
      primaryColor: '#FF9800',
      secondaryColor: '#F57C00',
      icon: '🏠',
      productCount: 423
    }
  ]

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    height: '120px',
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
          <CategoryItem key={category.id || index} category={category} />
        ))}
      </div>
    </div>
  )
}

// Компонент отдельной категории
const CategoryItem: React.FC<{ category: CategoryData }> = ({ category }) => {
  const itemStyle: React.CSSProperties = {
    width: '100px',
    height: '100%',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  }

  const iconContainerStyle: React.CSSProperties = {
    width: '50px',
    height: '50px',
    borderRadius: '25px',
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor || category.primaryColor})`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: `0 4px 12px ${category.primaryColor}33`,
    marginBottom: '8px'
  }

  const iconStyle: React.CSSProperties = {
    fontSize: '25px'
  }

  const nameStyle: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    margin: '0 0 4px 0',
    lineHeight: '1.2'
  }

  const countStyle: React.CSSProperties = {
    fontSize: '10px',
    color: '#666',
    margin: 0
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-4px)'
    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)'
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0)'
    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)'
  }

  return (
    <div 
      style={itemStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={category.onTap}
    >
      <div style={iconContainerStyle}>
        <span style={iconStyle}>{category.icon}</span>
      </div>
      
      <h4 style={nameStyle}>{category.name}</h4>
      <p style={countStyle}>{category.productCount}</p>
    </div>
  )
} 