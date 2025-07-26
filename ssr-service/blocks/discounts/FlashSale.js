/**
 * ⚡ FLASH SALE - SSR версия для server-side rendering
 * Точная копия Frontend блока с настоящими SVG иконками
 */

const React = require('react')

// 🎨 Design System константы (точные копии из frontend)
const TelegramColors = {
  background: '#FFFFFF',
  secondaryBackground: '#F0F0F0',
  text: '#000000',
  hint: '#999999',
  link: '#007AFF',
  button: '#007AFF',
  buttonText: '#FFFFFF',
  destructive: '#FF3B30'
}

const Shadows = {
  telegram: {
    card: '0 4px 16px rgba(0, 0, 0, 0.15)',
    floating: '0 8px 24px rgba(0, 0, 0, 0.15)'
  }
}

const BorderRadius = {
  telegram: {
    button: '12px',
    card: '16px',
    modal: '20px',
    avatar: '50%'
  }
}

const Spacing = {
  xs: '4px',
  sm: '8px', 
  md: '16px',
  lg: '24px',
  xl: '32px',
  telegram: {
    mini: '2px',
    small: '6px',
    normal: '12px',
    medium: '18px',
    large: '24px',
    huge: '36px'
  }
}

const Transitions = {
  all: 'all 0.2s ease'
}

const FontSizes = {
  xs: '12px',
  sm: '14px', 
  base: '16px',
  lg: '18px',
  telegram: {
    small: '13px',
    normal: '16px',
    large: '18px'
  }
}

const FontWeights = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700'
}

// ⚡ Настоящая SVG иконка молнии (точная копия из frontend)
const LightningIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M6.09 13.28h3.09L7.5 18l4.5-5.28h-3.09L10.5 6z'
    }),
    React.createElement('path', {
      d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.41 15.09L7.5 18l1.41-3.59H6.09L9 9.91 16.5 6l-1.41 3.59h2.82L15 14.09z'
    })
  )
}

// Адаптивные размеры (упрощенная версия getResponsiveSize)
const getResponsiveSize = (baseSize, screenWidth = 390) => {
  if (screenWidth < 320) return Math.floor(baseSize * 0.8)
  if (screenWidth < 375) return Math.floor(baseSize * 0.9)
  if (screenWidth > 480) return Math.floor(baseSize * 1.1)
  return baseSize
}

// 🎯 Главный компонент FlashSale (точная копия структуры frontend)
const FlashSale = ({ data = {} }) => {
  const {
    title = '⚡ FLASH SALE',
    description = 'Мгновенные скидки',
    discount = '60%',
    primaryColor = '#F59E0B',
    secondaryColor = '#FDE68A',
    oldPrice = '1999₽',
    newPrice = '799₽'
  } = data

  const screenWidth = 390 // Симуляция экрана

  const containerStyle = {
    margin: `${Spacing.sm} 0`,
    borderRadius: BorderRadius.telegram.card,
    position: 'relative',
    cursor: 'default',
    padding: Spacing.lg,
    color: '#FFFFFF',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    boxShadow: Shadows.telegram.card,
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    overflow: 'hidden'
  }

  const lightningBgStyle = {
    position: 'absolute',
    top: '50%',
    right: '10px',
    transform: 'translateY(-50%)',
    fontSize: getResponsiveSize(60, screenWidth) + 'px',
    opacity: 0.2,
    pointerEvents: 'none'
  }

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md
  }

  const titleStyle = {
    fontSize: FontSizes.telegram.normal,
    fontWeight: FontWeights.bold,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle = {
    fontSize: FontSizes.telegram.small,
    opacity: 0.9,
    margin: `${Spacing.xs} 0 ${Spacing.lg} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const contentStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const pricesStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: Spacing.xs
  }

  const oldPriceStyle = {
    fontSize: FontSizes.telegram.small,
    textDecoration: 'line-through',
    opacity: 0.7,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const newPriceStyle = {
    fontSize: FontSizes.telegram.normal,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const discountBadgeStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.sm} ${Spacing.md}`,
    borderRadius: BorderRadius.telegram.button,
    fontSize: getResponsiveSize(24, screenWidth) + 'px',
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  return React.createElement('div', {
    style: containerStyle
  }, [
    // Фоновая молния
    React.createElement('div', {
      key: 'lightning-bg',
      style: lightningBgStyle
    }, '⚡'),

    // Header с молнией
    React.createElement('div', {
      key: 'header',
      style: headerStyle
    }, [
      React.createElement(LightningIcon, { 
        key: 'icon', 
        size: getResponsiveSize(24, screenWidth) 
      }),
      React.createElement('span', {
        key: 'title',
        style: titleStyle
      }, title)
    ]),

    // Описание
    React.createElement('p', {
      key: 'description',
      style: descriptionStyle
    }, description),

    // Цены и скидка
    React.createElement('div', {
      key: 'content',
      style: contentStyle
    }, [
      // Цены
      React.createElement('div', {
        key: 'prices',
        style: pricesStyle
      }, [
        React.createElement('div', {
          key: 'old-price',
          style: oldPriceStyle
        }, oldPrice),
        React.createElement('div', {
          key: 'new-price',
          style: newPriceStyle
        }, newPrice)
      ]),
      
      // Скидочный бейдж
      React.createElement('div', {
        key: 'discount-badge',
        style: discountBadgeStyle
      }, '-' + discount)
    ])
  ])
}

module.exports = FlashSale 