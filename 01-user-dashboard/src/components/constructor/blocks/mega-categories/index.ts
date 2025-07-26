/**
 * 🏷️ MEGA CATEGORIES BLOCKS - Блоки мега категорий для конструктора
 * Портировано из Flutter mega_categories.dart (1,3,7,8,9)
 */

import { BlockType } from '@/types/blocks'

export interface MegaCategoryBlock {
  id: string
  type: BlockType
  name: string
  description: string
  icon: string
  category: 'category'
}

export const megaCategoryBlocks: MegaCategoryBlock[] = [
  {
    id: 'video-card-categories',
    type: 'video-card-categories',
    name: 'Видеокарты категории',
    description: '3D карточки с глубиной и тенями',
    icon: '🎮',
    category: 'category'
  },
  {
    id: 'carousel-categories',
    type: 'carousel-categories',
    name: 'Карусель категорий',
    description: 'Круглые иконки с прокруткой',
    icon: '🎠',
    category: 'category'
  },
  {
    id: 'card-style-categories',
    type: 'card-style-categories',
    name: 'Стиль карточек',
    description: 'Элегантные карточки с изображениями',
    icon: '🃏',
    category: 'category'
  },
  {
    id: 'list-style-categories',
    type: 'list-style-categories',
    name: 'Стиль списка',
    description: 'Компактный список с иконками',
    icon: '📋',
    category: 'category'
  },
  {
    id: 'image-categories',
    type: 'image-categories',
    name: 'Категории с изображениями',
    description: 'Фоновые изображения с градиентами',
    icon: '🖼️',
    category: 'category'
  }
] 