'use client'

/**
 * ☀️ SPRING SALE - Весенняя акция (ТОЧНАЯ КОПИЯ СО СКРИНШОТА)
 * Зеленый градиент с солнцем и кодом SPRING30
 */

import React from 'react'
import { DiscountProps } from './types'

// SVG Солнце (как на скриншоте)
const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
  </svg>
)

export const SpringSale: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title = 'Весенняя акция',
    description = 'Встречаем весну со скидками',
    discount = '30%',
    primaryColor = '#4ADE80',
    secondaryColor = '#86EFAC',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '20px',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    borderRadius: '16px',
    color: '#FFFFFF',
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    margin: 0
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    opacity: 0.9,
    margin: '4px 0 20px 0'
  }

  const bottomStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const codeStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: 'bold',
    backdropFilter: 'blur(10px)'
  }

  const discountStyle: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: 'bold'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Header с солнцем */}
      <div style={headerStyle}>
        <SunIcon className="w-6 h-6 text-white" />
        <span style={titleStyle}>{title}</span>
      </div>

      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Bottom с кодом и скидкой */}
      <div style={bottomStyle}>
        <div style={codeStyle}>
          SPRING30
        </div>
        
        <div style={discountStyle}>
          {discount}
        </div>
      </div>
    </div>
  )
} 