/**
 * 🎭 MEGA SLIDERS BLOCKS - Блоки мега слайдеров для конструктора
 * Портировано из Flutter mega_sliders.dart (1,2,4,7)
 */

import { BlockType } from '@/types/blocks'

export interface MegaSliderBlock {
  id: string
  type: BlockType
  name: string
  description: string
  icon: string
  category: 'slider'
}

export const megaSliderBlocks: MegaSliderBlock[] = [
  {
    id: 'carousel-3d-slider',
    type: 'carousel-3d-slider',
    name: '3D Карусель',
    description: 'Объемная карусель с перспективой',
    icon: '🎠',
    category: 'slider'
  },
  {
    id: 'vertical-slider',
    type: 'vertical-slider',
    name: 'Вертикальный слайдер',
    description: 'Стильный с вертикальными индикаторами',
    icon: '📋',
    category: 'slider'
  },
  {
    id: 'stack-slider',
    type: 'stack-slider',
    name: 'Стек карточек',
    description: 'Карточки друг на друге',
    icon: '🎴',
    category: 'slider'
  },
  {
    id: 'fade-slider',
    type: 'fade-slider',
    name: 'Слайдер с затемнением',
    description: 'Плавные переходы затемнения',
    icon: '🌅',
    category: 'slider'
  }
] 