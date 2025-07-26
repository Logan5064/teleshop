/**
 * ⚙️ VIDEO CARD CATEGORIES CONFIG - Конфигурация блока видеокарточек категорий
 */

import { BlockConfig } from '../../shared/types'

export const VIDEO_CARD_CATEGORIES_CONFIG: BlockConfig = {
  id: 'video-card-categories',
  name: 'Видеокарточки категорий',
  category: 'categories',
  icon: 'video-card-categories',
  description: 'Трёхмерные карточки с глубиной и тенями точно как в Flutter',
  component: 'VideoCardCategories',
  
  defaultData: {
    title: 'Популярные категории',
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
        productCount: 856,
        isNew: true
      },
      {
        id: '3',
        name: 'Спорт',
        description: 'Здоровье и фитнес',
        image: 'https://via.placeholder.com/200x150/4CAF50/ffffff?text=Sport',
        primaryColor: '#4CAF50',
        secondaryColor: '#388E3C',
        icon: '⚽',
        productCount: 567
      }
    ],
    showCount: true
  },
  
  tags: ['categories', '3d', 'animated', 'cards', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 