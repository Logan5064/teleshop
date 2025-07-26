import { classicDesign } from './classic'
import { minimalDesign } from './minimal'
import { cardDesign } from './card'
import { premiumDesign } from './premium'
import { darkModernDesign } from './dark-modern'
import { DesignConfig, DesignStyleType, DesignStyles } from './types'

// Экспорт отдельных дизайнов
export { classicDesign, minimalDesign, cardDesign, premiumDesign, darkModernDesign }

// Экспорт типов
export type { DesignConfig, DesignStyleType, DesignStyles }

// Все дизайны в одном объекте
export const designs: Record<DesignStyleType, DesignConfig> = {
  classic: classicDesign,
  minimal: minimalDesign,
  card: cardDesign,
  premium: premiumDesign,
  'dark-modern': darkModernDesign
}

// Массив всех дизайнов для UI
export const designsList: DesignConfig[] = [
  classicDesign,
  minimalDesign,
  cardDesign,
  premiumDesign,
  darkModernDesign
]

// Функция для получения стилей по ID
export const getDesignStyles = (designId: DesignStyleType = 'classic'): DesignStyles => {
  return designs[designId]?.styles || designs.classic.styles
}

// Функция для получения конфига дизайна
export const getDesignConfig = (designId: DesignStyleType = 'classic'): DesignConfig => {
  return designs[designId] || designs.classic
} 