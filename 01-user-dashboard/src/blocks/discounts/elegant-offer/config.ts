/**
 * ⚙️ ELEGANT OFFER CONFIG - Конфигурация блока элегантного предложения
 */

import { BlockConfig } from '../../shared/types'

export const ELEGANT_OFFER_CONFIG: BlockConfig = {
  id: 'elegant-offer',
  name: 'Элегантное предложение',
  category: 'discounts',
  icon: 'elegant-offer',
  description: 'Светлый купон на скидку с кодом',
  component: 'ElegantOffer',
  
  defaultData: {
    title: 'Купон на скидку',
    description: 'Получите 500₽ скидки',
    discount: '500₽',
    primaryColor: '#E879F9',
    code: 'SAVE500'
  },
  
  tags: ['discount', 'coupon', 'elegant', 'telegram-ready'],
  version: '1.0.0'
} 