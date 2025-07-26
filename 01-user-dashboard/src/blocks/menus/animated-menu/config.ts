/**
 * ⚙️ ANIMATED MENU CONFIG - Конфигурация блока анимированного меню
 */

import { BlockConfig } from '../../shared/types'

export const ANIMATED_MENU_CONFIG: BlockConfig = {
  id: 'animated-menu',
  name: 'Анимированное меню',
  category: 'menus',
  icon: 'animated-menu',
  description: 'С пульсирующими элементами точно как _pulseAnimation в Flutter',
  component: 'AnimatedMenu',
  
  defaultData: {
    items: [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'favorites', badge: 3 },
      { id: 'cart', title: 'Корзина', icon: 'cart', badge: 1 },
      { id: 'profile', title: 'Профиль', icon: 'profile' }
    ],
    selectedIndex: 0,
    animation: 0,
    backgroundColor: '#FFFFFF',
    selectedColor: '#673AB7'
  },
  
  tags: ['menu', 'navigation', 'animated', 'pulse', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 