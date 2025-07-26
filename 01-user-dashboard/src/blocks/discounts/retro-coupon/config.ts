/**
 * ⚙️ RETRO COUPON CONFIG - Конфигурация блока ретро купона
 */

import { BlockConfig } from '../../shared/types'

export const RETRO_COUPON_CONFIG: BlockConfig = {
  id: 'retro-coupon',
  name: 'Ретро купон',
  category: 'discounts',
  icon: 'retro-coupon',
  description: 'Винтажный стиль с бежевыми тонами и песочными часами',
  component: 'RetroCoupon',
  
  defaultData: {
    title: 'Промокод дня',
    description: 'Специальное предложение',
    discount: '25%',
    primaryColor: '#92400E',
    secondaryColor: '#FEF3C7',
    code: 'TODAY25'
  },
  
  tags: ['discount', 'coupon', 'retro', 'vintage', 'telegram-ready'],
  version: '1.0.0'
} 