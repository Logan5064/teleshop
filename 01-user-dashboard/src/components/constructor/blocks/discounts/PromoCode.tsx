'use client'

/**
 * 🏷️ PROMO CODE - Промокод (ТОЧНАЯ КОПИЯ СО СКРИНШОТА)
 * Белый виджет с кодом и синей кнопкой копирования
 */

import React, { useState } from 'react'
import { TagIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline'
import { DiscountProps } from './types'

export const PromoCode: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title = 'Промокод дня',
    description = 'Специальное предложение',
    discount = '25%',
    primaryColor = '#3B82F6',
    onTap
  } = data

  const [copied, setCopied] = useState(false)
  const promoCode = 'TODAY25'

  const handleCopyCode = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(promoCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy code')
    }
  }

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '16px',
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    border: '1px solid rgba(0, 0, 0, 0.1)',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px'
  }

  const iconContainerStyle: React.CSSProperties = {
    width: '40px',
    height: '40px',
    backgroundColor: '#E3F2FD',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }

  const textContainerStyle: React.CSSProperties = {
    flex: 1
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1F2937',
    margin: 0,
    marginBottom: '2px'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#6B7280',
    margin: 0
  }

  const discountBadgeStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: primaryColor
  }

  const codeContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px'
  }

  const codeStyle: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1F2937',
    letterSpacing: '2px',
    fontFamily: 'monospace'
  }

  const copyButtonStyle: React.CSSProperties = {
    backgroundColor: primaryColor,
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '8px',
    padding: '8px 16px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.2s ease'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Header */}
      <div style={headerStyle}>
        <div style={iconContainerStyle}>
          <TagIcon className="w-5 h-5" style={{ color: primaryColor }} />
        </div>
        
        <div style={textContainerStyle}>
          <h3 style={titleStyle}>{title}</h3>
          <p style={descriptionStyle}>{description}</p>
        </div>

        <div style={discountBadgeStyle}>
          {discount}
        </div>
      </div>

      {/* Код и кнопка копирования */}
      <div style={codeContainerStyle}>
        <div style={codeStyle}>
          {promoCode}
        </div>

        <button 
          style={copyButtonStyle}
          onClick={handleCopyCode}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#2563EB'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = primaryColor
          }}
        >
          <ClipboardDocumentIcon className="w-4 h-4" />
          {copied ? 'Скопировано!' : 'Копировать'}
        </button>
      </div>
    </div>
  )
} 