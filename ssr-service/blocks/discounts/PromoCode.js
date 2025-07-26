/**
 * 🎟️ PROMO CODE - SSR версия для server-side rendering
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

// 🎫 Настоящая SVG иконка билета (точная копия из frontend)
const TicketIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M22,10a1,1,0,0,0-1-1H20V7a3,3,0,0,0-3-3H7A3,3,0,0,0,4,7V9H3a1,1,0,0,0-1,1v4a1,1,0,0,0,1,1H4v2a3,3,0,0,0,3,3H17a3,3,0,0,0,3-3V15h1a1,1,0,0,0,1-1ZM18,7V9H6V7A1,1,0,0,1,7,6H17A1,1,0,0,1,18,7ZM4,13V11H6v2Zm14,4a1,1,0,0,1-1,1H7a1,1,0,0,1-1-1V15H18ZM20,13H18V11h2Z'
    })
  )
}

// 📋 Настоящая SVG иконка копирования (точная копия из frontend)
const CopyIcon = ({ size = 16 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M20 2H10c-1.103 0-2 .897-2 2v4H4c-1.103 0-2 .897-2 2v10c0 1.103.897 2 2 2h10c1.103 0 2-.897 2-2v-4h4c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2zM4 20V10h10l.002 10H4zm16-6h-4v-4c0-1.103-.897-2-2-2h-4V4h10v10z'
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

// 🎯 Главный компонент PromoCode (точная копия структуры frontend)
const PromoCode = ({ data = {} }) => {
  const {
    title = 'Промо-код',
    description = 'Скидка 25% на первый заказ',
    discount = '25%',
    primaryColor = '#8B5CF6',
    secondaryColor = '#A78BFA',
    code = 'FIRST25'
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

  const bottomStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const codeContainerStyle = {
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

  const codeTextStyle = {
    fontSize: FontSizes.telegram.normal,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    letterSpacing: '1px'
  }

  const copyButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.xs,
    opacity: 1,
    transition: Transitions.all
  }

  const discountStyle = {
    fontSize: getResponsiveSize(28, screenWidth) + 'px',
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  return React.createElement('div', {
    style: containerStyle
  }, [
    // Header с билетом
    React.createElement('div', {
      key: 'header',
      style: headerStyle
    }, [
      React.createElement(TicketIcon, { 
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

    // Bottom с кодом и скидкой
    React.createElement('div', {
      key: 'bottom',
      style: bottomStyle
    }, [
      // Код для копирования
      React.createElement('div', {
        key: 'code-container',
        style: codeContainerStyle
      }, [
        React.createElement('span', {
          key: 'code-text',
          style: codeTextStyle
        }, code),
        React.createElement('div', {
          key: 'copy-button',
          style: copyButtonStyle
        }, [
          React.createElement(CopyIcon, { 
            key: 'copy-icon', 
            size: getResponsiveSize(16, screenWidth) 
          }),
          React.createElement('span', {
            key: 'copy-text',
            style: { 
              fontSize: FontSizes.telegram.small, 
              fontFamily: 'system-ui, -apple-system, sans-serif' 
            }
          }, 'Скопировать')
        ])
      ]),
      
      // Скидка
      React.createElement('div', {
        key: 'discount',
        style: discountStyle
      }, discount)
    ])
  ])
}

module.exports = PromoCode 