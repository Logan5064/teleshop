/**
 * ⚙️ WAVE MENU CONFIG - Конфигурация блока волнового меню
 */

import { BlockConfig } from '../../shared/types'

export const WAVE_MENU_CONFIG: BlockConfig = {
  id: 'wave-menu',
  name: 'Волновое меню',
  category: 'menus',
  icon: 'wave-menu',
  description: 'Меню с волновым эффектом при выборе элементов',
  component: 'WaveMenu',
  
  defaultData: {
    items: [
      { id: 'home', title: 'Главная', icon: 'home' },
      { id: 'search', title: 'Поиск', icon: 'search' },
      { id: 'favorites', title: 'Избранное', icon: 'heart' },
      { id: 'profile', title: 'Профиль', icon: 'user' }
    ],
    selectedIndex: 0,
    waveColor: '#4F46E5',
    backgroundColor: '#F8FAFC'
  },
  
  tags: ['menu', 'navigation', 'wave', 'animated', 'telegram-ready'],
  version: '1.0.0'
} 