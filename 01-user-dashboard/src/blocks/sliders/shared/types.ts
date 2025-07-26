/**
 * 🎭 SLIDER TYPES - Типы для блоков слайдеров (НОВАЯ СТРУКТУРА)
 * Основано на MegaSliderItem из Flutter
 */

import { ReactNode } from 'react'
import { BaseBlockProps } from '../../shared/types'

export interface SliderItem {
  id: string
  title: string
  subtitle: string
  description: string
  image?: string
  primaryColor: string
  secondaryColor: string
  badge: string
  onTap?: () => void
}

export interface BaseSliderData {
  title?: string
  items?: SliderItem[]
  autoplay?: boolean
  showDots?: boolean
  duration?: number
  primaryColor?: string
  secondaryColor?: string
}

export interface BaseSliderProps extends BaseBlockProps {
  data: BaseSliderData
  onSlideChange?: (index: number) => void
}

export type SliderType = 
  | 'carousel-3d-slider'
  | 'vertical-slider' 
  | 'stack-slider'
  | 'fade-slider' 