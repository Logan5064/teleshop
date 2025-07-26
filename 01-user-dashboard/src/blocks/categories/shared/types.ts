/**
 * 🏷️ CATEGORY TYPES - Типы для блоков категорий (НОВАЯ СТРУКТУРА)
 * Основано на MegaCategoryItem из Flutter
 */

import { ReactNode } from 'react'
import { BaseBlockProps } from '../../shared/types'

export interface CategoryData {
  id: string
  name: string
  description: string
  image?: string
  primaryColor: string
  secondaryColor?: string
  icon: string
  productCount: number
  percentage?: number
  isPopular?: boolean
  isNew?: boolean
  onTap?: () => void
}

export interface BaseCategoryData {
  title?: string
  categories?: CategoryData[]
  layout?: string
  showCount?: boolean
  primaryColor?: string
  secondaryColor?: string
}

export interface BaseCategoryProps extends BaseBlockProps {
  data: BaseCategoryData
  onCategoryClick?: (category: CategoryData) => void
}

export type CategoryType = 
  | 'video-card-categories'
  | 'carousel-categories' 
  | 'card-style-categories'
  | 'list-style-categories'
  | 'image-categories' 