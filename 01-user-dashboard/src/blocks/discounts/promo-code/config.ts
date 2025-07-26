/**
 * ⚙️ PROMO CODE CONFIG - Конфигурация блока промокода
 */

import { BlockConfig } from '../../shared/types'

export const PROMO_CODE_CONFIG: BlockConfig = {
  id: 'promo-code',
  name: 'Промокод',
  category: 'discounts',
  icon: 'promo-code',
  description: 'Белый виджет с промокодом и кнопкой копирования',
  component: 'PromoCode',
  
  defaultData: {
    title: 'Промокод дня',
    description: 'Специальное предложение',
    discount: '25%',
    primaryColor: '#3B82F6',
    code: 'TODAY25'
  },
  
  tags: ['discount', 'promo', 'copy', 'telegram-ready'],
  version: '1.0.0'
} 