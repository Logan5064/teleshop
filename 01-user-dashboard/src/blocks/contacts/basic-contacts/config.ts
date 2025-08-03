/**
 * ⚙️ CONTACTS BLOCK CONFIG - Конфигурация блока контактов
 */

import { BlockConfig } from '../../shared/types'

export const CONTACTS_CONFIG: BlockConfig = {
  id: 'basic-contacts',
  name: 'Контакты',
  category: 'contacts',
  icon: 'contacts',
  description: 'Блок с контактной информацией: телефон, email, адрес, время работы',
  component: 'ContactsBlock',
  
  defaultData: {
    title: 'Контакты',
    phone: '+7 (999) 123-45-67',
    email: 'info@example.com',
    address: 'г. Москва, ул. Примерная, д. 123',
    workingHours: 'Пн-Пт: 9:00-18:00',
    primaryColor: '#3B82F6',
    secondaryColor: '#60A5FA',
    showTitle: true,
    showPhone: true,
    showEmail: true,
    showAddress: true,
    showWorkingHours: true
  },
  
  tags: ['contacts', 'info', 'phone', 'email', 'address', 'telegram-ready'],
  version: '1.0.0'
} 