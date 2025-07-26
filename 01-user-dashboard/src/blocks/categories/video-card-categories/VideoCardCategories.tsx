'use client'

/**
 * 🎮 VIDEO CARD CATEGORIES - Видеокарты категории (НОВАЯ СТРУКТУРА)
 * Трёхмерные карточки с глубиной и тенями (ТОЧНАЯ КОПИЯ ИЗ FLUTTER)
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

export interface VideoCardCategoriesData {
  title?: string
  categories?: CategoryData[]
  showCount?: boolean
}

export interface VideoCardCategoriesProps extends BaseCategoryProps {
  data: VideoCardCategoriesData
}

export const VideoCardCategories: React.FC<VideoCardCategoriesProps> = ({
  data,
  className = '',
  style = {},
  onCategoryClick,
  onTap
}) => {
  const screenSize = useScreenSize()
  
  // Дефолтные данные для демонстрации (улучшенные с Telegram цветами)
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
        productCount: 856,
        isNew: true
      },
      {
        id: '3',
        name: 'Спорт',
        description: 'Здоровье и фитнес',
        image: 'https://via.placeholder.com/200x150/4CAF50/ffffff?text=Sport',
        primaryColor: '#4CAF50',
        secondaryColor: '#388E3C',
        icon: '⚽',
        productCount: 567
      },
      {
        id: '4',
        name: 'Дом и сад',
        description: 'Товары для дома',
        image: 'https://via.placeholder.com/200x150/FF9800/ffffff?text=Home',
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
    height: getResponsiveSize(200, screenSize.screenWidth),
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

// Компонент отдельной карточки с полными 3D эффектами + Telegram Design System
const CategoryCard: React.FC<{ 
  category: CategoryData
  onClick: () => void
  showCount?: boolean
  screenWidth?: number
}> = ({ category, onClick, showCount = true, screenWidth = 400 }) => {
  
  const cardStyle: React.CSSProperties = {
    width: getResponsiveSize(160, screenWidth),
    height: '100%',
    flexShrink: 0,
    perspective: '1000px' // ТОЧНАЯ 3D перспектива из Flutter
  }

  const innerCardStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    position: 'relative',
    transform: 'rotateY(6deg)', // 3D поворот как в Flutter
    transformStyle: 'preserve-3d',
    borderRadius: BorderRadius.telegram.card,
    background: `linear-gradient(135deg, ${category.primaryColor}, ${category.secondaryColor || category.primaryColor})`,
    boxShadow: `${Shadows.telegram.card}, 0 10px 20px ${category.primaryColor}4D`, // Telegram тень + динамическая
    cursor: 'pointer',
    transition: Transitions.all, // Из дизайн системы
    overflow: 'hidden'
  }

  const backgroundImageStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: BorderRadius.telegram.card,
    backgroundImage: category.image ? `url(${category.image})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: category.image ? 1 : 0
  }

  const gradientOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
    borderRadius: BorderRadius.telegram.card
  }

  const contentStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
    zIndex: 1
  }

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: `${Spacing.xs} ${Spacing.sm}`,
    backgroundColor: category.isPopular ? TelegramColors.destructive : '#00C853',
    color: 'white',
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.bold,
    borderRadius: BorderRadius.telegram.button,
    marginBottom: Spacing.xs,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const nameStyle: React.CSSProperties = {
    color: 'white',
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.bold,
    margin: `0 0 ${Spacing.xs} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const descriptionStyle: React.CSSProperties = {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: FontSizes.telegram.caption,
    margin: `0 0 ${Spacing.xs} 0`,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const countStyle: React.CSSProperties = {
    color: 'white',
    fontSize: FontSizes.telegram.caption, // Исправлено: используем caption вместо small
    fontWeight: FontWeights.medium,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const fallbackIconStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: getResponsiveSize(50, screenWidth),
    color: 'white'
  }

  // Анимации при наведении (точно как в Flutter) с Telegram переходами
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'rotateY(0deg) scale(1.05)' // Выравнивание + увеличение
    e.currentTarget.style.boxShadow = `${Shadows.telegram.floating}, 0 15px 30px ${category.primaryColor}66` // Telegram floating + усиленная тень
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'rotateY(6deg)' // Возврат к исходному состоянию
    e.currentTarget.style.boxShadow = `${Shadows.telegram.card}, 0 10px 20px ${category.primaryColor}4D`
  }

  return (
    <div style={cardStyle}>
      <div 
        style={innerCardStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
      >
        {/* Фоновое изображение */}
        {category.image ? (
          <div style={backgroundImageStyle} />
        ) : (
          <div style={fallbackIconStyle}>
            {category.icon}
          </div>
        )}

        {/* Градиентное наложение */}
        <div style={gradientOverlayStyle} />

        {/* Контент */}
        <div style={contentStyle}>
          {/* Бейджи популярности/новизны */}
          {(category.isPopular || category.isNew) && (
            <div style={badgeStyle}>
              {category.isPopular ? 'ПОПУЛЯРНО' : 'NEW'}
            </div>
          )}
          
          <h3 style={nameStyle}>{category.name}</h3>
          <p style={descriptionStyle}>{category.description}</p>
          {showCount && (
            <p style={countStyle}>{category.productCount} товаров</p>
          )}
        </div>
      </div>
    </div>
  )
} 