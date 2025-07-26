'use client'

/**
 * ⭐ MEMBER DISCOUNT - VIP скидка для участников (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * С золотой звездой и VIP статусом
 */

import React from 'react'
import { StarIcon } from '@heroicons/react/24/solid'
import { DiscountProps } from './types'

export const MemberDiscount: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title,
    discount,
    description,
    primaryColor = '#FFD700', // Золотой цвет
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '16px',
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    border: `1px solid ${primaryColor}4D`, // 30% opacity
    display: 'flex',
    alignItems: 'center',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const iconContainerStyle: React.CSSProperties = {
    width: '50px',
    height: '50px',
    backgroundColor: primaryColor,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '16px',
    flexShrink: 0
  }

  const contentStyle: React.CSSProperties = {
    flex: 1
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '4px'
  }

  const vipLabelStyle: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: 'bold',
    color: primaryColor,
    marginRight: '8px'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2A2A2A',
    margin: 0
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#666666',
    margin: 0
  }

  const badgeStyle: React.CSSProperties = {
    padding: '6px 12px',
    backgroundColor: primaryColor,
    borderRadius: '16px',
    fontSize: '14px',
    color: '#FFFFFF',
    fontWeight: 'bold',
    alignSelf: 'flex-start'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Золотая звезда */}
      <div style={iconContainerStyle}>
        <StarIcon className="w-6 h-6 text-white" />
      </div>

      {/* Контент */}
      <div style={contentStyle}>
        {/* Header с VIP меткой */}
        <div style={headerStyle}>
          <span style={vipLabelStyle}>VIP</span>
          <span style={titleStyle}>{title}</span>
        </div>
        
        <p style={descriptionStyle}>{description}</p>
      </div>

      {/* Badge со скидкой */}
      <div style={badgeStyle}>
        {discount}
      </div>
    </div>
  )
} 