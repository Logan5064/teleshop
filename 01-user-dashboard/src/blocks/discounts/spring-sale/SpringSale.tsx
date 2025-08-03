'use client'

/**
 * ☀️ SPRING SALE - Весенняя акция (НОВАЯ СТРУКТУРА)
 * Зеленый градиент с солнцем и кодом SPRING30
 * С ИНТЕГРАЦИЕЙ teleshop-design-system, Telegram Core И FRAMER MOTION ✨
 */

import React from 'react'
import { motion } from 'framer-motion'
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
import useConstructorScreenSize from '../../../hooks/useConstructorScreenSize'

// SVG Солнце (как на скриншоте)
const SunIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
  </svg>
)

export interface SpringSaleData {
  title?: string
  description?: string
  discount?: string
  primaryColor?: string
  secondaryColor?: string
  code?: string
}

export interface SpringSaleProps extends BaseBlockProps {
  data: SpringSaleData
}

export const SpringSale: React.FC<SpringSaleProps> = ({
  data,
  className = '',
  style = {},
  onTap
}) => {
  const screenSize = useConstructorScreenSize()
  
  const {
    title = 'Весенняя акция',
    description = 'Встречаем весну со скидками',
    discount = '30%',
    primaryColor = '#4ADE80',
    secondaryColor = '#86EFAC',
    code = 'SPRING30'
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

  const codeStyle: React.CSSProperties = {
    // Telegram glassmorphism эффект
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.xs} ${Spacing.md}`,
    borderRadius: BorderRadius.telegram.button,
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const discountStyle: React.CSSProperties = {
    fontSize: getResponsiveSize(28, screenSize.screenWidth),
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // ✨ FRAMER MOTION АНИМАЦИИ ✨
  const containerVariants = {
    initial: { 
      scale: 1,
      y: 0,
      boxShadow: Shadows.telegram.card,
      transition: { duration: 0.2, ease: 'easeInOut' }
    },
    hover: { 
      scale: 1.02,
      y: -4,
      boxShadow: Shadows.telegram.floating,
      transition: { duration: 0.2, ease: 'easeInOut' }
    },
    tap: { 
      scale: 0.98,
      transition: { duration: 0.1, ease: 'easeInOut' }
    }
  }

  const sunVariants = {
    initial: { 
      rotate: 0,
      transition: {
        duration: 4,
        ease: 'linear',
        repeat: Infinity
      }
    },
    animate: { 
      rotate: 360,
      transition: { 
        duration: 4,
        ease: 'linear',
        repeat: Infinity
      }
    },
    hover: { 
      rotate: 360,
      transition: { 
        duration: 1.5, // Быстрее при hover
        ease: 'linear',
        repeat: Infinity
      }
    }
  }

  const codeVariants = {
    initial: { 
      scale: 1,
      backgroundColor: 'rgba(255, 255, 255, 0.2)'
    },
    hover: { 
      scale: 1.05,
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
      transition: { duration: 0.2 }
    }
  }

  const discountVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.1,
      transition: { 
        duration: 0.3,
        ease: 'easeOut'
      }
    }
  }

  return (
    <motion.div 
      className={className}
      style={containerStyle}
      onClick={onTap}
      variants={containerVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
    >
      {/* Header с анимированным солнцем */}
      <div style={headerStyle}>
        <motion.div
          variants={sunVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
        >
          <SunIcon size={getResponsiveSize(24, screenSize.screenWidth)} />
        </motion.div>
        <span style={titleStyle}>{title}</span>
      </div>

      {/* Описание */}
      <p style={descriptionStyle}>{description}</p>

      {/* Bottom с анимированным кодом и скидкой */}
      <div style={bottomStyle}>
        <motion.div 
          style={codeStyle}
          variants={codeVariants}
          initial="initial"
          whileHover="hover"
        >
          {code}
        </motion.div>
        
        <motion.div 
          style={discountStyle}
          variants={discountVariants}
          initial="initial"
          whileHover="hover"
        >
          {discount}
        </motion.div>
      </div>
    </motion.div>
  )
} 