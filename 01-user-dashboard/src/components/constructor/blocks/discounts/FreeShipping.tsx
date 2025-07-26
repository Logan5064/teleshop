'use client'

/**
 * 🚚 FREE SHIPPING - Бесплатная доставка (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * С иконкой грузовика и голубым акцентом
 */

import React from 'react'
import { TruckIcon } from '@heroicons/react/24/outline'
import { DiscountProps } from './types'

export const FreeShipping: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title,
    description,
    primaryColor = '#00BCD4',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '16px',
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    alignItems: 'center',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const iconContainerStyle: React.CSSProperties = {
    width: '60px',
    height: '60px',
    backgroundColor: `${primaryColor}1A`, // 10% opacity
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '16px',
    flexShrink: 0
  }

  const contentStyle: React.CSSProperties = {
    flex: 1
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2A2A2A',
    margin: 0,
    marginBottom: '4px'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#666666',
    margin: 0,
    marginBottom: '8px'
  }

  const badgeStyle: React.CSSProperties = {
    padding: '4px 12px',
    backgroundColor: primaryColor,
    borderRadius: '12px',
    fontSize: '12px',
    color: '#FFFFFF',
    fontWeight: 'bold',
    display: 'inline-block'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Иконка грузовика */}
      <div style={iconContainerStyle}>
        <TruckIcon 
          className="w-7.5 h-7.5" 
          style={{ color: primaryColor, width: '30px', height: '30px' }}
        />
      </div>

      {/* Контент */}
      <div style={contentStyle}>
        <h3 style={titleStyle}>{title}</h3>
        <p style={descriptionStyle}>{description}</p>
        <div style={badgeStyle}>
          БЕСПЛАТНО
        </div>
      </div>
    </div>
  )
} 