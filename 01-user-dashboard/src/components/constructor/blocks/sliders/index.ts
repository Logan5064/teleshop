/**
 * 🎭 MEGA SLIDERS - Экспорт всех слайдеров
 * Портировано из Flutter mega_sliders.dart (компоненты 1,2,4,7)
 */

export { Carousel3DSlider } from './Carousel3DSlider'
export { VerticalSlider } from './VerticalSlider'
export { StackSlider } from './StackSlider'
export { FadeSlider } from './FadeSlider'

export type { SliderItem, SliderProps, SliderBlockData, SliderType } from './types'

// Массив блоков для BlockSelector
export const sliderBlocks = [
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
    description: 'Стильный с индикаторами',
    icon: '📱',
    category: 'slider'
  },
  {
    id: 'stack-slider',
    type: 'stack-slider',
    name: 'Стек карточек',
    description: 'Карточки друг на друге',
    icon: '🃏',
    category: 'slider'
  },
  {
    id: 'fade-slider',
    type: 'fade-slider',
    name: 'Слайдер с затемнением',
    description: 'Плавные переходы',
    icon: '🌅',
    category: 'slider'
  }
]

export default sliderBlocks 