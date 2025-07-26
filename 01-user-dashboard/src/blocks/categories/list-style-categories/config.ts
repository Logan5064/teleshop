/**
 * ⚙️ LIST STYLE CATEGORIES CONFIG - Конфигурация блока списковых категорий
 */

import { BlockConfig } from '../../shared/types'

export const LIST_STYLE_CATEGORIES_CONFIG: BlockConfig = {
  id: 'list-style-categories',
  name: 'Списковые категории',
  category: 'categories',
  icon: 'list-style-categories',
  description: 'Компактный список с иконками точно как в Flutter',
  component: 'ListStyleCategories',
  
  defaultData: {
    title: 'Все категории',
    categories: [
      {
        id: '1',
        name: 'Электроника',
        description: 'Гаджеты и устройства',
        primaryColor: '#2196F3',
        secondaryColor: '#1976D2',
        icon: '📱',
        productCount: 1234
      },
      {
        id: '2',
        name: 'Одежда',
        description: 'Стиль и мода',
        primaryColor: '#E91E63',
        secondaryColor: '#C2185B',
        icon: '👕',
        productCount: 856
      },
      {
        id: '3',
        name: 'Спорт',
        description: 'Здоровье и фитнес',
        primaryColor: '#4CAF50',
        secondaryColor: '#388E3C',
        icon: '⚽',
        productCount: 567
      },
      {
        id: '4',
        name: 'Дом',
        description: 'Уют и комфорт',
        primaryColor: '#FF9800',
        secondaryColor: '#F57C00',
        icon: '🏠',
        productCount: 423
      }
    ],
    showCount: true
  },
  
  tags: ['categories', 'list', 'animated', 'compact', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 