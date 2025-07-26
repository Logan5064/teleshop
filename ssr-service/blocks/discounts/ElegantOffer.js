/**
 * ✨ ELEGANT OFFER - SSR версия для server-side rendering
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

// ✨ Настоящая SVG иконка звезды (точная копия из frontend)
const StarIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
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

// 🎯 Главный компонент ElegantOffer (точная копия структуры frontend)
const ElegantOffer = ({ data = {} }) => {
  const {
    title = 'Эксклюзивное предложение',
    description = 'Только для VIP клиентов',
    discount = '40%',
    primaryColor = '#6366F1',
    secondaryColor = '#8B5CF6',
    buttonText = 'Получить скидку'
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

  const decorativeElementStyle = {
    position: 'absolute',
    top: '-50px',
    right: '-50px',
    width: '100px',
    height: '100px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '50%',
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
    alignItems: 'center',
    justifyContent: 'space-between'
  }

  const leftSideStyle = {
    flex: 1
  }

  const discountStyle = {
    fontSize: getResponsiveSize(36, screenWidth) + 'px',
    fontWeight: FontWeights.bold,
    marginBottom: Spacing.sm,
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
    // Декоративный элемент
    React.createElement('div', {
      key: 'decorative',
      style: decorativeElementStyle
    }),

    // Header со звездой
    React.createElement('div', {
      key: 'header',
      style: headerStyle
    }, [
      React.createElement(StarIcon, { 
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

    // Контент с скидкой и кнопкой
    React.createElement('div', {
      key: 'content',
      style: contentStyle
    }, [
      // Левая сторона со скидкой и кнопкой
      React.createElement('div', {
        key: 'left-side',
        style: leftSideStyle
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
  ])
}

module.exports = ElegantOffer 