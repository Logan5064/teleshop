'use client'

/**
 * ⚡ FLASH SALE - Неоновая акция (ТОЧНАЯ КОПИЯ СО СКРИНШОТА)
 * Темный киберпанк дизайн с неоновой сеткой
 */

import React from 'react'
import { DiscountProps } from './types'

export const FlashSale: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title = '⚡ Молниеносная распродажа',
    description = 'FLASH SALE',
    discount = '50% OFF',
    primaryColor = '#06D6A0',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '24px',
    backgroundColor: '#0F172A',
    borderRadius: '16px',
    position: 'relative',
    overflow: 'hidden',
    cursor: onTap ? 'pointer' : 'default',
    border: `1px solid ${primaryColor}`,
    ...style
  }

  // CSS для анимированной сетки
  const gridOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.3,
    backgroundImage: `
      linear-gradient(${primaryColor} 1px, transparent 1px),
      linear-gradient(90deg, ${primaryColor} 1px, transparent 1px)
    `,
    backgroundSize: '20px 20px',
    animation: 'grid-move 20s linear infinite'
  }

  const contentStyle: React.CSSProperties = {
    position: 'relative',
    zIndex: 1,
    textAlign: 'center'
  }

  const flashTextStyle: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: primaryColor,
    margin: 0,
    marginBottom: '8px',
    textShadow: `0 0 10px ${primaryColor}`,
    letterSpacing: '2px'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '16px',
    color: '#94A3B8',
    margin: 0,
    marginBottom: '16px'
  }

  const discountBoxStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '12px 24px',
    backgroundColor: 'transparent',
    border: `2px solid ${primaryColor}`,
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: primaryColor,
    textShadow: `0 0 10px ${primaryColor}`,
    boxShadow: `0 0 20px ${primaryColor}40`
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* CSS анимация для сетки */}
      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(20px, 20px); }
        }
      `}</style>
      
      {/* Неоновая сетка */}
      <div style={gridOverlayStyle} />
      
      {/* Контент */}
      <div style={contentStyle}>
        <h2 style={flashTextStyle}>FLASH SALE</h2>
        <p style={descriptionStyle}>{title}</p>
        
        <div style={discountBoxStyle}>
          {discount}
        </div>
      </div>
    </div>
  )
} 