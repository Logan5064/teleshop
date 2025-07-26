'use client'

/**
 * ⏰ LIMITED OFFER - Ограниченное предложение (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * С таймером и прогресс-баром продаж
 */

import React from 'react'
import { ClockIcon } from '@heroicons/react/24/outline'
import { DiscountProps } from './types'

export const LimitedOffer: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title,
    discount,
    description,
    primaryColor = '#FF9800',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '20px',
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px'
  }

  const iconContainerStyle: React.CSSProperties = {
    padding: '8px',
    backgroundColor: primaryColor,
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '12px'
  }

  const contentStyle: React.CSSProperties = {
    flex: 1
  }

  const labelStyle: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: 'bold',
    color: primaryColor,
    margin: 0,
    marginBottom: '2px'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2A2A2A',
    margin: 0
  }

  const badgeStyle: React.CSSProperties = {
    padding: '6px 12px',
    backgroundColor: primaryColor,
    borderRadius: '16px',
    fontSize: '14px',
    color: '#FFFFFF',
    fontWeight: 'bold'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#666666',
    margin: '0 0 16px 0'
  }

  const progressContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  }

  const progressBarStyle: React.CSSProperties = {
    flex: 1,
    height: '4px',
    backgroundColor: 'rgba(128, 128, 128, 0.3)', // Изменено: Colors.grey.withOpacity(0.3)
    borderRadius: '2px',
    overflow: 'hidden'
  }

  const progressFillStyle: React.CSSProperties = {
    height: '100%',
    width: '30%',
    backgroundColor: primaryColor,
    borderRadius: '2px',
    transition: 'width 0.3s ease'
  }

  const progressTextStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#666666'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Header с иконкой таймера */}
      <div style={headerStyle}>
        <div style={iconContainerStyle}>
          <ClockIcon className="w-5 h-5 text-white" />
        </div>
        
        <div style={contentStyle}>
          <p style={labelStyle}>ОГРАНИЧЕННОЕ ПРЕДЛОЖЕНИЕ</p>
          <h3 style={titleStyle}>{title}</h3>
        </div>

        <div style={badgeStyle}>
          {discount}
        </div>
      </div>

      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Progress bar */}
      <div style={progressContainerStyle}>
        <div style={progressBarStyle}>
          <div style={progressFillStyle} />
        </div>
        <span style={progressTextStyle}>30% продано</span>
      </div>
    </div>
  )
} 