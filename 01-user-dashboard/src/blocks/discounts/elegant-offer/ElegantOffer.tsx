'use client'

/**
 * ✨ ELEGANT OFFER - Элегантное предложение (НОВАЯ СТРУКТУРА)
 * Градиент с элегантным дизайном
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

// SVG Звезда
const StarIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
)

export interface ElegantOfferData {
  title?: string
  description?: string
  discount?: string
  primaryColor?: string
  secondaryColor?: string
  buttonText?: string
}

export interface ElegantOfferProps extends BaseBlockProps {
  data: ElegantOfferData
}

export const ElegantOffer: React.FC<ElegantOfferProps> = ({
  data,
  className = '',
  style = {},
  onTap
}) => {
  const screenSize = useScreenSize()
  
  const {
    title = 'Эксклюзивное предложение',
    description = 'Только для VIP клиентов',
    discount = '40%',
    primaryColor = '#6366F1',
    secondaryColor = '#8B5CF6',
    buttonText = 'Получить скидку'
  } = data || {}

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
    overflow: 'hidden',
    ...style
  }

  const decorativeElementStyle: React.CSSProperties = {
    position: 'absolute',
    top: '-50px',
    right: '-50px',
    width: '100px',
    height: '100px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '50%',
    pointerEvents: 'none'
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

  const contentStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }

  const leftSideStyle: React.CSSProperties = {
    flex: 1
  }

  const discountStyle: React.CSSProperties = {
    fontSize: getResponsiveSize(36, screenSize.screenWidth),
    fontWeight: FontWeights.bold,
    marginBottom: Spacing.sm,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const buttonStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.sm} ${Spacing.lg}`,
    borderRadius: BorderRadius.telegram.button,
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.semibold,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    color: 'white',
    cursor: 'pointer',
    transition: Transitions.all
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

  const handleButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'
  }

  const handleButtonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Декоративный элемент */}
      <div style={decorativeElementStyle} />

      {/* Header со звездой */}
      <div style={headerStyle}>
        <StarIcon size={getResponsiveSize(24, screenSize.screenWidth)} />
        <span style={titleStyle}>{title}</span>
      </div>

      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Основной контент */}
      <div style={contentStyle}>
        <div style={leftSideStyle}>
          <div style={discountStyle}>{discount}</div>
          
          <button 
            style={buttonStyle}
            onClick={(e) => {
              e.stopPropagation()
              onTap?.()
            }}
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonLeave}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  )
} 