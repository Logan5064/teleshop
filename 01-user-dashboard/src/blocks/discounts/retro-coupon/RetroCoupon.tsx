'use client'

/**
 * 🎪 RETRO COUPON - Ретро купон (НОВАЯ СТРУКТУРА)
 * Винтажный дизайн с точечной рамкой
 * С ИНТЕГРАЦИЕЙ teleshop-design-system и Telegram Core
 */

import React from 'react'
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

// SVG Винтажная звезда
const VintageStarIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 .587l3.668 7.568L24 9.306l-6.064 5.828 1.48 8.279L12 19.446l-7.416 3.967 1.481-8.279L.001 9.306l8.331-1.151z"/>
  </svg>
)

export interface RetroCouponData {
  title?: string
  description?: string
  discount?: string
  primaryColor?: string
  secondaryColor?: string
  validUntil?: string
  code?: string
}

export interface RetroCouponProps extends BaseBlockProps {
  data: RetroCouponData
}

export const RetroCoupon: React.FC<RetroCouponProps> = ({
  data,
  className = '',
  style = {},
  onTap
}) => {
  const screenSize = useScreenSize()
  
  const {
    title = 'ВИНТАЖНАЯ СКИДКА',
    description = 'Ретро предложение',
    discount = '30%',
    primaryColor = '#D97706',
    secondaryColor = '#FCD34D',
    validUntil = '31.12.2024',
    code = 'RETRO30'
  } = data || {}

  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    borderRadius: BorderRadius.telegram.card,
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    padding: Spacing.lg,
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    boxShadow: Shadows.telegram.card,
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    border: `3px dashed rgba(255, 255, 255, 0.6)`,
    color: '#FFFFFF',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: Spacing.lg
  }

  const titleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    margin: 0,
    letterSpacing: '2px',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    opacity: 0.9,
    margin: `${Spacing.xs} 0 0 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const centerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: Spacing.lg
  }

  const discountCircleStyle: React.CSSProperties = {
    width: getResponsiveSize(80, screenSize.screenWidth),
    height: getResponsiveSize(80, screenSize.screenWidth),
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '2px solid rgba(255, 255, 255, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md
  }

  const discountTextStyle: React.CSSProperties = {
    fontSize: getResponsiveSize(24, screenSize.screenWidth),
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const starsContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: Spacing.xs,
    opacity: 0.8
  }

  const bottomStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px dashed rgba(255, 255, 255, 0.4)',
    paddingTop: Spacing.md
  }

  const codeStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.xs} ${Spacing.sm}`,
    borderRadius: BorderRadius.telegram.button,
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    letterSpacing: '1px'
  }

  const validUntilStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    opacity: 0.8,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // Hover анимации
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-2px) rotate(1deg)'
    e.currentTarget.style.boxShadow = Shadows.telegram.floating
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0) rotate(0deg)'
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
      {/* Header */}
      <div style={headerStyle}>
        <h3 style={titleStyle}>{title}</h3>
        <p style={descriptionStyle}>{description}</p>
      </div>

      {/* Центральная секция с кругом скидки */}
      <div style={centerStyle}>
        <div style={discountCircleStyle}>
          <span style={discountTextStyle}>{discount}</span>
        </div>
        
        {/* Декоративные звезды */}
        <div style={starsContainerStyle}>
          <VintageStarIcon size={getResponsiveSize(16, screenSize.screenWidth)} />
          <VintageStarIcon size={getResponsiveSize(20, screenSize.screenWidth)} />
          <VintageStarIcon size={getResponsiveSize(16, screenSize.screenWidth)} />
        </div>
      </div>

      {/* Footer с кодом и сроком */}
      <div style={bottomStyle}>
        <div style={codeStyle}>
          {code}
        </div>
        
        <div style={validUntilStyle}>
          до {validUntil}
        </div>
      </div>
    </div>
  )
} 