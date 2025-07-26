/**
 * 🎨 TeleShop Constructor Blocks - Новые категории виджетов
 * 
 * 8 основных категорий для создания Telegram Web App интерфейсов
 */

// ============ НОВЫЕ КАТЕГОРИИ ВИДЖЕТОВ ============

// 🎢 Слайдеры и карусели
export { default as SlidersWidgets } from './sliders';

// 🎯 Баннеры и промо-блоки
export { default as BannersWidgets } from './banners';

// 🏷️ Категории товаров
export { default as ProductCategoriesWidgets } from './product-categories';

// 📱 Навигационные меню
export { default as MenusWidgets } from './menus';

// 📄 Заголовки секций
export { default as HeadersWidgets } from './headers';

// 🛍️ Карточки товаров
export { default as ProductCardsWidgets } from './product-cards';

// 🎁 Акции и предложения
export { default as PromotionsWidgets } from './promotions';

// 📞 Контактная информация
export { default as ContactsWidgets } from './contacts';

// ============ КОНКРЕТНЫЕ КОМПОНЕНТЫ МЕНЮ ============
// Экспорт 6 мега-меню для использования в других частях приложения

export {
  FloatingMenu,
  WaveMenu,
  SegmentedMenu,
  AnimatedMenu,
  ShadowMenu,
  GlowMenu,
  SAMPLE_MENU_ITEMS,
  type MenuItemModel,
  type BaseMenuProps,
  type AnimatedMenuProps
} from './menus';

// ============ КОНКРЕТНЫЕ КОМПОНЕНТЫ СКИДОК ============
// Экспорт 6 мега-скидок из Flutter

export {
  PercentageBanner,
  LimitedOffer,
  SeasonalSale,
  FreeShipping,
  BundleOffer,
  MemberDiscount,
  type DiscountData,
  type DiscountProps,
  DiscountType
} from './discounts';

// ============ КАТЕГОРИИ ДЛЯ БЛОК-СЕЛЕКТОРА ============
export const WIDGET_CATEGORIES = [
  {
    id: 'sliders',
    name: 'Слайдеры',
    icon: '🎢',
    description: 'Карусели и слайдеры для контента'
  },
  {
    id: 'banners', 
    name: 'Баннеры',
    icon: '🎯',
    description: 'Промо баннеры и рекламные блоки'
  },
  {
    id: 'product-categories',
    name: 'Категории',
    icon: '🏷️', 
    description: 'Категории товаров и услуг'
  },
  {
    id: 'menus',
    name: 'Меню',
    icon: '📱',
    description: 'Навигационные меню'
  },
  {
    id: 'headers',
    name: 'Заголовки',
    icon: '📄',
    description: 'Заголовки секций и блоков'
  },
  {
    id: 'product-cards',
    name: 'Товары', 
    icon: '🛍️',
    description: 'Карточки товаров'
  },
  {
    id: 'promotions',
    name: 'Акции',
    icon: '🎁',
    description: 'Скидки и спецпредложения'
  },
  {
    id: 'contacts',
    name: 'Контакты',
    icon: '📞',
    description: 'Контактная информация'
  }
] as const 