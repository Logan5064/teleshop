'use client'

/**
 * 🃏 CARD STYLE CATEGORIES - Категории в стиле карточек (НОВАЯ СТРУКТУРА)
 * Элегантные карточки с изображениями (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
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

export interface CardStyleCategoriesData {
  title?: string
  categories?: CategoryData[]
  showCount?: boolean
}

export interface CardStyleCategoriesProps extends BaseCategoryProps {
  data: CardStyleCategoriesData
}

export const CardStyleCategories: React.FC<CardStyleCategoriesProps> = ({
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
        image: 'https://via.placeholder.com/200x150/2196F3/ffffff?text=Tech',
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
        image: 'https://via.placeholder.com/200x150/E91E63/ffffff?text=Fashion',
        primaryColor: '#E91E63',
        secondaryColor: '#C2185B',
        icon: '👕',
        productCount: 856
      },
      {
        id: '3',
        name: 'Красота',
        description: 'Косметика и уход',
        image: 'https://via.placeholder.com/200x150/9C27B0/ffffff?text=Beauty',
        primaryColor: '#9C27B0',
        secondaryColor: '#7B1FA2',
        icon: '💄',
        productCount: 432,
        isNew: true
      }
    ],
    showCount = true
  } = data

  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    height: getResponsiveSize(240, screenSize.screenWidth),
    overflowX: 'auto',
    overflowY: 'hidden',
    ...style
  }

  const scrollContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: Spacing.md,
    height: '100%',
    paddingBottom: Spacing.xs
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
          margin: `0 0 ${Spacing.md} 0`,
          color: TelegramColors.text,
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          {title}
        </h2>
      )}
      
      <div style={scrollContainerStyle}>
        {categories.map((category, index) => (
          <CategoryCard 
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

// Компонент отдельной карточки с полными анимациями + Telegram Design System
const CategoryCard: React.FC<{ 
  category: CategoryData
  onClick: () => void
  showCount?: boolean
  screenWidth?: number
}> = ({ category, onClick, showCount = true, screenWidth = 400 }) => {
  const cardStyle: React.CSSProperties = {
    width: getResponsiveSize(200, screenWidth),
    height: '100%',
    flexShrink: 0,
    backgroundColor: TelegramColors.background,
    borderRadius: BorderRadius.telegram.card,
    boxShadow: Shadows.telegram.card, // Telegram тень
    overflow: 'hidden',
    cursor: 'pointer',
    transition: Transitions.all, // Из дизайн системы
    display: 'flex',
    flexDirection: 'column'
  }

  const imageContainerStyle: React.CSSProperties = {
    height: getResponsiveSize(120, screenWidth),
    position: 'relative',
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor || category.primaryColor})`,
    overflow: 'hidden'
  }

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  }

  const fallbackIconStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: getResponsiveSize(50, screenWidth),
    color: 'white'
  }

  const badgeStyle: React.CSSProperties = {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    padding: `${Spacing.xs} ${Spacing.sm}`,
    backgroundColor: category.isPopular ? TelegramColors.destructive : '#00C853',
    color: 'white',
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.bold,
    borderRadius: BorderRadius.telegram.button,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const contentStyle: React.CSSProperties = {
    flex: 1,
    padding: Spacing.md,
    display: 'flex',
    flexDirection: 'column'
  }

  const nameStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    color: TelegramColors.text,
    margin: `0 0 ${Spacing.xs} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    color: TelegramColors.hint,
    margin: `0 0 ${Spacing.md} 0`,
    flex: 1,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const footerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const countStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    color: TelegramColors.hint,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const buttonStyle: React.CSSProperties = {
    padding: `${Spacing.xs} ${Spacing.sm}`,
    backgroundColor: category.primaryColor,
    color: 'white',
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.semibold,
    borderRadius: BorderRadius.telegram.button,
    border: 'none',
    cursor: 'pointer',
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // Анимации при наведении (точно как в Flutter)
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-4px)' // Поднятие карточки
    e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.15)' // Усиленная тень
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0)' // Возврат к исходному состоянию
    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)'
  }

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.display = 'none'
  }

  return (
    <div 
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {/* Изображение с градиентом */}
      <div style={imageContainerStyle}>
        {category.image ? (
          <img 
            src={category.image} 
            alt={category.name}
            style={imageStyle}
            onError={handleImageError}
          />
        ) : (
          <div style={fallbackIconStyle}>
            {category.icon}
          </div>
        )}

        {/* Бейджи популярности/новизны */}
        {(category.isPopular || category.isNew) && (
          <div style={badgeStyle}>
            {category.isPopular ? 'ХИТ' : 'NEW'}
          </div>
        )}
      </div>

      {/* Контент карточки */}
      <div style={contentStyle}>
        <h3 style={nameStyle}>{category.name}</h3>
        <p style={descriptionStyle}>{category.description}</p>
        
        <div style={footerStyle}>
          {showCount && (
            <span style={countStyle}>{category.productCount} товаров</span>
          )}
          <button 
            style={buttonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = category.secondaryColor || category.primaryColor
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = category.primaryColor
            }}
            onClick={(e) => {
              e.stopPropagation()
              onClick()
            }}
          >
            Открыть
          </button>
        </div>
      </div>
    </div>
  )
} 