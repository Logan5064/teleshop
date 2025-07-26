/**
 * ⚙️ CARD STYLE CATEGORIES CONFIG - Конфигурация блока карточных категорий
 */

import { BlockConfig } from '../../shared/types'

export const CARD_STYLE_CATEGORIES_CONFIG: BlockConfig = {
  id: 'card-style-categories',
  name: 'Карточные категории',
  category: 'categories',
  icon: 'card-style-categories',
  description: 'Элегантные карточки с изображениями точно как в Flutter',
  component: 'CardStyleCategories',
  
  defaultData: {
    title: 'Категории товаров',
    categories: [
      {
        id: '1',
        name: 'Электроника',
        description: 'Гаджеты и устройства',
        image: 'https://via.placeholder.com/200x150/2196F3/ffffff?text=Tech',
        primaryColor: '#2196F3',
        secondaryColor: '#1976D2',
        icon: '📱',
        productCount: 1234,
        isPopular: true
      },
      {
        id: '2',
        name: 'Одежда',
        description: 'Стиль и мода',
        image: 'https://via.placeholder.com/200x150/E91E63/ffffff?text=Fashion',
        primaryColor: '#E91E63',
        secondaryColor: '#C2185B',
        icon: '👕',
        productCount: 856
      },
      {
        id: '3',
        name: 'Красота',
        description: 'Косметика и уход',
        image: 'https://via.placeholder.com/200x150/9C27B0/ffffff?text=Beauty',
        primaryColor: '#9C27B0',
        secondaryColor: '#7B1FA2',
        icon: '💄',
        productCount: 432,
        isNew: true
      }
    ],
    showCount: true
  },
  
  tags: ['categories', 'cards', 'animated', 'images', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 