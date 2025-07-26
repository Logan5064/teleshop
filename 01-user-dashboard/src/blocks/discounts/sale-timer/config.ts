/**
 * ⚙️ SALE TIMER CONFIG - Конфигурация блока таймера акции
 */

import { BlockConfig } from '../../shared/types'

export const SALE_TIMER_CONFIG: BlockConfig = {
  id: 'sale-timer',
  name: 'Таймер акции',
  category: 'discounts',
  icon: 'sale-timer',
  description: 'Обратный отсчет с остатком товаров',
  component: 'SaleTimer',
  
  defaultData: {
    title: 'Мега распродажа',
    description: 'Скидка до 70% на все товары',
    discount: '70%',
    primaryColor: '#FF6B35',
    secondaryColor: '#FFA726',
    remainingItems: 156,
    initialHours: 21,
    initialMinutes: 15,
    initialSeconds: 10
  },
  
  tags: ['discount', 'timer', 'animated', 'telegram-ready'],
  version: '1.0.0'
} 