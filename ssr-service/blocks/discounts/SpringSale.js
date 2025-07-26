/**
 * 🌸 SPRING SALE - SSR версия для server-side rendering
 * ТОЧНАЯ КОПИЯ Frontend блока с полной design system
 */

const React = require('react')

// 🎨 Design System константы (ПОЛНЫЕ копии из frontend)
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

// 🌸 Настоящая SVG иконка цветка (точная копия из frontend)
const FlowerIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M12 2l1.09 3.26L17 3l-1.74 3.32L19 7l-3.76.64L17 11l-3.5-1.5L12 13l-1.5-3.5L7 11l1.76-3.36L5 7l3.74-.68L7 3l3.91 2.26L12 2zm0 8.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5z'
    })
  )
}

// Адаптивные размеры
const getResponsiveSize = (baseSize, screenWidth = 390) => {
  if (screenWidth < 320) return Math.floor(baseSize * 0.8)
  if (screenWidth < 375) return Math.floor(baseSize * 0.9)
  if (screenWidth > 480) return Math.floor(baseSize * 1.1)
  return baseSize
}

// 🌸 SpringSale компонент (ТОЧНАЯ копия frontend структуры)
const SpringSale = ({ data = {} }) => {
  const {
    title = 'Весенняя скидка',
    description = 'Скидки до 50% на новую коллекцию',
    discount = '50%',
    primaryColor = '#10B981',
    secondaryColor = '#34D399',
    buttonText = 'Подробнее'
  } = data

  const screenWidth = 390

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
    fontFamily: 'system-ui, -apple-system, sans-serif'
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

  const discountStyle = {
    fontSize: getResponsiveSize(36, screenWidth) + 'px',
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const buttonStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.sm} ${Spacing.lg}`,
    borderRadius: BorderRadius.telegram.button,
    fontSize: FontSizes.telegram.small,
    fontWeight: FontWeights.semibold,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    color: 'white',
    cursor: 'pointer',
    transition: Transitions.all
  }

  return React.createElement('div', {
    style: containerStyle
  }, [
    // Header с цветком
    React.createElement('div', {
      key: 'header',
      style: headerStyle
    }, [
      React.createElement(FlowerIcon, { 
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

    // Контент со скидкой и кнопкой
    React.createElement('div', {
      key: 'content',
      style: contentStyle
    }, [
      React.createElement('div', {
        key: 'discount',
        style: discountStyle
      }, discount),
      React.createElement('button', {
        key: 'button',
        style: buttonStyle
      }, buttonText)
    ])
  ])
}

module.exports = SpringSale 