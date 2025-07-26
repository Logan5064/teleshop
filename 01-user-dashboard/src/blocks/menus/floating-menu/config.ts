/**
 * ⚙️ FLOATING MENU CONFIG - Конфигурация блока плавающего меню
 */

import { BlockConfig } from '../../shared/types'

export const FLOATING_MENU_CONFIG: BlockConfig = {
  id: 'floating-menu',
  name: 'Плавающее меню',
  category: 'menus',
  icon: 'floating-menu',
  description: 'Парящее в воздухе меню с многослойными тенями',
  component: 'FloatingMenu',
  
  defaultData: {
    items: [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'heart', badge: 3 },
      { id: 'cart', title: 'Корзина', icon: 'cart', badge: 2 },
      { id: 'profile', title: 'Профиль', icon: 'user' }
    ],
    selectedIndex: 0,
    primaryColor: '#673AB7',
    backgroundColor: '#FFFFFF'
  },
  
  tags: ['menu', 'navigation', 'floating', 'animated', 'telegram-ready'],
  version: '1.0.0'
} 