'use client'

/**
 * 📝 LIST STYLE CATEGORIES - Список категорий (НОВАЯ СТРУКТУРА)
 * Компактный список с иконками (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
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

export interface ListStyleCategoriesData {
  title?: string
  categories?: CategoryData[]
  showCount?: boolean
}

export interface ListStyleCategoriesProps extends BaseCategoryProps {
  data: ListStyleCategoriesData
}

export const ListStyleCategories: React.FC<ListStyleCategoriesProps> = ({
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
      // ... остальные дефолтные категории
    ],
    showCount = true
  } = data

  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    ...style
  }

  const listStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: Spacing.xs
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
      
      <div style={listStyle}>
        {categories.map((category, index) => (
          <CategoryListItem 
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

// Компонент элемента списка + Telegram Design System
const CategoryListItem: React.FC<{ 
  category: CategoryData
  onClick: () => void
  showCount?: boolean
  screenWidth?: number
}> = ({ category, onClick, showCount = true, screenWidth = 400 }) => {
  
  const itemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    padding: Spacing.sm,
    backgroundColor: TelegramColors.background,
    borderRadius: BorderRadius.telegram.button,
    boxShadow: Shadows.sm,
    cursor: 'pointer',
    transition: Transitions.all,
    border: `1px solid ${TelegramColors.secondaryBackground}`
  }

  const iconContainerStyle: React.CSSProperties = {
    width: getResponsiveSize(40, screenWidth),
    height: getResponsiveSize(40, screenWidth),
    borderRadius: BorderRadius.sm,
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor || category.primaryColor})`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
    flexShrink: 0
  }

  const iconStyle: React.CSSProperties = {
    fontSize: getResponsiveSize(20, screenWidth),
    color: 'white'
  }

  const contentStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0
  }

  const nameStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.medium,
    color: TelegramColors.text,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    color: TelegramColors.hint,
    margin: `${Spacing.xs} 0 0 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const countStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    color: TelegramColors.hint,
    fontWeight: FontWeights.medium,
    marginLeft: Spacing.sm,
    flexShrink: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // Анимации hover с Telegram переходами
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = TelegramColors.secondaryBackground
    e.currentTarget.style.boxShadow = Shadows.telegram.card
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = TelegramColors.background
    e.currentTarget.style.boxShadow = Shadows.sm
  }

  return (
    <div 
      style={itemStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {/* Иконка категории */}
      <div style={iconContainerStyle}>
        <span style={iconStyle}>{category.icon}</span>
      </div>
      
      {/* Контент */}
      <div style={contentStyle}>
        <h4 style={nameStyle}>{category.name}</h4>
        {category.description && (
          <p style={descriptionStyle}>{category.description}</p>
        )}
      </div>
      
      {/* Количество товаров */}
      {showCount && (
        <span style={countStyle}>{category.productCount}</span>
      )}
    </div>
  )
} 