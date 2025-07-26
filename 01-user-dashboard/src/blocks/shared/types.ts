/**
 * 🎯 ОБЩИЕ ТИПЫ ДЛЯ ВСЕХ БЛОКОВ
 */

import { CSSProperties } from 'react'

// Базовые категории блоков
export type BlockCategory = 
  | 'discounts' 
  | 'menus' 
  | 'categories' 
  | 'sliders' 
  | 'banners' 
  | 'headers' 
  | 'products' 
  | 'contacts'

// Размеры компонентов
export type BlockSize = 'sm' | 'md' | 'lg' | 'xl'

// Базовый интерфейс для всех блоков
export interface BaseBlockProps {
  data?: any
  className?: string
  style?: CSSProperties
  onTap?: () => void
  size?: BlockSize
}

// Конфигурация блока в реестре
export interface BlockConfig {
  id: string
  name: string
  category: BlockCategory
  icon: string
  description: string
  component: string
  defaultData: Record<string, any>
  tags?: string[]
  version?: string
}

// Данные блока в конструкторе
export interface BlockInstance {
  id: string
  type: string
  data: Record<string, any>
  position?: number
}

// Конфигурация категории
export interface CategoryConfig {
  id: BlockCategory
  name: string
  icon: string
  description: string
  gradient: string
} 