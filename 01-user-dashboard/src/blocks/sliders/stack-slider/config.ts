/**
 * ⚙️ STACK SLIDER CONFIG - Конфигурация блока стекового слайдера
 */

import { BlockConfig } from '../../shared/types'

export const STACK_SLIDER_CONFIG: BlockConfig = {
  id: 'stack-slider',
  name: 'Стековый слайдер',
  category: 'sliders',
  icon: 'stack-slider',
  description: 'Карточки друг на друге с переключением точно как в Flutter',
  component: 'StackSlider',
  
  defaultData: {
    title: 'Стек предложений',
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
    showDots: false,
    duration: 3000
  },
  
  tags: ['sliders', 'stack', 'animated', 'layered', 'click', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 