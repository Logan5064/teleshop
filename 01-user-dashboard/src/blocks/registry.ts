/**
 * 📋 BLOCKS REGISTRY - Единый реестр всех блоков
 * Автоматическая регистрация блоков для конструктора
 */

import { BlockConfig, CategoryConfig } from './shared/types'
import { 
  SPRING_SALE_CONFIG, 
  SALE_TIMER_CONFIG, 
  PROMO_CODE_CONFIG, 
  ELEGANT_OFFER_CONFIG,
  FLASH_SALE_CONFIG,
  RETRO_COUPON_CONFIG
} from './discounts'
// Импорты меню убраны - меню теперь в page_settings
// import {
//   FLOATING_MENU_CONFIG,
//   WAVE_MENU_CONFIG,
//   SEGMENTED_MENU_CONFIG,
//   ANIMATED_MENU_CONFIG,
//   GLOW_MENU_CONFIG,
//   SHADOW_MENU_CONFIG
// } from './menus'
import { 
  VIDEO_CARD_CATEGORIES_CONFIG,
  CARD_STYLE_CATEGORIES_CONFIG,
  CAROUSEL_CATEGORIES_CONFIG,
  LIST_STYLE_CATEGORIES_CONFIG,
  IMAGE_CATEGORIES_CONFIG
} from './categories'
import { 
  CAROUSEL_3D_SLIDER_CONFIG,
  VERTICAL_SLIDER_CONFIG,
  STACK_SLIDER_CONFIG,
  FADE_SLIDER_CONFIG
} from './sliders'
import { 
  CONTACTS_CONFIG
} from './contacts'

// Реестр всех блоков
export const BLOCKS_REGISTRY: Record<string, BlockConfig> = {
  // 🎁 КАТЕГОРИЯ DISCOUNTS - 6 блоков ✅
  [SPRING_SALE_CONFIG.id]: SPRING_SALE_CONFIG,
  [SALE_TIMER_CONFIG.id]: SALE_TIMER_CONFIG,
  [PROMO_CODE_CONFIG.id]: PROMO_CODE_CONFIG,
  [ELEGANT_OFFER_CONFIG.id]: ELEGANT_OFFER_CONFIG,
  [FLASH_SALE_CONFIG.id]: FLASH_SALE_CONFIG,
  [RETRO_COUPON_CONFIG.id]: RETRO_COUPON_CONFIG,
  
  // 📱 КАТЕГОРИЯ MENUS - УБРАНА (меню теперь в page_settings)
  // [FLOATING_MENU_CONFIG.id]: FLOATING_MENU_CONFIG,
  // [WAVE_MENU_CONFIG.id]: WAVE_MENU_CONFIG,
  // [SEGMENTED_MENU_CONFIG.id]: SEGMENTED_MENU_CONFIG,
  // [ANIMATED_MENU_CONFIG.id]: ANIMATED_MENU_CONFIG,
  // [GLOW_MENU_CONFIG.id]: GLOW_MENU_CONFIG,
  // [SHADOW_MENU_CONFIG.id]: SHADOW_MENU_CONFIG,
  
  // 🏷️ КАТЕГОРИЯ CATEGORIES - ВСЕ 5 блоков ✅
  [VIDEO_CARD_CATEGORIES_CONFIG.id]: VIDEO_CARD_CATEGORIES_CONFIG,
  [CARD_STYLE_CATEGORIES_CONFIG.id]: CARD_STYLE_CATEGORIES_CONFIG,
  [CAROUSEL_CATEGORIES_CONFIG.id]: CAROUSEL_CATEGORIES_CONFIG,
  [LIST_STYLE_CATEGORIES_CONFIG.id]: LIST_STYLE_CATEGORIES_CONFIG,
  [IMAGE_CATEGORIES_CONFIG.id]: IMAGE_CATEGORIES_CONFIG,
  
  // 🎢 КАТЕГОРИЯ SLIDERS - ВСЕ 4 блока ✅
  [CAROUSEL_3D_SLIDER_CONFIG.id]: CAROUSEL_3D_SLIDER_CONFIG,
  [VERTICAL_SLIDER_CONFIG.id]: VERTICAL_SLIDER_CONFIG,
  [STACK_SLIDER_CONFIG.id]: STACK_SLIDER_CONFIG,
  [FADE_SLIDER_CONFIG.id]: FADE_SLIDER_CONFIG,
  
  // 📞 КАТЕГОРИЯ CONTACTS - 1 блок ✅
  [CONTACTS_CONFIG.id]: CONTACTS_CONFIG
}

// Конфигурации категорий
export const CATEGORIES_CONFIG: Record<string, CategoryConfig> = {
  discounts: {
    id: 'discounts',
    name: 'Акции',
    icon: 'discounts',
    description: 'Скидки и спецпредложения',
    gradient: 'from-red-500 to-red-600'
  },
  menus: {
    id: 'menus',
    name: 'Меню',
    icon: 'menus',
    description: 'Навигационные меню',
    gradient: 'from-blue-500 to-blue-600'
  },
  categories: {
    id: 'categories',
    name: 'Категории',
    icon: 'categories', 
    description: 'Категории товаров и услуг',
    gradient: 'from-green-500 to-green-600'
  },
  sliders: {
    id: 'sliders',
    name: 'Слайдеры',
    icon: 'sliders',
    description: 'Карусели и слайдеры для контента',
    gradient: 'from-purple-500 to-purple-600'
  },
  contacts: {
    id: 'contacts',
    name: 'Контакты',
    icon: 'contacts',
    description: 'Контактная информация и способы связи',
    gradient: 'from-indigo-500 to-indigo-600'
  }
}

// Получить блоки по категории
export const getBlocksByCategory = (category: string): BlockConfig[] => {
  return Object.values(BLOCKS_REGISTRY).filter(block => block.category === category)
}

// Получить конфиг блока
export const getBlockConfig = (blockId: string): BlockConfig | undefined => {
  return BLOCKS_REGISTRY[blockId]
}

// Получить все категории с блоками
export const getCategoriesWithBlocks = () => {
  return Object.values(CATEGORIES_CONFIG).map(category => ({
    ...category,
    blocks: getBlocksByCategory(category.id),
    count: getBlocksByCategory(category.id).length
  }))
} 