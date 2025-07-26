/**
 * ⚙️ GLOW MENU CONFIG - Конфигурация блока светящегося меню
 */

import { BlockConfig } from '../../shared/types'

export const GLOW_MENU_CONFIG: BlockConfig = {
  id: 'glow-menu',
  name: 'Светящееся меню',
  category: 'menus',
  icon: 'glow-menu',
  description: 'Яркое свечение и киберпанк стиль точно как в Flutter',
  component: 'GlowMenu',
  
  defaultData: {
    items: [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'favorites', badge: 7 },
      { id: 'cart', title: 'Корзина', icon: 'cart', badge: 2 },
      { id: 'profile', title: 'Профиль', icon: 'profile' }
    ],
    selectedIndex: 0,
    animation: 0,
    glowColor: '#00FFFF',
    backgroundColor: '#0D1B2A'
  },
  
  tags: ['menu', 'navigation', 'glow', 'cyberpunk', 'animated', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 