/**
 * 🎪 RETRO COUPON - SSR версия для server-side rendering
 * ТОЧНАЯ КОПИЯ Frontend блока с настоящими SVG иконками и правильным дизайном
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
    caption: '13px',
    body: '16px',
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

// 🎪 Настоящая SVG иконка винтажной звезды (точная копия из frontend)
const VintageStarIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M12 .587l3.668 7.568L24 9.306l-6.064 5.828 1.48 8.279L12 19.446l-7.416 3.967 1.481-8.279L.001 9.306l8.331-1.151z'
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

// 🎯 Главный компонент RetroCoupon (ТОЧНАЯ КОПИЯ frontend структуры)
const RetroCoupon = ({ data = {} }) => {
  const {
    title = 'ВИНТАЖНАЯ СКИДКА',
    description = 'Ретро предложение',  
    discount = '30%',
    primaryColor = '#D97706',
    secondaryColor = '#FCD34D',
    validUntil = '31.12.2024',
    code = 'RETRO30'
  } = data

  const screenWidth = 390 // Симуляция экрана

  // ТОЧНЫЕ СТИЛИ ИЗ FRONTEND
  const containerStyle = {
    margin: `${Spacing.sm} 0`,
    borderRadius: BorderRadius.telegram.card,
    position: 'relative',
    cursor: 'default',
    padding: Spacing.lg,
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    boxShadow: Shadows.telegram.card,
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    border: `3px dashed rgba(255, 255, 255, 0.6)`, // ✅ ТОЧНАЯ копия frontend
    color: '#FFFFFF'
  }

  const headerStyle = {
    textAlign: 'center',
    marginBottom: Spacing.lg
  }

  const titleStyle = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    margin: 0,
    letterSpacing: '2px', // ✅ Точная копия
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle = {
    fontSize: FontSizes.telegram.caption,
    opacity: 0.9,
    margin: `${Spacing.xs} 0 0 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const centerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: Spacing.lg
  }

  // ✅ КРУГЛЫЙ ЭЛЕМЕНТ КАК В FRONTEND  
  const discountCircleStyle = {
    width: getResponsiveSize(80, screenWidth) + 'px',
    height: getResponsiveSize(80, screenWidth) + 'px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '2px solid rgba(255, 255, 255, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md
  }

  const discountTextStyle = {
    fontSize: getResponsiveSize(24, screenWidth) + 'px',
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const starsContainerStyle = {
    display: 'flex',
    gap: Spacing.xs,
    opacity: 0.8
  }

  // ✅ FOOTER С РАЗДЕЛИТЕЛЕМ КАК В FRONTEND
  const bottomStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px dashed rgba(255, 255, 255, 0.4)', // ✅ Точная копия
    paddingTop: Spacing.md
  }

  const codeStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.xs} ${Spacing.sm}`,
    borderRadius: BorderRadius.telegram.button,
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    letterSpacing: '1px' // ✅ Точная копия
  }

  const validUntilStyle = {
    fontSize: FontSizes.telegram.caption,
    opacity: 0.8,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  return React.createElement('div', {
    style: containerStyle
  }, [
    // Header (точная копия frontend)
    React.createElement('div', {
      key: 'header',
      style: headerStyle
    }, [
      React.createElement('h3', {
        key: 'title',
        style: titleStyle
      }, title),
      React.createElement('p', {
        key: 'description',
        style: descriptionStyle
      }, description)
    ]),

    // Центральная секция с КРУГЛОЙ скидкой (точная копия frontend)
    React.createElement('div', {
      key: 'center',
      style: centerStyle
    }, [
      // Круглый элемент со скидкой
      React.createElement('div', {
        key: 'discount-circle',
        style: discountCircleStyle
      }, 
        React.createElement('span', {
          key: 'discount-text',
          style: discountTextStyle
        }, discount)
      ),
      
      // Декоративные SVG звезды (точная копия frontend)
      React.createElement('div', {
        key: 'stars',
        style: starsContainerStyle
      }, [
        React.createElement(VintageStarIcon, { 
          key: 'star1', 
          size: getResponsiveSize(16, screenWidth) 
        }),
        React.createElement(VintageStarIcon, { 
          key: 'star2', 
          size: getResponsiveSize(20, screenWidth) 
        }),
        React.createElement(VintageStarIcon, { 
          key: 'star3', 
          size: getResponsiveSize(16, screenWidth) 
        })
      ])
    ]),

    // Footer с кодом и сроком (точная копия frontend)
    React.createElement('div', {
      key: 'bottom',
      style: bottomStyle
    }, [
      React.createElement('div', {
        key: 'code',
        style: codeStyle
      }, code),
      React.createElement('div', {
        key: 'valid-until',
        style: validUntilStyle
      }, `до ${validUntil}`)
    ])
  ])
}

module.exports = RetroCoupon 