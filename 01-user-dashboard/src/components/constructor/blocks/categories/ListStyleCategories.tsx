'use client'

/**
 * 📋 LIST STYLE CATEGORIES - Категории в стиле списка
 * Компактный список с иконками (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 */

import React from 'react'
import { CategoryProps, CategoryData } from './types'

export const ListStyleCategories: React.FC<CategoryProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const categories = data?.categories || [
    {
      id: '1',
      name: 'Электроника',
      description: 'Гаджеты и устройства',
      primaryColor: '#2196F3',
      secondaryColor: '#1976D2',
      icon: '📱',
      productCount: 1234
    },
    {
      id: '2',
      name: 'Одежда',
      description: 'Стиль и мода',
      primaryColor: '#E91E63',
      secondaryColor: '#C2185B',
      icon: '👕',
      productCount: 856
    },
    {
      id: '3',
      name: 'Спорт',
      description: 'Здоровье и фитнес',
      primaryColor: '#4CAF50',
      secondaryColor: '#388E3C',
      icon: '⚽',
      productCount: 567
    },
    {
      id: '4',
      name: 'Дом',
      description: 'Уют и комфорт',
      primaryColor: '#FF9800',
      secondaryColor: '#F57C00',
      icon: '🏠',
      productCount: 423
    }
  ]

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    height: '280px',
    overflowY: 'auto',
    ...style
  }

  return (
    <div className={className} style={containerStyle}>
      {categories.map((category: CategoryData, index: number) => (
        <CategoryItem key={category.id || index} category={category} />
      ))}
    </div>
  )
}

// Компонент отдельной строки списка
const CategoryItem: React.FC<{ category: CategoryData }> = ({ category }) => {
  const itemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    marginBottom: '8px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  }

  const iconContainerStyle: React.CSSProperties = {
    width: '50px',
    height: '50px',
    borderRadius: '12px',
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor || category.primaryColor})`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '16px',
    boxShadow: `0 4px 12px ${category.primaryColor}33`
  }

  const iconStyle: React.CSSProperties = {
    fontSize: '25px'
  }

  const contentStyle: React.CSSProperties = {
    flex: 1
  }

  const nameStyle: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    margin: '0 0 2px 0'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#666',
    margin: 0
  }

  const countContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end'
  }

  const countNumberStyle: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: 'bold',
    color: category.primaryColor,
    margin: 0
  }

  const countLabelStyle: React.CSSProperties = {
    fontSize: '10px',
    color: '#666',
    margin: 0
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateX(4px)'
    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)'
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateX(0)'
    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)'
  }

  return (
    <div 
      style={itemStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={category.onTap}
    >
      {/* Иконка */}
      <div style={iconContainerStyle}>
        <span style={iconStyle}>{category.icon}</span>
      </div>

      {/* Контент */}
      <div style={contentStyle}>
        <h4 style={nameStyle}>{category.name}</h4>
        <p style={descriptionStyle}>{category.description}</p>
      </div>

      {/* Счетчик */}
      <div style={countContainerStyle}>
        <p style={countNumberStyle}>{category.productCount}</p>
        <p style={countLabelStyle}>товаров</p>
      </div>
    </div>
  )
} 