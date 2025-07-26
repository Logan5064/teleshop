/**
 * 🎯 PROMOTIONS - Все промо блоки для конструктора
 * Блоки скидок, акций и специальных предложений
 */

import { BlockType } from '@/types/blocks'

export interface PromotionBlock {
  id: string
  type: BlockType
  name: string
  description: string
  icon: string
  category: 'discount' | 'promotion' | 'special'
}

export const promotionBlocks: PromotionBlock[] = [
  // 💥 МЕГА-СКИДКИ (поддерживаются WebApp генератором)
  {
    id: 'sale-timer',
    type: 'sale-timer',
    name: 'Таймер акции',
    description: 'Обратный отсчет с остатком товаров',
    icon: '⏰',
    category: 'promotion'
  },
  {
    id: 'promo-code',
    type: 'promo-code',
    name: 'Промокод',
    description: 'Код с кнопкой копирования',
    icon: '🏷️',
    category: 'discount'
  },
  {
    id: 'spring-sale',
    type: 'spring-sale',
    name: 'Весенняя акция',
    description: 'Встречаем весну со скидками',
    icon: '☀️',
    category: 'discount'
  },
  {
    id: 'elegant-offer',
    type: 'elegant-offer',
    name: 'Элегантное предложение',
    description: 'Купон на скидку 500₽',
    icon: '🎫',
    category: 'special'
  },
  {
    id: 'flash-sale',
    type: 'flash-sale',
    name: 'Неоновая акция',
    description: 'Киберпанк FLASH SALE',
    icon: '⚡',
    category: 'promotion'
  },
  {
    id: 'retro-coupon',
    type: 'retro-coupon',
    name: 'Ретро купон',
    description: 'Винтажный купон с песочными часами',
    icon: '⏳',
    category: 'special'
  }
]

export default promotionBlocks 