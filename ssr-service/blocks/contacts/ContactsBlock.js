/**
 * 📞 CONTACTS BLOCK - SSR версия для server-side rendering
 * ТОЧНАЯ КОПИЯ Frontend блока с настоящими SVG иконками
 */

const React = require('react')

// 🎨 Design System константы (ТОЧНЫЕ копии из frontend)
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

// 📞 SVG Иконка телефона (ТОЧНАЯ копия из frontend)
const PhoneIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z'
    })
  )
}

// 📧 SVG Иконка email (ТОЧНАЯ копия из frontend)
const EmailIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z'
    })
  )
}

// 📍 SVG Иконка адреса (ТОЧНАЯ копия из frontend)
const LocationIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'
    })
  )
}

// ⏰ SVG Иконка времени работы (ТОЧНАЯ копия из frontend)
const TimeIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, [
    React.createElement('path', {
      key: 'circle',
      d: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z'
    }),
    React.createElement('path', {
      key: 'hands',
      d: 'M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z'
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

// 📞 Главный компонент (ТОЧНАЯ КОПИЯ frontend структуры)
const ContactsBlock = ({ data = {} }) => {
  const {
    title = 'Контакты',
    phone = '+7 (999) 123-45-67',
    email = 'info@example.com',
    address = 'г. Москва, ул. Примерная, д. 123',
    workingHours = 'Пн-Пт: 9:00-18:00',
    primaryColor = '#3B82F6',
    secondaryColor = '#60A5FA',
    showTitle = true,
    showPhone = true,
    showEmail = true,
    showAddress = true,
    showWorkingHours = true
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
    color: '#FFFFFF'
  }

  const titleStyle = {
    fontSize: FontSizes.telegram.large,
    fontWeight: FontWeights.bold,
    margin: `0 0 ${Spacing.md} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    textAlign: 'center'
  }

  const contactItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
    padding: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: BorderRadius.telegram.button,
    transition: Transitions.all,
    cursor: 'pointer'
  }

  const contactTextStyle = {
    fontSize: FontSizes.telegram.normal,
    fontWeight: FontWeights.medium,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    wordBreak: 'break-word'
  }

  const iconSize = getResponsiveSize(20, screenWidth)

  const contactItems = []

  // Заголовок
  if (showTitle) {
    contactItems.push(
      React.createElement('h3', {
        key: 'title',
        style: titleStyle
      }, title)
    )
  }

  // Телефон
  if (showPhone && phone) {
    contactItems.push(
      React.createElement('div', {
        key: 'phone',
        style: contactItemStyle
      }, [
        React.createElement(PhoneIcon, { 
          key: 'phone-icon', 
          size: iconSize 
        }),
        React.createElement('span', {
          key: 'phone-text',
          style: contactTextStyle
        }, phone)
      ])
    )
  }

  // Email
  if (showEmail && email) {
    contactItems.push(
      React.createElement('div', {
        key: 'email',
        style: contactItemStyle
      }, [
        React.createElement(EmailIcon, { 
          key: 'email-icon', 
          size: iconSize 
        }),
        React.createElement('span', {
          key: 'email-text',
          style: contactTextStyle
        }, email)
      ])
    )
  }

  // Адрес
  if (showAddress && address) {
    contactItems.push(
      React.createElement('div', {
        key: 'address',
        style: contactItemStyle
      }, [
        React.createElement(LocationIcon, { 
          key: 'location-icon', 
          size: iconSize 
        }),
        React.createElement('span', {
          key: 'address-text',
          style: contactTextStyle
        }, address)
      ])
    )
  }

  // Время работы
  if (showWorkingHours && workingHours) {
    contactItems.push(
      React.createElement('div', {
        key: 'hours',
        style: contactItemStyle
      }, [
        React.createElement(TimeIcon, { 
          key: 'time-icon', 
          size: iconSize 
        }),
        React.createElement('span', {
          key: 'hours-text',
          style: contactTextStyle
        }, workingHours)
      ])
    )
  }

  return React.createElement('div', {
    style: containerStyle
  }, contactItems)
}

module.exports = ContactsBlock 