'use client'

/**
 * ⏰ SALE TIMER - Таймер акции (ТОЧНАЯ КОПИЯ СО СКРИНШОТА)
 * Оранжевый градиент с обратным отсчетом времени и остатком товаров
 */

import React, { useState, useEffect } from 'react'
import { DiscountProps } from './types'

export const SaleTimer: React.FC<DiscountProps> = ({
  data,
  className = '',
  style = {}
}) => {
  const {
    title = 'Мега распродажа',
    description = 'Скидка до 70% на все товары',
    discount = '70%',
    primaryColor = '#FF6B35',
    secondaryColor = '#FFA726',
    onTap
  } = data

  // Состояние для таймера
  const [timeLeft, setTimeLeft] = useState({
    hours: 21,
    minutes: 15,
    seconds: 10
  })

  // Обратный отсчет
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        }
        
        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const containerStyle: React.CSSProperties = {
    margin: '8px 0',
    padding: '20px',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    borderRadius: '16px',
    color: '#FFFFFF',
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px'
  }

  const titleStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    margin: 0,
    marginBottom: '4px'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: '14px',
    opacity: 0.9,
    margin: 0
  }

  const discountBadgeStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: '12px 16px',
    borderRadius: '12px',
    fontSize: '24px',
    fontWeight: 'bold',
    backdropFilter: 'blur(10px)'
  }

  const timerContainerStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '16px',
    display: 'flex',
    justifyContent: 'center',
    gap: '24px',
    backdropFilter: 'blur(10px)'
  }

  const timerItemStyle: React.CSSProperties = {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  }

  const timerNumberStyle: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: 'bold',
    lineHeight: 1
  }

  const timerLabelStyle: React.CSSProperties = {
    fontSize: '12px',
    opacity: 0.8,
    marginTop: '4px'
  }

  const remainingStyle: React.CSSProperties = {
    textAlign: 'center',
    fontSize: '14px',
    opacity: 0.9
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
    >
      {/* Header с заголовком и скидкой */}
      <div style={headerStyle}>
        <div>
          <h3 style={titleStyle}>{title}</h3>
          <p style={descriptionStyle}>{description}</p>
        </div>
        <div style={discountBadgeStyle}>
          {discount}
        </div>
      </div>

      {/* Таймер обратного отсчета */}
      <div style={timerContainerStyle}>
        <div style={timerItemStyle}>
          <div style={timerNumberStyle}>{String(timeLeft.hours).padStart(2, '0')}</div>
          <div style={timerLabelStyle}>Часов</div>
        </div>
        <div style={timerItemStyle}>
          <div style={timerNumberStyle}>{String(timeLeft.minutes).padStart(2, '0')}</div>
          <div style={timerLabelStyle}>Минут</div>
        </div>
        <div style={timerItemStyle}>
          <div style={timerNumberStyle}>{String(timeLeft.seconds).padStart(2, '0')}</div>
          <div style={timerLabelStyle}>Секунд</div>
        </div>
      </div>

      {/* Остаток товаров */}
      <div style={remainingStyle}>
        Осталось товаров: 156
      </div>
    </div>
  )
} 