'use client'

/**
 * 📱 TELEGRAM COMPONENTS
 * Основные компоненты для Telegram Web App (портированы из Flutter)
 */

import React from 'react'
import { 
  TelegramColors, 
  FontSizes, 
  Heights, 
  BorderRadius, 
  Shadows,
  Spacing,
  FontFamilies,
  FontWeights,
  getResponsiveSize,
  Transitions
} from '../../lib/teleshop-design-system'

// ============ ТИПЫ ============

export enum TelegramTextStyle {
  headline = 'headline',
  title = 'title', 
  subtitle = 'subtitle',
  body = 'body',
  caption = 'caption',
  button = 'button'
}

export enum TelegramButtonSize {
  small = 'small',
  medium = 'medium',
  large = 'large'
}

export enum TelegramButtonStyle {
  primary = 'primary',
  secondary = 'secondary', 
  outline = 'outline',
  destructive = 'destructive'
}

interface TelegramTextProps {
  children: React.ReactNode
  style?: TelegramTextStyle
  maxLines?: number
  textAlign?: 'left' | 'center' | 'right'
  responsive?: boolean
  className?: string
}

interface TelegramButtonProps {
  children: React.ReactNode
  onPress?: () => void
  size?: TelegramButtonSize
  style?: TelegramButtonStyle
  fullWidth?: boolean
  icon?: React.ReactNode
  disabled?: boolean
  loading?: boolean
  className?: string
}

interface TelegramCardProps {
  children: React.ReactNode
  padding?: string
  margin?: string
  backgroundColor?: string
  elevation?: number
  borderRadius?: string
  onPress?: () => void
  withShadow?: boolean
  height?: string
  width?: string
  className?: string
}

// ============ КОМПОНЕНТЫ ============

/**
 * Базовый текст для Telegram Web App с правильным overflow и размерами
 */
export const TelegramText: React.FC<TelegramTextProps> = ({
  children,
  style = TelegramTextStyle.body,
  maxLines,
  textAlign = 'left',
  responsive = true,
  className = '',
  ...props
}) => {
  const [screenWidth, setScreenWidth] = React.useState(window.innerWidth)

  React.useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getTextStyle = (): React.CSSProperties => {
    let fontSize: string
    let fontWeight: number
    let color = TelegramColors.text

    switch (style) {
      case TelegramTextStyle.headline:
        fontSize = FontSizes.telegram.headline
        fontWeight = FontWeights.bold
        break
      case TelegramTextStyle.title:
        fontSize = FontSizes.telegram.title
        fontWeight = FontWeights.semibold
        break
      case TelegramTextStyle.subtitle:
        fontSize = FontSizes.telegram.subtitle
        fontWeight = FontWeights.medium
        break
      case TelegramTextStyle.body:
        fontSize = FontSizes.telegram.body
        fontWeight = FontWeights.normal
        break
      case TelegramTextStyle.caption:
        fontSize = FontSizes.telegram.caption
        fontWeight = FontWeights.normal
        color = TelegramColors.hint
        break
      case TelegramTextStyle.button:
        fontSize = FontSizes.telegram.body
        fontWeight = FontWeights.semibold
        color = TelegramColors.buttonText
        break
    }

    if (responsive) {
      const responsiveScale = getResponsiveSize(1, screenWidth)
      fontSize = `${parseFloat(fontSize) * responsiveScale}px`
    }

    return {
      fontSize,
      fontWeight,
      color,
      lineHeight: 1.4,
      fontFamily: FontFamilies.telegram,
      textAlign,
      ...(maxLines && {
        display: '-webkit-box',
        WebkitLineClamp: maxLines,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }),
      ...(maxLines === 1 && {
        display: 'block',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      })
    }
  }

  return (
    <span 
      className={className}
      style={getTextStyle()}
      {...props}
    >
      {children}
    </span>
  )
}

/**
 * Базовая кнопка для Telegram Web App
 */
export const TelegramButton: React.FC<TelegramButtonProps> = ({
  children,
  onPress,
  size = TelegramButtonSize.medium,
  style = TelegramButtonStyle.primary,
  fullWidth = true,
  icon,
  disabled = false,
  loading = false,
  className = '',
  ...props
}) => {
  const [screenWidth, setScreenWidth] = React.useState(window.innerWidth)

  React.useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getButtonConfig = () => {
    let height: string
    switch (size) {
      case TelegramButtonSize.small:
        height = Heights.button.sm
        break
      case TelegramButtonSize.medium:
        height = Heights.button.md
        break
      case TelegramButtonSize.large:
        height = Heights.button.lg
        break
    }

    let config: React.CSSProperties
    switch (style) {
      case TelegramButtonStyle.primary:
        config = {
          backgroundColor: TelegramColors.button,
          color: TelegramColors.buttonText,
          border: 'none',
          boxShadow: Shadows.telegram.button,
        }
        break
      case TelegramButtonStyle.secondary:
        config = {
          backgroundColor: TelegramColors.secondaryBackground,
          color: TelegramColors.text,
          border: 'none',
          boxShadow: Shadows.sm,
        }
        break
      case TelegramButtonStyle.outline:
        config = {
          backgroundColor: 'transparent',
          color: TelegramColors.button,
          border: `1px solid ${TelegramColors.button}`,
          boxShadow: 'none',
        }
        break
      case TelegramButtonStyle.destructive:
        config = {
          backgroundColor: TelegramColors.destructive,
          color: TelegramColors.buttonText,
          border: 'none',
          boxShadow: Shadows.sm,
        }
        break
    }

    const responsiveScale = getResponsiveSize(1, screenWidth)
    const responsivePadding = `0 ${parseFloat(Spacing.lg) * responsiveScale}px`

    return {
      ...config,
      height,
      borderRadius: BorderRadius.telegram.button,
      padding: responsivePadding,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: FontFamilies.telegram,
      fontWeight: FontWeights.medium,
      fontSize: FontSizes.telegram.body,
      transition: Transitions.all,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: icon ? Spacing.sm : 0,
      width: fullWidth ? '100%' : 'auto',
      ...(loading && {
        opacity: 0.7,
        cursor: 'wait'
      })
    }
  }

  const handleClick = () => {
    if (!disabled && !loading && onPress) {
      onPress()
    }
  }

  return (
    <button
      className={className}
      style={getButtonConfig()}
      onClick={handleClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div style={{
          width: '16px',
          height: '16px', 
          border: '2px solid transparent',
          borderTop: '2px solid currentColor',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      ) : (
        <>
          {icon && <span>{icon}</span>}
          <span>{children}</span>
        </>
      )}
    </button>
  )
}

/**
 * Базовая карточка для Telegram Web App
 */
export const TelegramCard: React.FC<TelegramCardProps> = ({
  children,
  padding,
  margin,
  backgroundColor = TelegramColors.background,
  elevation,
  borderRadius: customBorderRadius,
  onPress,
  withShadow = true,
  height,
  width,
  className = '',
  ...props
}) => {
  const [screenWidth, setScreenWidth] = React.useState(window.innerWidth)

  React.useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getCardStyle = (): React.CSSProperties => {
    const responsiveScale = getResponsiveSize(1, screenWidth)
    const responsivePadding = padding || `${parseFloat(Spacing.lg) * responsiveScale}px`

    return {
      width,
      height,
      padding: responsivePadding,
      margin,
      backgroundColor,
      borderRadius: customBorderRadius || BorderRadius.telegram.card,
      boxShadow: withShadow ? (elevation ? `0 ${elevation}px ${elevation * 2}px rgba(0,0,0,0.1)` : Shadows.telegram.card) : 'none',
      cursor: onPress ? 'pointer' : 'default',
      transition: Transitions.all,
      position: 'relative',
      overflow: 'hidden',
      ...(onPress && {
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: withShadow ? Shadows.telegram.floating : 'none',
        }
      })
    }
  }

  const handleClick = () => {
    if (onPress) {
      onPress()
    }
  }

  return (
    <div
      className={className}
      style={getCardStyle()}
      onClick={handleClick}
      role={onPress ? 'button' : 'article'}
      tabIndex={onPress ? 0 : -1}
      onKeyDown={(e) => {
        if (onPress && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onPress()
        }
      }}
      {...props}
    >
      {children}
    </div>
  )
}

// ============ STYLED COMPONENTS FOR ANIMATIONS ============

// Добавляем CSS для анимации загрузки в head
if (typeof document !== 'undefined') {
  const style = document.createElement('style')
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `
  document.head.appendChild(style)
} 