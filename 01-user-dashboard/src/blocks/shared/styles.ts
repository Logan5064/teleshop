/**
 * 🎨 ОБЩИЕ СТИЛИ ДЛЯ БЛОКОВ
 * Только специфичные для блоков стили, дизайн-система остается отдельно
 */

import { CSSProperties } from 'react'

// Базовые стили контейнеров блоков
export const BLOCK_CONTAINER_STYLES: Record<string, CSSProperties> = {
  base: {
    margin: '8px 0',
    borderRadius: '16px',
    position: 'relative',
    cursor: 'pointer'
  },
  
  discount: {
    padding: '20px',
    color: '#FFFFFF'
  },
  
  menu: {
    padding: '16px'
  },
  
  category: {
    padding: '16px',
    background: '#FFFFFF'
  }
}

// Стили для эффектов
export const BLOCK_EFFECTS: Record<string, CSSProperties> = {
  glassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)'
  },
  
  neumorphism: {
    background: '#ecf0f3',
    boxShadow: '-5px -5px 10px rgba(255, 255, 255, 0.7), 5px 5px 10px rgba(0, 0, 0, 0.1)'
  },
  
  shadow: {
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
  }
}

// Градиенты для блоков скидок
export const DISCOUNT_GRADIENTS: Record<string, string> = {
  orange: 'linear-gradient(135deg, #FF6B35, #FFA726)',
  green: 'linear-gradient(135deg, #4ADE80, #86EFAC)',
  blue: 'linear-gradient(135deg, #3B82F6, #1976D2)',
  purple: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
  pink: 'linear-gradient(135deg, #E879F9, #BE185D)'
}

// Утилиты для создания стилей
export const createBlockStyle = (
  baseStyle: CSSProperties,
  gradient?: string,
  effects?: string[]
): CSSProperties => {
  let style = { ...BLOCK_CONTAINER_STYLES.base, ...baseStyle }
  
  if (gradient) {
    style.background = gradient
  }
  
  if (effects) {
    effects.forEach(effect => {
      if (BLOCK_EFFECTS[effect]) {
        style = { ...style, ...BLOCK_EFFECTS[effect] }
      }
    })
  }
  
  return style
} 