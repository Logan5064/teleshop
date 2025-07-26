// Настройки блоков по умолчанию TeleShop Constructor V3 ✅
// Обновлено для работы с новыми блоками из @blocks/

import { getBlockConfig } from '@blocks/registry'
import type { MenuItem } from '@blocks/menus/floating-menu/FloatingMenu'

export function getBlockDefaults(type: string): any {
  // Попытка получить дефолтные данные из registry
  const blockConfig = getBlockConfig(type)
  if (blockConfig?.defaultData) {
    return blockConfig.defaultData
  }

  // Fallback для старых блоков
  switch (type) {
    // ============ НОВЫЕ БЛОКИ МЕНЮ ============
    case 'floating-menu':
    case 'wave-menu':
    case 'segmented-menu':
    case 'animated-menu':
    case 'shadow-menu':
    case 'glow-menu':
      return {
        items: [
          {
            id: 'home',
            title: 'Главная',
            icon: '🏠',
          },
          {
            id: 'catalog',
            title: 'Каталог',
            icon: '📱',
          },
          {
            id: 'cart',
            title: 'Корзина',
            icon: '🛒',
            badge: 3
          },
          {
            id: 'profile',
            title: 'Профиль',
            icon: '👤',
          }
        ] as MenuItem[],
        selectedIndex: 0
      }

    // ============ НОВЫЕ БЛОКИ СКИДОК ============
    case 'spring-sale':
      return {
        title: 'Весенняя акция',
        description: 'Встречаем весну со скидками',
        discount: '30%',
        primaryColor: '#4ADE80',
        secondaryColor: '#86EFAC',
        code: 'SPRING30'
      }

    case 'sale-timer':
      return {
        title: 'Финальная распродажа',
        description: 'Скидки только сегодня',
        discount: '50%',
        primaryColor: '#EF4444',
        secondaryColor: '#F87171',
        hours: 2,
        minutes: 15,
        seconds: 30
      }

    case 'promo-code':
      return {
        title: 'Промо-код',
        description: 'Скидка 25% на первый заказ',
        discount: '25%',
        primaryColor: '#8B5CF6',
        secondaryColor: '#A78BFA',
        code: 'FIRST25'
      }

    case 'elegant-offer':
      return {
        title: 'Эксклюзивное предложение',
        description: 'Только для VIP клиентов',
        discount: '40%',
        primaryColor: '#6366F1',
        secondaryColor: '#8B5CF6',
        buttonText: 'Получить скидку'
      }

    case 'flash-sale':
      return {
        title: '⚡ FLASH SALE',
        description: 'Мгновенные скидки',
        discount: '60%',
        primaryColor: '#F59E0B',
        secondaryColor: '#FDE68A',
        oldPrice: '1999₽',
        newPrice: '799₽'
      }

    case 'retro-coupon':
      return {
        title: 'ВИНТАЖНАЯ СКИДКА',
        description: 'Ретро предложение',
        discount: '30%',
        primaryColor: '#D97706',
        secondaryColor: '#FCD34D',
        validUntil: '31.12.2024',
        code: 'RETRO30'
      }

    // ============ БЛОКИ КАТЕГОРИЙ ============
    case 'video-card-categories':
    case 'carousel-categories':
    case 'card-style-categories':
    case 'list-style-categories':
    case 'image-categories':
      return {
        title: 'Категории товаров',
        categories: [],
        showCount: true
      }

    // ============ БЛОКИ СЛАЙДЕРОВ ============
    case 'carousel-3d-slider':
    case 'vertical-slider':
    case 'stack-slider':
    case 'fade-slider':
      return {
        title: 'Слайдер',
        items: [],
        autoplay: true,
        showDots: true,
        duration: 4000
      }

    // ============ ОСТАЛЬНЫЕ ТИПЫ (ПОКА НЕ РЕАЛИЗОВАНЫ) ============
    default:
      console.warn(`Block type "${type}" not implemented yet. Returning empty defaults.`)
      return {}
  }
}