/**
 * ⚙️ FADE SLIDER CONFIG - Конфигурация блока слайдера с затемнением
 */

import { BlockConfig } from '../../shared/types'

export const FADE_SLIDER_CONFIG: BlockConfig = {
  id: 'fade-slider',
  name: 'Слайдер с затемнением',
  category: 'sliders',
  icon: 'fade-slider',
  description: 'Плавные переходы затемнения между слайдами точно как в Flutter',
  component: 'FadeSlider',
  
  defaultData: {
    title: 'Плавные переходы',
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
    autoplay: true,
    showDots: true,
    duration: 4000
  },
  
  tags: ['sliders', 'fade', 'animated', 'smooth', 'layered', 'flutter-style', 'telegram-ready'],
  version: '1.0.0'
} 