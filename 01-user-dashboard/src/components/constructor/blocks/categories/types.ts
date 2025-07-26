/**
 * 🏷️ CATEGORY TYPES - Типы категорий
 * Основано на MegaCategoryItem из Flutter
 */

import { ReactNode } from 'react'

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

export interface CategoryProps {
  data?: {
    categories?: CategoryData[]
    title?: string
    showCount?: boolean
    layout?: 'grid' | 'list' | 'carousel' | 'video-card' | 'tile'
  }
  className?: string
  style?: React.CSSProperties
  onCategoryClick?: (category: CategoryData) => void
}

export interface CategoryBlockData {
  title?: string
  categories?: CategoryData[]
  layout?: string
  showCount?: boolean
  primaryColor?: string
  secondaryColor?: string
}

export type CategoryType = 
  | 'video-card-categories'
  | 'carousel-categories' 
  | 'card-style-categories'
  | 'list-style-categories'
  | 'image-categories' 