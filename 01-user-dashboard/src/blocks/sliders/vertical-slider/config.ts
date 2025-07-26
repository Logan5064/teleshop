/**
 * ⚙️ VERTICAL SLIDER CONFIG - Конфигурация блока вертикального слайдера
 */

import { BlockConfig } from '../../shared/types'

export const VERTICAL_SLIDER_CONFIG: BlockConfig = {
  id: 'vertical-slider',
  name: 'Вертикальный слайдер',
  category: 'sliders',
  icon: 'vertical-slider',
  description: 'Стильный вертикальный скролл с индикаторами точно как в Flutter',
  component: 'VerticalSlider',
  
  defaultData: {
    title: 'Вертикальные предложения',
    items: [
      {
        id: '1',
        title: 'Премиум коллекция',
        subtitle: 'Эксклюзивные товары',
        description: 'Лучшие предложения сезона',
        image: 'https://via.placeholder.com/300x200/FF6B6B/ffffff?text=Premium',
        primaryColor: '#FF6B6B',
        secondaryColor: '#FF8E53',
        badge: 'NEW'
      },
      {
        id: '2',
        title: 'Скидки до 70%',
        subtitle: 'Мега распродажа',
        description: 'Успей купить по суперценам',
        image: 'https://via.placeholder.com/300x200/4ECDC4/ffffff?text=Sale',
        primaryColor: '#4ECDC4',
        secondaryColor: '#44A08D',
        badge: 'SALE'
      },
      {
        id: '3',
        title: 'Новинки 2024',
        subtitle: 'Трендовые товары',
        description: 'Будь в тренде с нами',
        image: 'https://via.placeholder.com/300x200/A8E6CF/ffffff?text=Trend',
        primaryColor: '#A8E6CF',
        secondaryColor: '#88D8A3',
        badge: 'HOT'
      }
    ],
    autoplay: false,
    showDots: true,
    duration: 3000
  },
  
  tags: ['sliders', 'vertical', 'animated', 'indicators', 'touch', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 