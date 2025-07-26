/**
 * 🎛️ МЕГА-МЕНЮ - Главный экспорт
 * 6 потрясающих стилей навигационных меню
 */

import type { MenuItemModel } from './types'

// Компоненты меню
export { FloatingMenu } from './FloatingMenu'
export { WaveMenu } from './WaveMenu' 
export { SegmentedMenu } from './SegmentedMenu'
export { AnimatedMenu } from './AnimatedMenu'
export { ShadowMenu } from './ShadowMenu'
export { GlowMenu } from './GlowMenu'

// Типы
export type { MenuItemModel, BaseMenuProps, AnimatedMenuProps } from './types'

// Примеры данных для меню
export const SAMPLE_MENU_ITEMS: MenuItemModel[] = [
  {
    id: 'home',
    title: 'Главная',
    icon: '🏠',
  },
  {
    id: 'search',
    title: 'Поиск',
    icon: '🔍',
  },
  {
    id: 'favorites',
    title: 'Избранное',
    icon: '❤️',
    badge: 3
  },
  {
    id: 'cart',
    title: 'Корзина',
    icon: '🛒',
    badge: 12
  },
  {
    id: 'profile',
    title: 'Профиль',
    icon: '👤',
  },
]

// Конфигурации меню для конструктора
export const MENUS_WIDGETS = [
  {
    id: 'floating-menu',
    name: 'Плавающее меню',
    description: 'Парящее в воздухе меню с тенями',
    component: 'FloatingMenu',
    icon: '🎈',
    category: 'menus',
    hasAnimation: false,
    previewImage: '/previews/menus/floating-menu.png'
  },
  {
    id: 'wave-menu',
    name: 'Волнистое меню',
    description: 'С волновыми эффектами',
    component: 'WaveMenu', 
    icon: '🌊',
    category: 'menus',
    hasAnimation: true,
    previewImage: '/previews/menus/wave-menu.png'
  },
  {
    id: 'segmented-menu',
    name: 'Сегментированное меню',
    description: 'Четкие сегменты',
    component: 'SegmentedMenu',
    icon: '🎯',
    category: 'menus',
    hasAnimation: false,
    previewImage: '/previews/menus/segmented-menu.png'
  },
  {
    id: 'animated-menu',
    name: 'Анимированное меню',
    description: 'Плавные переходы',
    component: 'AnimatedMenu',
    icon: '✨',
    category: 'menus',
    hasAnimation: true,
    previewImage: '/previews/menus/animated-menu.png'
  },
  {
    id: 'shadow-menu',
    name: 'Меню с тенями',
    description: 'Глубокие тени',
    component: 'ShadowMenu',
    icon: '🌑',
    category: 'menus',
    hasAnimation: false,
    previewImage: '/previews/menus/shadow-menu.png'
  },
  {
    id: 'glow-menu',
    name: 'Меню с подсветкой',
    description: 'Яркое свечение',
    component: 'GlowMenu',
    icon: '💎',
    category: 'menus',
    hasAnimation: true,
    previewImage: '/previews/menus/glow-menu.png'
  }
] as const

// Дефолтный экспорт для совместимости с главным index.ts
export default MENUS_WIDGETS 