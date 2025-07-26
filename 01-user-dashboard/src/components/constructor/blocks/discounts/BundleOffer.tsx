'use client'

/**
 * 🎁 BUNDLE OFFER - Комплектное предложение (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * С иконкой подарка и информацией об экономии
 */

import React from 'react'
import { GiftIcon } from '@heroicons/react/24/outline'
import { DiscountProps } from './types'

export const BundleOffer: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title,
    discount,
    description,
    primaryColor = '#8BC34A',
    onTap
  } = data

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '16px',
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    border: `1px solid ${primaryColor}4D`, // 30% opacity
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '8px'
  }

  const labelStyle: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: 'bold',
    color: primaryColor,
    marginLeft: '8px'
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
    marginBottom: '12px'
  }

  const savingsContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center'
  }

  const savingsLabelStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#666666',
    marginRight: '4px'
  }

  const savingsValueStyle: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: 'bold',
    color: primaryColor
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Header с иконкой подарка */}
      <div style={headerStyle}>
        <GiftIcon 
          className="w-6 h-6" 
          style={{ color: primaryColor }}
        />
        <span style={labelStyle}>КОМПЛЕКТНОЕ ПРЕДЛОЖЕНИЕ</span>
      </div>

      {/* Заголовок */}
      <h3 style={titleStyle}>{title}</h3>
      
      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Экономия */}
      <div style={savingsContainerStyle}>
        <span style={savingsLabelStyle}>Экономия:</span>
        <span style={savingsValueStyle}>{discount}</span>
      </div>
    </div>
  )
} 