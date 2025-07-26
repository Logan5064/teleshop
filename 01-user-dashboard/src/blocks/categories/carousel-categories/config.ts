/**
 * ⚙️ CAROUSEL CATEGORIES CONFIG - Конфигурация блока карусельных категорий
 */

import { BlockConfig } from '../../shared/types'

export const CAROUSEL_CATEGORIES_CONFIG: BlockConfig = {
  id: 'carousel-categories',
  name: 'Карусельные категории',
  category: 'categories',
  icon: 'carousel-categories',
  description: 'Горизонтальная прокрутка с круглыми иконками точно как в Flutter',
  component: 'CarouselCategories',
  
  defaultData: {
    title: 'Выберите категорию',
    categories: [
      {
        id: '1',
        name: 'Электроника',
        description: 'Гаджеты',
        primaryColor: '#2196F3',
        secondaryColor: '#1976D2',
        icon: '📱',
        productCount: 1234
      },
      {
        id: '2',
        name: 'Одежда',
        description: 'Мода',
        primaryColor: '#E91E63',
        secondaryColor: '#C2185B',
        icon: '👕',
        productCount: 856
      },
      {
        id: '3',
        name: 'Спорт',
        description: 'Фитнес',
        primaryColor: '#4CAF50',
        secondaryColor: '#388E3C',
        icon: '⚽',
        productCount: 567
      },
      {
        id: '4',
        name: 'Дом',
        description: 'Уют',
        primaryColor: '#FF9800',
        secondaryColor: '#F57C00',
        icon: '🏠',
        productCount: 423
      }
    ],
    showCount: true
  },
  
  tags: ['categories', 'carousel', 'animated', 'circular', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 