/**
 * ⚙️ IMAGE CATEGORIES CONFIG - Конфигурация блока категорий с изображениями
 */

import { BlockConfig } from '../../shared/types'

export const IMAGE_CATEGORIES_CONFIG: BlockConfig = {
  id: 'image-categories',
  name: 'Категории с изображениями',
  category: 'categories',
  icon: 'image-categories',
  description: 'Фоновые изображения с градиентами точно как в Flutter',
  component: 'ImageCategories',
  
  defaultData: {
    title: 'Популярные категории',
    categories: [
      {
        id: '1',
        name: 'Электроника',
        description: 'Гаджеты и устройства',
        image: 'https://via.placeholder.com/200x150/2196F3/ffffff?text=Tech',
        primaryColor: '#2196F3',
        icon: '📱',
        productCount: 1234,
        isNew: true
      },
      {
        id: '2',
        name: 'Одежда',
        description: 'Стиль и мода',
        image: 'https://via.placeholder.com/200x150/E91E63/ffffff?text=Fashion',
        primaryColor: '#E91E63',
        icon: '👕',
        productCount: 856
      },
      {
        id: '3',
        name: 'Спорт',
        description: 'Здоровье и фитнес',
        image: 'https://via.placeholder.com/200x150/4CAF50/ffffff?text=Sport',
        primaryColor: '#4CAF50',
        icon: '⚽',
        productCount: 567
      }
    ],
    showCount: true
  },
  
  tags: ['categories', 'images', 'animated', 'gradients', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 