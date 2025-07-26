/**
 * ⚙️ SHADOW MENU CONFIG - Конфигурация блока теневого меню
 */

import { BlockConfig } from '../../shared/types'

export const SHADOW_MENU_CONFIG: BlockConfig = {
  id: 'shadow-menu',
  name: 'Теневое меню',
  category: 'menus',
  icon: 'shadow-menu',
  description: 'Темное меню с глубокими тенями точно как в Flutter',
  component: 'ShadowMenu',
  
  defaultData: {
    items: [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'favorites', badge: 5 },
      { id: 'cart', title: 'Корзина', icon: 'cart', badge: 3 },
      { id: 'profile', title: 'Профиль', icon: 'profile' }
    ],
    selectedIndex: 0,
    backgroundColor: '#000000',
    selectedColor: '#FFFFFF',
    shadowColor: '#000000'
  },
  
  tags: ['menu', 'navigation', 'shadow', 'dark', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 