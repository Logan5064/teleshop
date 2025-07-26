'use client'

/**
 * 🎠 CAROUSEL CATEGORIES - Карусель категории (НОВАЯ СТРУКТУРА)
 * Горизонтальная прокрутка с круглыми иконками (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
 * С ИНТЕГРАЦИЕЙ teleshop-design-system и Telegram Core
 */

import React from 'react'
import { BaseCategoryProps, CategoryData } from '../shared/types'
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

export interface CarouselCategoriesData {
  title?: string
  categories?: CategoryData[]
  showCount?: boolean
}

export interface CarouselCategoriesProps extends BaseCategoryProps {
  data: CarouselCategoriesData
}

export const CarouselCategories: React.FC<CarouselCategoriesProps> = ({
  data,
  className = '',
  style = {},
  onCategoryClick,
  onTap
}) => {
  const screenSize = useScreenSize()

  const {
    title,
    categories = [
      {
        id: '1',
        name: 'Электроника',
        description: 'Новейшие технологии',
        primaryColor: TelegramColors.button,
        secondaryColor: TelegramColors.link,
        icon: '📱',
        productCount: 1234,
        isPopular: true
      },
      {
        id: '2',
        name: 'Мода',
        description: 'Стильная одежда',
        primaryColor: '#E91E63',
        secondaryColor: '#C2185B',
        icon: '👕',
        productCount: 856,
        isNew: true
      },
      {
        id: '3',
        name: 'Спорт',
        description: 'Фитнес',
        primaryColor: '#4CAF50',
        secondaryColor: '#388E3C',
        icon: '⚽',
        productCount: 567
      },
      {
        id: '4',
        name: 'Дом',
        description: 'Уют',
        primaryColor: '#FF9800',
        secondaryColor: '#F57C00',
        icon: '🏠',
        productCount: 423
      },
      {
        id: '5',
        name: 'Красота',
        description: 'Косметика',
        primaryColor: '#9C27B0',
        secondaryColor: '#7B1FA2',
        icon: '💄',
        productCount: 290
      },
      {
        id: '6',
        name: 'Авто',
        description: 'Запчасти',
        primaryColor: '#FF5722',
        secondaryColor: '#D84315',
        icon: '🚗',
        productCount: 178
      }
    ],
    showCount = true
  } = data

  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    ...style
  }

  const scrollContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: Spacing.lg,
    overflowX: 'auto',
    overflowY: 'hidden',
    paddingBottom: Spacing.sm,
    scrollbarWidth: 'none',
    msOverflowStyle: 'none'
  }

  const handleCategoryClick = (category: CategoryData) => {
    onCategoryClick?.(category)
    category.onTap?.()
    onTap?.()
  }

  return (
    <div className={className} style={containerStyle}>
      {title && (
        <h2 style={{
          fontSize: FontSizes.telegram.title,
          fontWeight: FontWeights.semibold,
          margin: `0 0 ${Spacing.lg} 0`,
          color: TelegramColors.text,
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          {title}
        </h2>
      )}
      
      <div style={scrollContainerStyle}>
        {categories.map((category, index) => (
          <CategoryItem 
            key={category.id || index} 
            category={category} 
            onClick={() => handleCategoryClick(category)}
            showCount={showCount}
            screenWidth={screenSize.screenWidth}
          />
        ))}
      </div>
    </div>
  )
}

// Компонент отдельного элемента карусели + Telegram Design System  
const CategoryItem: React.FC<{ 
  category: CategoryData
  onClick: () => void
  showCount?: boolean
  screenWidth?: number
}> = ({ category, onClick, showCount = true, screenWidth = 400 }) => {
  const itemStyle: React.CSSProperties = {
    width: getResponsiveSize(100, screenWidth),
    height: '100%',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: TelegramColors.background,
    borderRadius: BorderRadius.md,
    boxShadow: Shadows.telegram.card, // Telegram тень
    cursor: 'pointer',
    transition: Transitions.all // Из дизайн системы
  }

  const iconContainerStyle: React.CSSProperties = {
    width: getResponsiveSize(50, screenWidth),
    height: getResponsiveSize(50, screenWidth),
    borderRadius: getResponsiveSize(25, screenWidth), // Круглая форма
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor || category.primaryColor})`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: `${Shadows.sm}, 0 4px 12px ${category.primaryColor}33`, // Telegram + динамическая тень
    marginBottom: Spacing.xs
  }

  const iconStyle: React.CSSProperties = {
    fontSize: getResponsiveSize(25, screenWidth)
  }

  const nameStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.semibold,
    color: TelegramColors.text,
    textAlign: 'center',
    margin: `0 0 ${Spacing.xs} 0`,
    lineHeight: '1.2',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const countStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    color: TelegramColors.hint,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // Анимации при наведении (точно как в Flutter) с Telegram переходами
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-4px)' // Поднятие элемента
    e.currentTarget.style.boxShadow = Shadows.telegram.floating // Telegram floating тень
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0)' // Возврат к исходному состоянию
    e.currentTarget.style.boxShadow = Shadows.telegram.card
  }

  return (
    <div 
      style={itemStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {/* Круглый контейнер с градиентом для иконки */}
      <div style={iconContainerStyle}>
        <span style={iconStyle}>{category.icon}</span>
      </div>
      
      {/* Название категории */}
      <h4 style={nameStyle}>{category.name}</h4>
      
      {/* Количество товаров */}
      {showCount && (
        <p style={countStyle}>{category.productCount}</p>
      )}
    </div>
  )
} 