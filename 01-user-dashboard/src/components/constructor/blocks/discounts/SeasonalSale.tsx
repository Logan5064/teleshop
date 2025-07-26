'use client'

/**
 * ❄️ SEASONAL SALE - Сезонная распродажа (ПОЛНАЯ КОПИЯ ИЗ FLUTTER) 
 * Зимняя распродажа с градиентом и декоративными элементами
 */

import React from 'react'
import { DiscountProps } from './types'

// SVG Снежинка (как в Flutter Icons.ac_unit)
const SnowflakeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l1.09 2.11L16 3.5l-1.5 1.5L16 6l-2.91-.59L12 8L10.91 5.41L8 6l1.5-1.5L8 3.5l2.91.61L12 2zm0 14l1.09-2.11L16 14.5l-1.5-1.5L16 12l-2.91.59L12 10l-1.09 2.59L8 12l1.5 1.5L8 14.5l2.91-.61L12 16zm-7-7l2.11-1.09L6.5 8l1.5 1.5L6 8l.59 2.91L4 12l2.59 1.09L6 16l-1.5-1.5L6.5 16l.61-2.91L5 12zm14 0l-2.11-1.09L17.5 8l-1.5 1.5L18 8l-.59 2.91L20 12l-2.59 1.09L18 16l1.5-1.5L17.5 16l-.61-2.91L19 12z"/>
  </svg>
)

export const SeasonalSale: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title,
    discount,
    description,
    primaryColor = '#4CAF50',
    secondaryColor = '#81C784',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    height: '140px',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    borderRadius: '16px',
    position: 'relative',
    overflow: 'hidden',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  // Декоративный круг (как в Flutter)
  const decorativeCircleStyle: React.CSSProperties = {
    position: 'absolute',
    right: '-20px',
    top: '-20px',
    width: '100px',
    height: '100px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '50%'
  }

  const contentStyle: React.CSSProperties = {
    padding: '20px',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    zIndex: 1
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '8px'
  }

  const labelStyle: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: '8px'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#FFFFFF',
    margin: 0,
    marginBottom: '4px'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.9)',
    margin: 0,
    flex: 1
  }

  const badgeStyle: React.CSSProperties = {
    padding: '6px 12px',
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    fontSize: '12px',
    fontWeight: 'bold',
    color: primaryColor,
    display: 'inline-block',
    alignSelf: 'flex-start'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Декоративный круг */}
      <div style={decorativeCircleStyle} />
      
      {/* Контент */}
      <div style={contentStyle}>
        {/* Header с иконкой снежинки */}
        <div style={headerStyle}>
          <SnowflakeIcon className="w-6 h-6 text-white" />
          <span style={labelStyle}>ЗИМНЯЯ РАСПРОДАЖА</span>
        </div>

        {/* Заголовок */}
        <h3 style={titleStyle}>{title}</h3>
        
        {/* Описание */}
        <p style={descriptionStyle}>{description}</p>

        {/* Spacer - занимает оставшееся место */}
        <div style={{ flex: 1 }} />

        {/* Badge со скидкой */}
        <div style={badgeStyle}>
          Скидка до {discount}
        </div>
      </div>
    </div>
  )
} 