'use client'

/**
 * 🎟️ PROMO CODE - Промо-код (НОВАЯ СТРУКТУРА)
 * Фиолетовый градиент с кодом скидки
 * С ИНТЕГРАЦИЕЙ teleshop-design-system и Telegram Core
 */

import React, { useState } from 'react'
import { BaseBlockProps } from '../../shared/types'
import { 
  TelegramColors,
  Shadows,
  BorderRadius,
  Spacing,
  Transitions,
  FontSizes,
  FontWeights,
  getResponsiveSize
} from '../../../lib/teleshop-design-system'
import { useScreenSize } from '../../../components/telegram'

// SVG Билет/купон
const TicketIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M22,10a1,1,0,0,0-1-1H20V7a3,3,0,0,0-3-3H7A3,3,0,0,0,4,7V9H3a1,1,0,0,0-1,1v4a1,1,0,0,0,1,1H4v2a3,3,0,0,0,3,3H17a3,3,0,0,0,3-3V15h1a1,1,0,0,0,1-1ZM18,7V9H6V7A1,1,0,0,1,7,6H17A1,1,0,0,1,18,7ZM4,13V11H6v2Zm14,4a1,1,0,0,1-1,1H7a1,1,0,0,1-1-1V15H18ZM20,13H18V11h2Z"/>
  </svg>
)

// SVG Copy
const CopyIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20 2H10c-1.103 0-2 .897-2 2v4H4c-1.103 0-2 .897-2 2v10c0 1.103.897 2 2 2h10c1.103 0 2-.897 2-2v-4h4c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2zM4 20V10h10l.002 10H4zm16-6h-4v-4c0-1.103-.897-2-2-2h-4V4h10v10z"/>
  </svg>
)

export interface PromoCodeData {
  title?: string
  description?: string
  discount?: string
  primaryColor?: string
  secondaryColor?: string
  code?: string
}

export interface PromoCodeProps extends BaseBlockProps {
  data: PromoCodeData
}

export const PromoCode: React.FC<PromoCodeProps> = ({
  data,
  className = '',
  style = {},
  onTap
}) => {
  const screenSize = useScreenSize()
  const [copied, setCopied] = useState(false)
  
  const {
    title = 'Промо-код',
    description = 'Скидка 25% на первый заказ',
    discount = '25%',
    primaryColor = '#8B5CF6',
    secondaryColor = '#A78BFA',
    code = 'FIRST25'
  } = data || {}

  const handleCopyCode = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      // Fallback для старых браузеров
      const textArea = document.createElement('textarea')
      textArea.value = code
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    borderRadius: BorderRadius.telegram.card,
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    padding: Spacing.lg,
    color: '#FFFFFF',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    boxShadow: Shadows.telegram.card,
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md
  }

  const titleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    opacity: 0.9,
    margin: `${Spacing.xs} 0 ${Spacing.lg} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const bottomStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const codeContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.sm} ${Spacing.md}`,
    borderRadius: BorderRadius.telegram.button,
    cursor: 'pointer'
  }

  const codeTextStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    letterSpacing: '1px'
  }

  const copyButtonStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.xs,
    opacity: copied ? 0.7 : 1,
    transition: Transitions.all
  }

  const discountStyle: React.CSSProperties = {
    fontSize: getResponsiveSize(28, screenSize.screenWidth),
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // Hover анимации
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-2px)'
    e.currentTarget.style.boxShadow = Shadows.telegram.floating
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0)'
    e.currentTarget.style.boxShadow = Shadows.telegram.card
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Header с билетом */}
      <div style={headerStyle}>
        <TicketIcon size={getResponsiveSize(24, screenSize.screenWidth)} />
        <span style={titleStyle}>{title}</span>
      </div>

      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Bottom с кодом и скидкой */}
      <div style={bottomStyle}>
        <div style={codeContainerStyle} onClick={handleCopyCode}>
          <span style={codeTextStyle}>{code}</span>
          <div style={copyButtonStyle}>
            <CopyIcon size={getResponsiveSize(16, screenSize.screenWidth)} />
            <span style={{ fontSize: FontSizes.telegram.caption, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              {copied ? 'Скопировано!' : 'Скопировать'}
            </span>
          </div>
        </div>
        
        <div style={discountStyle}>
          {discount}
        </div>
      </div>
    </div>
  )
} 