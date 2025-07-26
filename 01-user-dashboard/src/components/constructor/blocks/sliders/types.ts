/**
 * 🎭 SLIDER TYPES - Типы слайдеров
 * Основано на MegaSliderItem из Flutter
 */

import { ReactNode } from 'react'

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

export interface SliderProps {
  data?: {
    items?: SliderItem[]
    title?: string
    autoplay?: boolean
    showDots?: boolean
    duration?: number
  }
  className?: string
  style?: React.CSSProperties
  onSlideChange?: (index: number) => void
}

export interface SliderBlockData {
  title?: string
  items?: SliderItem[]
  autoplay?: boolean
  showDots?: boolean
  duration?: number
  primaryColor?: string
  secondaryColor?: string
}

export type SliderType = 
  | 'carousel-3d-slider'
  | 'vertical-slider' 
  | 'stack-slider'
  | 'fade-slider' 