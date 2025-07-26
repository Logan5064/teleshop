'use client'

/**
 * 🖼️ IMAGE CATEGORIES - Категории с изображениями (НОВАЯ СТРУКТУРА)
 * Фоновые изображения с градиентами (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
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

export interface ImageCategoriesData {
  title?: string
  categories?: CategoryData[]
  showCount?: boolean
}

export interface ImageCategoriesProps extends BaseCategoryProps {
  data: ImageCategoriesData
}

export const ImageCategories: React.FC<ImageCategoriesProps> = ({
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
        image: 'https://via.placeholder.com/300x200/2196F3/ffffff?text=Electronics',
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
        image: 'https://via.placeholder.com/300x200/E91E63/ffffff?text=Fashion',
        primaryColor: '#E91E63',
        secondaryColor: '#C2185B',
        icon: '👕',
        productCount: 856,
        isNew: true
      },
      {
        id: '3',
        name: 'Спорт',
        description: 'Здоровье и фитнес',
        image: 'https://via.placeholder.com/300x200/4CAF50/ffffff?text=Sport',
        primaryColor: '#4CAF50',
        secondaryColor: '#388E3C',
        icon: '⚽',
        productCount: 567
      },
      {
        id: '4',
        name: 'Дом и сад',
        description: 'Товары для дома',
        image: 'https://via.placeholder.com/300x200/FF9800/ffffff?text=Home',
        primaryColor: '#FF9800',
        secondaryColor: '#F57C00',
        icon: '🏠',
        productCount: 432
      }
    ],
    showCount = true
  } = data

  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    ...style
  }

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: Spacing.md,
    width: '100%'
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
      
      <div style={gridStyle}>
        {categories.map((category, index) => (
          <ImageCategoryCard 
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

// Компонент карточки с изображением + Telegram Design System
const ImageCategoryCard: React.FC<{ 
  category: CategoryData
  onClick: () => void
  showCount?: boolean
  screenWidth?: number
}> = ({ category, onClick, showCount = true, screenWidth = 400 }) => {
  
  const cardStyle: React.CSSProperties = {
    position: 'relative',
    height: getResponsiveSize(120, screenWidth),
    borderRadius: BorderRadius.telegram.card,
    overflow: 'hidden',
    cursor: 'pointer',
    transition: Transitions.all,
    boxShadow: Shadows.telegram.card
  }

  const backgroundImageStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: category.image ? `url(${category.image})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: category.image ? 1 : 0
  }

  const fallbackBackgroundStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor || category.primaryColor})`
  }

  const gradientOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7))'
  }

  const contentStyle: React.CSSProperties = {
    position: 'relative',
    height: '100%',
    padding: Spacing.md,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    zIndex: 1
  }

  const topSectionStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  }

  const badgeStyle: React.CSSProperties = {
    padding: `${Spacing.xs} ${Spacing.sm}`,
    backgroundColor: category.isPopular ? TelegramColors.destructive : '#00C853',
    color: 'white',
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.bold,
    borderRadius: BorderRadius.telegram.button,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const bottomSectionStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  }

  const textContentStyle: React.CSSProperties = {
    flex: 1
  }

  const nameStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    color: 'white',
    margin: `0 0 ${Spacing.xs} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    color: 'rgba(255, 255, 255, 0.8)',
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const countStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.medium,
    color: 'white',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: `${Spacing.xs} ${Spacing.sm}`,
    borderRadius: BorderRadius.telegram.button,
    backdropFilter: 'blur(10px)',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const iconStyle: React.CSSProperties = {
    fontSize: getResponsiveSize(24, screenWidth),
    marginRight: Spacing.sm
  }

  // Анимации hover с Telegram переходами
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'scale(1.02)'
    e.currentTarget.style.boxShadow = Shadows.telegram.floating
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'scale(1)'
    e.currentTarget.style.boxShadow = Shadows.telegram.card
  }

  return (
    <div 
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {/* Фоновое изображение */}
      {category.image ? (
        <div style={backgroundImageStyle} />
      ) : (
        <div style={fallbackBackgroundStyle}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: getResponsiveSize(40, screenWidth),
            color: 'white'
          }}>
            {category.icon}
          </div>
        </div>
      )}

      {/* Градиентное наложение */}
      <div style={gradientOverlayStyle} />

      {/* Контент */}
      <div style={contentStyle}>
        {/* Верхняя секция с бейджем */}
        <div style={topSectionStyle}>
          <div style={iconStyle}>{category.icon}</div>
          {(category.isPopular || category.isNew) && (
            <div style={badgeStyle}>
              {category.isPopular ? 'ПОПУЛЯРНО' : 'NEW'}
            </div>
          )}
        </div>

        {/* Нижняя секция с текстом и счетчиком */}
        <div style={bottomSectionStyle}>
          <div style={textContentStyle}>
            <h3 style={nameStyle}>{category.name}</h3>
            <p style={descriptionStyle}>{category.description}</p>
          </div>
          
          {showCount && (
            <div style={countStyle}>
              {category.productCount}
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 