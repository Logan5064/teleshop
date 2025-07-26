/**
 * ⚙️ FLASH SALE CONFIG - Конфигурация блока неоновой акции
 */

import { BlockConfig } from '../../shared/types'

export const FLASH_SALE_CONFIG: BlockConfig = {
  id: 'flash-sale',
  name: 'Неоновая акция',
  category: 'discounts',
  icon: 'flash-sale',
  description: 'Темный киберпанк дизайн с неоновой сеткой',
  component: 'FlashSale',
  
  defaultData: {
    title: '⚡ Молниеносная распродажа',
    description: 'FLASH SALE',
    discount: '50% OFF',
    primaryColor: '#06D6A0'
  },
  
  tags: ['discount', 'flash', 'neon', 'animated', 'cyberpunk', 'telegram-ready'],
  version: '1.0.0'
} 