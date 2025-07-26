'use client'

/**
 * ⚡ FLASH SALE - Флеш распродажа (НОВАЯ СТРУКТУРА)
 * Яркий градиент с молнией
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

// SVG Молния
const LightningIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6.09 13.28h3.09L7.5 18l4.5-5.28h-3.09L10.5 6z"/>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.41 15.09L7.5 18l1.41-3.59H6.09L9 9.91 16.5 6l-1.41 3.59h2.82L15 14.09z"/>
  </svg>
)

export interface FlashSaleData {
  title?: string
  description?: string
  discount?: string
  primaryColor?: string
  secondaryColor?: string
  oldPrice?: string
  newPrice?: string
}

export interface FlashSaleProps extends BaseBlockProps {
  data: FlashSaleData
}

export const FlashSale: React.FC<FlashSaleProps> = ({
  data,
  className = '',
  style = {},
  onTap
}) => {
  const screenSize = useScreenSize()
  
  const {
    title = '⚡ FLASH SALE',
    description = 'Мгновенные скидки',
    discount = '60%',
    primaryColor = '#F59E0B',
    secondaryColor = '#FDE68A',
    oldPrice = '1999₽',
    newPrice = '799₽'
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

  const lightningBgStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    right: '10px',
    transform: 'translateY(-50%)',
    fontSize: getResponsiveSize(60, screenSize.screenWidth),
    opacity: 0.2,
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
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const pricesStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: Spacing.xs
  }

  const oldPriceStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    textDecoration: 'line-through',
    opacity: 0.7,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const newPriceStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const discountBadgeStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.sm} ${Spacing.md}`,
    borderRadius: BorderRadius.telegram.button,
    fontSize: getResponsiveSize(24, screenSize.screenWidth),
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // Hover анимации
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'
    e.currentTarget.style.boxShadow = Shadows.telegram.floating
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0) scale(1)'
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
      {/* Фоновая молния */}
      <div style={lightningBgStyle}>⚡</div>

      {/* Header с молнией */}
      <div style={headerStyle}>
        <LightningIcon size={getResponsiveSize(24, screenSize.screenWidth)} />
        <span style={titleStyle}>{title}</span>
      </div>

      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Цены и скидка */}
      <div style={contentStyle}>
        <div style={pricesStyle}>
          <div style={oldPriceStyle}>{oldPrice}</div>
          <div style={newPriceStyle}>{newPrice}</div>
        </div>
        
        <div style={discountBadgeStyle}>
          -{discount}
        </div>
      </div>
    </div>
  )
} 