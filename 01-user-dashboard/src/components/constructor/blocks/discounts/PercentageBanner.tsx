'use client'

/**
 * 💰 PERCENTAGE BANNER - Банер с процентной скидкой (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * Градиентный банер с круглым индикатором скидки
 */

import React from 'react'
import { DiscountProps } from './types'

export const PercentageBanner: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title,
    discount,
    description,
    primaryColor = '#FF5722',
    secondaryColor = '#FF8A65',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '20px',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    borderRadius: '16px',
    boxShadow: `0 4px 8px ${primaryColor}4D`, // 30% opacity
    display: 'flex',
    alignItems: 'center',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const circleStyle: React.CSSProperties = {
    width: '80px',
    height: '80px',
    backgroundColor: '#FFFFFF',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    flexShrink: 0
  }

  const discountTextStyle: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: primaryColor
  }

  const contentStyle: React.CSSProperties = {
    marginLeft: '16px',
    flex: 1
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
    marginBottom: '8px'
  }

  const buttonStyle: React.CSSProperties = {
    backgroundColor: '#FFFFFF',
    color: primaryColor,
    border: 'none',
    borderRadius: '8px',
    padding: '8px 16px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Круглый индикатор скидки */}
      <div style={circleStyle}>
        <span style={discountTextStyle}>{discount}</span>
      </div>

      {/* Контент */}
      <div style={contentStyle}>
        <h3 style={titleStyle}>{title}</h3>
        <p style={descriptionStyle}>{description}</p>
        <button 
          style={buttonStyle}
          onClick={(e) => {
            e.stopPropagation()
            onTap?.()
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#FFFFFF'
          }}
        >
          Получить скидку
        </button>
      </div>
    </div>
  )
} 