'use client'

/**
 * 🎫 ELEGANT OFFER - Элегантное предложение (ТОЧНАЯ КОПИЯ СО СКРИНШОТА)
 * Светлый купон на скидку с кодом SAVE500
 */

import React from 'react'
import { DiscountProps } from './types'

export const ElegantOffer: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title = 'Купон на скидку',
    description = 'Получите 500₽ скидки',
    discount = '500₽',
    primaryColor = '#E879F9',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '24px',
    backgroundColor: '#FAF5FF',
    borderRadius: '16px',
    border: '2px dashed rgba(232, 121, 249, 0.3)',
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1F2937',
    margin: 0,
    marginBottom: '8px',
    textAlign: 'center'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#6B7280',
    margin: 0,
    marginBottom: '24px',
    textAlign: 'center'
  }

  const bottomStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const codeContainerStyle: React.CSSProperties = {
    backgroundColor: 'rgba(232, 121, 249, 0.1)',
    padding: '8px 16px',
    borderRadius: '20px',
    border: '1px solid rgba(232, 121, 249, 0.2)'
  }

  const codeStyle: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: 'bold',
    color: primaryColor,
    letterSpacing: '1px'
  }

  const discountCircleStyle: React.CSSProperties = {
    width: '80px',
    height: '80px',
    backgroundColor: 'rgba(232, 121, 249, 0.1)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid rgba(232, 121, 249, 0.3)'
  }

  const discountTextStyle: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: primaryColor
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Заголовок */}
      <h3 style={titleStyle}>{title}</h3>
      
      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Bottom с кодом и кругом скидки */}
      <div style={bottomStyle}>
        <div style={codeContainerStyle}>
          <div style={codeStyle}>
            SAVE500
          </div>
        </div>
        
        <div style={discountCircleStyle}>
          <div style={discountTextStyle}>
            {discount}
          </div>
        </div>
      </div>
    </div>
  )
} 