/**
 * 🎯 TELESHOP BLOCKS - Главный экспорт всех блоков
 * Новая модульная система блоков для конструктора
 */

// Экспорт реестра и утилит
export * from './registry'
export * from './shared/types'
export * from './shared/styles'

// Экспорт категорий
export * from './discounts'
export * from './menus'
export * from './categories'
export * from './sliders'

// Компоненты для рендеринга (будет использоваться в PreviewPanel)
export const BLOCK_COMPONENTS = {
  // 🎁 DISCOUNTS - 6 компонентов ✅
  SpringSale: () => import('./discounts/spring-sale').then(m => m.SpringSale),
  SaleTimer: () => import('./discounts/sale-timer').then(m => m.SaleTimer),
  PromoCode: () => import('./discounts/promo-code').then(m => m.PromoCode),
  ElegantOffer: () => import('./discounts/elegant-offer').then(m => m.ElegantOffer),
  FlashSale: () => import('./discounts/flash-sale').then(m => m.FlashSale),
  RetroCoupon: () => import('./discounts/retro-coupon').then(m => m.RetroCoupon),
  
  // 📱 MENUS - ВСЕ 6 компонентов ✅
  FloatingMenu: () => import('./menus/floating-menu').then(m => m.FloatingMenu),
  WaveMenu: () => import('./menus/wave-menu').then(m => m.WaveMenu),
  SegmentedMenu: () => import('./menus/segmented-menu').then(m => m.SegmentedMenu),
  AnimatedMenu: () => import('./menus/animated-menu').then(m => m.AnimatedMenu),
  GlowMenu: () => import('./menus/glow-menu').then(m => m.GlowMenu),
  ShadowMenu: () => import('./menus/shadow-menu').then(m => m.ShadowMenu),
  
  // 🏷️ CATEGORIES - ВСЕ 5 компонентов ✅
  VideoCardCategories: () => import('./categories/video-card-categories').then(m => m.VideoCardCategories),
  CardStyleCategories: () => import('./categories/card-style-categories').then(m => m.CardStyleCategories),
  CarouselCategories: () => import('./categories/carousel-categories').then(m => m.CarouselCategories),
  ListStyleCategories: () => import('./categories/list-style-categories').then(m => m.ListStyleCategories),
  ImageCategories: () => import('./categories/image-categories').then(m => m.ImageCategories),
  
  // 🎢 SLIDERS - ВСЕ 4 компонента ✅
  Carousel3DSlider: () => import('./sliders/carousel-3d-slider').then(m => m.Carousel3DSlider),
  VerticalSlider: () => import('./sliders/vertical-slider').then(m => m.VerticalSlider),
  StackSlider: () => import('./sliders/stack-slider').then(m => m.StackSlider),
  FadeSlider: () => import('./sliders/fade-slider').then(m => m.FadeSlider)
} 