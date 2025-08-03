'use client'

import { useState, useCallback } from 'react'

// Типы настроек страниц
export interface CartSettings {
  style: 'sidebar' | 'modal'
  showQuantity: boolean
  showTotalPrice: boolean
  showContinueShopping: boolean
  showEmptyCartMessage: boolean
  autoSave: boolean
  currency: string
}

export interface ProfileSettings {
  showAvatar: boolean
  showName: boolean
  showEmail: boolean
  showPhone: boolean
  showOrderHistory: boolean
  allowEdit: boolean
}

export interface CheckoutSettings {
  requirePhone: boolean
  requireEmail: boolean
  requireAddress: boolean
  enableDelivery: boolean
  enablePickup: boolean
  paymentMethod: 'card' | 'cash' | 'multiple'
  autoConfirm: boolean
}

export interface CategoriesSettings {
  showImages: boolean
  showDescription: boolean
  showProductCount: boolean
  showSubcategories: boolean
  layoutStyle: 'grid' | 'list' | 'cards'
  columnsCount: number
  enableSearch: boolean
  enableFilters: boolean
  sortBy: 'name' | 'count' | 'custom'
}

export interface ProductSettings {
  showGallery: boolean
  showDescription: boolean
  showCharacteristics: boolean
  showReviews: boolean
  showRelated: boolean
  buttonText: string
  buttonStyle: 'primary' | 'secondary' | 'outline'
  designStyle: 'modern' | 'classic' | 'minimal'
}

export interface MenuSettings {
  enabled: boolean
  type: 'floating-modern' | 'fullwidth-wave'
  items: Array<{
    id: string
    title: string
    icon: string
    badge?: number
  }>
  primaryColor: string
  backgroundColor: string
  waveColor?: string
  glowColor?: string
  shadowColor?: string
  animation: boolean
}

export interface PageSettings {
  cart: CartSettings
  profile: ProfileSettings
  checkout: CheckoutSettings
  categories: CategoriesSettings
  product: ProductSettings
  menu: MenuSettings
}

// Настройки по умолчанию
const defaultPageSettings: PageSettings = {
  cart: {
    style: 'sidebar',
    showQuantity: true,
    showTotalPrice: true,
    showContinueShopping: true,
    showEmptyCartMessage: true,
    autoSave: true,
    currency: '₽'
  },
  profile: {
    showAvatar: true,
    showName: true,
    showEmail: true,
    showPhone: true,
    showOrderHistory: true,
    allowEdit: true
  },
  checkout: {
    requirePhone: true,
    requireEmail: false,
    requireAddress: true,
    enableDelivery: true,
    enablePickup: true,
    paymentMethod: 'card',
    autoConfirm: false
  },
  categories: {
    showImages: true,
    showDescription: true,
    showProductCount: true,
    showSubcategories: true,
    layoutStyle: 'grid',
    columnsCount: 2,
    enableSearch: true,
    enableFilters: true,
    sortBy: 'name'
  },
  product: {
    showGallery: true,
    showDescription: true,
    showCharacteristics: true,
    showReviews: true,
    showRelated: true,
    buttonText: 'В корзину',
    buttonStyle: 'primary',
    designStyle: 'modern'
  },
  menu: {
    enabled: true,
    type: 'floating-modern',
    items: [
      { id: 'home', title: 'Главная', icon: '🏠' },
      { id: 'catalog', title: 'Каталог', icon: '📱' },
      { id: 'cart', title: 'Корзина', icon: '🛒', badge: 0 },
      { id: 'profile', title: 'Профиль', icon: '👤' }
    ],
    primaryColor: '#007bff',
    backgroundColor: '#ffffff',
    animation: true
  }
}

export function usePageSettings(initialSettings?: Partial<PageSettings>) {
  const [pageSettings, setPageSettings] = useState<PageSettings>({
    ...defaultPageSettings,
    ...initialSettings
  })

  // Обработчики для корзины
  const updateCartSettings = useCallback((updates: Partial<CartSettings>) => {
    setPageSettings(prev => ({
      ...prev,
      cart: { ...prev.cart, ...updates }
    }))
  }, [])

  // Обработчики для профиля
  const updateProfileSettings = useCallback((updates: Partial<ProfileSettings>) => {
    setPageSettings(prev => ({
      ...prev,
      profile: { ...prev.profile, ...updates }
    }))
  }, [])

  // Обработчики для оформления заказа
  const updateCheckoutSettings = useCallback((updates: Partial<CheckoutSettings>) => {
    setPageSettings(prev => ({
      ...prev,
      checkout: { ...prev.checkout, ...updates }
    }))
  }, [])

  // Обработчики для категорий
  const updateCategoriesSettings = useCallback((updates: Partial<CategoriesSettings>) => {
    setPageSettings(prev => ({
      ...prev,
      categories: { ...prev.categories, ...updates }
    }))
  }, [])

  // Обработчики для страницы товара
  const updateProductSettings = useCallback((updates: Partial<ProductSettings>) => {
    setPageSettings(prev => ({
      ...prev,
      product: { ...prev.product, ...updates }
    }))
  }, [])

  // Обработчики для меню
  const updateMenuSettings = useCallback((updates: Partial<MenuSettings>) => {
    setPageSettings(prev => ({
      ...prev,
      menu: { ...prev.menu, ...updates }
    }))
  }, [])

  // Сброс к настройкам по умолчанию
  const resetToDefaults = useCallback(() => {
    setPageSettings(defaultPageSettings)
  }, [])

  // Загрузка настроек из дизайна
  const loadFromDesign = useCallback((design: any) => {
    if (design?.page_settings) {
      setPageSettings({
        ...defaultPageSettings,
        ...design.page_settings
      })
    }
  }, [])

  return {
    pageSettings,
    updateCartSettings,
    updateProfileSettings,
    updateCheckoutSettings,
    updateCategoriesSettings,
    updateProductSettings,
    updateMenuSettings,
    resetToDefaults,
    loadFromDesign,
    // Для сохранения в дизайн
    toJSON: () => pageSettings
  }
}