/**
 * ⚙️ SEGMENTED MENU CONFIG - Конфигурация блока сегментированного меню
 */

import { BlockConfig } from '../../shared/types'

export const SEGMENTED_MENU_CONFIG: BlockConfig = {
  id: 'segmented-menu',
  name: 'Сегментированное меню',
  category: 'menus',
  icon: 'segmented-menu',
  description: 'Четкие сегменты с анимированным индикатором точно как в Flutter',
  component: 'SegmentedMenu',
  
  defaultData: {
    items: [
      { id: 'all', title: 'Все' },
      { id: 'popular', title: 'Популярное', badge: 5 },
      { id: 'new', title: 'Новинки' },
      { id: 'sales', title: 'Скидки', badge: 12 }
    ],
    selectedIndex: 0,
    primaryColor: '#673AB7',
    backgroundColor: '#EEEEEE',
    indicatorColor: '#673AB7'
  },
  
  tags: ['menu', 'navigation', 'segmented', 'animated', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 