'use client'

/**
 * ⏳ RETRO COUPON - Ретро купон (ТОЧНАЯ КОПИЯ СО СКРИНШОТА)
 * Винтажный стиль с бежевыми тонами и песочными часами
 */

import React from 'react'
import { DiscountProps } from './types'

// SVG Песочные часы (винтажная иконка)
const HourglassIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z"/>
  </svg>
)

export const RetroCoupon: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title = 'Промокод дня',
    description = 'Специальное предложение',
    discount = '25%',
    primaryColor = '#92400E',
    secondaryColor = '#FEF3C7',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '20px',
    backgroundColor: secondaryColor,
    borderRadius: '16px',
    border: `2px solid ${primaryColor}30`,
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '8px'
  }

  const iconContainerStyle: React.CSSProperties = {
    width: '32px',
    height: '32px',
    color: primaryColor
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: primaryColor,
    margin: 0
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#92400E',
    opacity: 0.8,
    margin: '0 0 16px 0'
  }

  const bottomStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const codeStyle: React.CSSProperties = {
    backgroundColor: '#FDE68A',
    color: primaryColor,
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: `1px solid ${primaryColor}30`
  }

  const discountBadgeStyle: React.CSSProperties = {
    backgroundColor: primaryColor,
    color: '#FFFFFF',
    padding: '10px 16px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Header с иконкой песочных часов */}
      <div style={headerStyle}>
        <div style={iconContainerStyle}>
          <HourglassIcon className="w-8 h-8" />
        </div>
        <h3 style={titleStyle}>{title}</h3>
      </div>

      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Bottom с кодом и скидкой */}
      <div style={bottomStyle}>
        <div style={codeStyle}>
          TODAY25
        </div>
        
        <div style={discountBadgeStyle}>
          {discount}
        </div>
      </div>
    </div>
  )
} 