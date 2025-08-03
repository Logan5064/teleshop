'use client'

/**
 * 📞 CONTACTS BLOCK - Блок контактов (НОВАЯ СТРУКТУРА)
 * Отображает контактную информацию с иконками и ссылками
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

// SVG Иконка телефона
const PhoneIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
)

// SVG Иконка email
const EmailIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
)

// SVG Иконка адреса
const LocationIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
  </svg>
)

// SVG Иконка времени работы
const TimeIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
    <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
  </svg>
)

export interface ContactsData {
  title?: string
  phone?: string
  email?: string
  address?: string
  workingHours?: string
  primaryColor?: string
  secondaryColor?: string
  showTitle?: boolean
  showPhone?: boolean
  showEmail?: boolean
  showAddress?: boolean
  showWorkingHours?: boolean
}

export interface ContactsProps extends BaseBlockProps {
  data: ContactsData
}

export const ContactsBlock: React.FC<ContactsProps> = ({
  data,
  className = '',
  style = {},
  onTap
}) => {
  const screenSize = useScreenSize()
  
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
  } = data || {}

  // Основные стили с design system
  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    borderRadius: BorderRadius.telegram.card,
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    padding: Spacing.lg,
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    boxShadow: Shadows.telegram.card,
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    color: '#FFFFFF',
    ...style
  }

  const titleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.large,
    fontWeight: FontWeights.bold,
    margin: `0 0 ${Spacing.md} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    textAlign: 'center'
  }

  const contactItemStyle: React.CSSProperties = {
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

  const contactTextStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.normal,
    fontWeight: FontWeights.medium,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    wordBreak: 'break-word'
  }

  // Hover анимации
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-2px)'
    e.currentTarget.style.boxShadow = Shadows.telegram.floating
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0)'
    e.currentTarget.style.boxShadow = Shadows.telegram.card
  }

  const handleContactItemHover = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
  }

  const handleContactItemLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
  }

  const handlePhoneClick = () => {
    if (phone) {
      window.open(`tel:${phone.replace(/[^\d+]/g, '')}`, '_self')
    }
  }

  const handleEmailClick = () => {
    if (email) {
      window.open(`mailto:${email}`, '_self')
    }
  }

  const iconSize = getResponsiveSize(20, screenSize.screenWidth)

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Заголовок */}
      {showTitle && (
        <h3 style={titleStyle}>{title}</h3>
      )}

      {/* Телефон */}
      {showPhone && phone && (
        <div 
          style={contactItemStyle}
          onMouseEnter={handleContactItemHover}
          onMouseLeave={handleContactItemLeave}
          onClick={handlePhoneClick}
        >
          <PhoneIcon size={iconSize} />
          <span style={contactTextStyle}>{phone}</span>
        </div>
      )}

      {/* Email */}
      {showEmail && email && (
        <div 
          style={contactItemStyle}
          onMouseEnter={handleContactItemHover}
          onMouseLeave={handleContactItemLeave}
          onClick={handleEmailClick}
        >
          <EmailIcon size={iconSize} />
          <span style={contactTextStyle}>{email}</span>
        </div>
      )}

      {/* Адрес */}
      {showAddress && address && (
        <div 
          style={contactItemStyle}
          onMouseEnter={handleContactItemHover}
          onMouseLeave={handleContactItemLeave}
        >
          <LocationIcon size={iconSize} />
          <span style={contactTextStyle}>{address}</span>
        </div>
      )}

      {/* Время работы */}
      {showWorkingHours && workingHours && (
        <div 
          style={contactItemStyle}
          onMouseEnter={handleContactItemHover}
          onMouseLeave={handleContactItemLeave}
        >
          <TimeIcon size={iconSize} />
          <span style={contactTextStyle}>{workingHours}</span>
        </div>
      )}
    </div>
  )
} 