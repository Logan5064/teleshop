/**
 * ⚙️ SPRING SALE CONFIG - Конфигурация блока весенней акции
 */

import { BlockConfig } from '../../shared/types'

export const SPRING_SALE_CONFIG: BlockConfig = {
  id: 'spring-sale',
  name: 'Весенняя акция',
  category: 'discounts',
  icon: 'spring-sale',
  description: 'Встречаем весну со скидками',
  component: 'SpringSale',
  
  defaultData: {
    title: 'Весенняя акция',
    description: 'Встречаем весну со скидками',
    discount: '30%',
    primaryColor: '#4ADE80',
    secondaryColor: '#86EFAC',
    code: 'SPRING30'
  },
  
  tags: ['discount', 'seasonal', 'animated', 'telegram-ready'],
  version: '1.0.0'
} 