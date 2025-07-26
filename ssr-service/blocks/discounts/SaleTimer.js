/**
 * ⏰ SALE TIMER - SSR версия для server-side rendering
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

// ⏰ Настоящая SVG иконка таймера (точная копия из frontend)
const TimerIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, [
    React.createElement('path', {
      key: 'circle',
      d: 'M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z'
    }),
    React.createElement('path', {
      key: 'hand',
      d: 'm13 7-1 5.414L8.586 16 10 17.414 13.414 14 14 13z'
    })
  ])
}

// Адаптивные размеры (упрощенная версия getResponsiveSize)
const getResponsiveSize = (baseSize, screenWidth = 390) => {
  if (screenWidth < 320) return Math.floor(baseSize * 0.8)
  if (screenWidth < 375) return Math.floor(baseSize * 0.9)
  if (screenWidth > 480) return Math.floor(baseSize * 1.1)
  return baseSize
}

// 🎯 Главный компонент SaleTimer (точная копия структуры frontend)
const SaleTimer = ({ data = {} }) => {
  const {
    title = 'Мега распродажа',
    description = 'Скидка до 70% на все товары',
    discount = '70%',
    primaryColor = '#FF6B35',
    secondaryColor = '#FFA726',
    hours = 21,
    minutes = 15,
    seconds = 10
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

  const contentStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const timerStyle = {
    display: 'flex',
    gap: Spacing.sm,
    alignItems: 'center'
  }

  const timeUnitStyle = {
    textAlign: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: `${Spacing.xs} ${Spacing.sm}`,
    borderRadius: BorderRadius.telegram.button,
    minWidth: '40px'
  }

  const timeValueStyle = {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    display: 'block'
  }

  const timeLabelStyle = {
    fontSize: FontSizes.xs,
    opacity: 0.8,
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
    // Header с таймером
    React.createElement('div', {
      key: 'header',
      style: headerStyle
    }, [
      React.createElement(TimerIcon, { 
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

    // Таймер и скидка
    React.createElement('div', {
      key: 'content',
      style: contentStyle
    }, [
      // Таймер обратного отсчета
      React.createElement('div', {
        key: 'timer',
        style: timerStyle
      }, [
        // Часы
        React.createElement('div', {
          key: 'hours',
          style: timeUnitStyle
        }, [
          React.createElement('div', {
            key: 'value',
            style: timeValueStyle
          }, String(hours).padStart(2, '0')),
          React.createElement('div', {
            key: 'label',
            style: timeLabelStyle
          }, 'ч')
        ]),
        
        React.createElement('div', {
          key: 'separator1',
          style: { fontSize: FontSizes.lg, fontWeight: FontWeights.bold }
        }, ':'),
        
        // Минуты
        React.createElement('div', {
          key: 'minutes',
          style: timeUnitStyle
        }, [
          React.createElement('div', {
            key: 'value',
            style: timeValueStyle
          }, String(minutes).padStart(2, '0')),
          React.createElement('div', {
            key: 'label',
            style: timeLabelStyle
          }, 'м')
        ]),
        
        React.createElement('div', {
          key: 'separator2',
          style: { fontSize: FontSizes.lg, fontWeight: FontWeights.bold }
        }, ':'),
        
        // Секунды
        React.createElement('div', {
          key: 'seconds',
          style: timeUnitStyle
        }, [
          React.createElement('div', {
            key: 'value',
            style: timeValueStyle
          }, String(seconds).padStart(2, '0')),
          React.createElement('div', {
            key: 'label',
            style: timeLabelStyle
          }, 'с')
        ])
      ]),
      
      // Скидочный бейдж
      React.createElement('div', {
        key: 'discount-badge',
        style: discountBadgeStyle
      }, discount)
    ])
  ])
}

module.exports = SaleTimer 