'use client'

import React from 'react'
import { ConstructorIcon } from '../icons'
import { SettingsTabType } from './ActionPanel'
import { InlineButton } from '../TelegramInlinePreview'

// Импорты всех компонентов настроек
import StructureSettings from '../settings/StructureSettings'
import BlockSettings from '../settings/BlockSettings'
import InlineSettings from '../settings/InlineSettings'
import ProductCardSettings from '../settings/ProductCardSettings'
import CartSettings from '../settings/CartSettings'
import ProfileSettings from '../settings/ProfileSettings'
import CheckoutSettings from '../settings/CheckoutSettings'
import CategoriesSettings from '../settings/CategoriesSettings'
import MenuSettingsComponent from '../settings/MenuSettingsComponent'
import PageSettings from '../settings/PageSettings'


interface Block {
  id: string
  type: string
  order: number
  data?: any
}

interface NewSettingsPanelProps {
  // Общие настройки
  activeTab: SettingsTabType
  
  // Для структуры и блоков
  blocks: Block[]
  selectedBlockIndex: number | null
  onBlockSelect: (blockId: string | null) => void
  onBlockMove?: (fromIndex: number, toIndex: number) => void
  onBlockDelete: (blockId: string) => void
  onBlockDuplicate: (blockId: string) => void
  onEditBlock: (id: string, newData: any) => void

  // 📱 НОВЫЕ ПРОПСЫ ДЛЯ ИНЛАЙН НАСТРОЕК
  inlineMessageText?: string
  inlineButtons?: InlineButton[]
  selectedInlineItem?: string | null
  buttonsPerRow?: number
  onInlineMessageTextChange?: (text: string) => void
  onInlineButtonAdd?: () => void
  onInlineButtonUpdate?: (buttonId: string, updates: Partial<InlineButton>) => void
  onInlineButtonDelete?: (buttonId: string) => void
  onInlineButtonReorder?: (fromIndex: number, toIndex: number) => void
  onButtonsPerRowChange?: (buttonsPerRow: number) => void
  onInlineSave?: () => void

  // 📱 НОВЫЕ ПРОПСЫ ДЛЯ СТРАНИЦЫ ТОВАРА
  selectedProductId?: number | null
  showGallery?: boolean
  showDescription?: boolean
  showCharacteristics?: boolean
  showReviews?: boolean
  showRelated?: boolean
  buttonText?: string
  buttonStyle?: 'primary' | 'secondary' | 'outline'
  designStyle?: 'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern' // Новый проп для дизайна
  onProductSelect?: (productId: number | null) => void
  onShowGalleryChange?: (value: boolean) => void
  onShowDescriptionChange?: (value: boolean) => void
  onShowCharacteristicsChange?: (value: boolean) => void
  onShowReviewsChange?: (value: boolean) => void
  onShowRelatedChange?: (value: boolean) => void
  onButtonTextChange?: (value: string) => void
  onButtonStyleChange?: (value: 'primary' | 'secondary' | 'outline') => void
  onDesignStyleChange?: (value: 'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern') => void // Новый коллбек
  
  // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ КОРЗИНЫ
  cartStyle?: 'sidebar' | 'modal'
  cartShowQuantity?: boolean
  cartShowTotalPrice?: boolean
  cartShowContinueShopping?: boolean
  cartShowEmptyCartMessage?: boolean
  cartAutoSave?: boolean
  cartCurrency?: string
  onCartStyleChange?: (style: 'sidebar' | 'modal') => void
  onCartShowQuantityChange?: (show: boolean) => void
  onCartShowTotalPriceChange?: (show: boolean) => void
  onCartShowContinueShoppingChange?: (show: boolean) => void
  onCartShowEmptyCartMessageChange?: (show: boolean) => void
  onCartAutoSaveChange?: (auto: boolean) => void
  onCartCurrencyChange?: (currency: string) => void
  
  // 👤 НОВЫЕ ПРОПСЫ ДЛЯ ПРОФИЛЯ
  profileShowAvatar?: boolean
  profileShowName?: boolean
  profileShowEmail?: boolean
  profileShowPhone?: boolean
  profileShowOrderHistory?: boolean
  profileAllowEdit?: boolean
  onProfileShowAvatarChange?: (show: boolean) => void
  onProfileShowNameChange?: (show: boolean) => void
  onProfileShowEmailChange?: (show: boolean) => void
  onProfileShowPhoneChange?: (show: boolean) => void
  onProfileShowOrderHistoryChange?: (show: boolean) => void
  onProfileAllowEditChange?: (allow: boolean) => void
  
  // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ ОФОРМЛЕНИЯ ЗАКАЗА
  checkoutRequirePhone?: boolean
  checkoutRequireEmail?: boolean
  checkoutRequireAddress?: boolean
  checkoutEnableDelivery?: boolean
  checkoutEnablePickup?: boolean
  checkoutPaymentMethod?: 'multiple' | 'card' | 'cash'
  checkoutAutoConfirm?: boolean
  onCheckoutRequirePhoneChange?: (require: boolean) => void
  onCheckoutRequireEmailChange?: (require: boolean) => void
  onCheckoutRequireAddressChange?: (require: boolean) => void
  onCheckoutEnableDeliveryChange?: (enable: boolean) => void
  onCheckoutEnablePickupChange?: (enable: boolean) => void
  onCheckoutPaymentMethodChange?: (method: 'multiple' | 'card' | 'cash') => void
  onCheckoutAutoConfirmChange?: (auto: boolean) => void
  
  // 📂 НОВЫЕ ПРОПСЫ ДЛЯ КАТЕГОРИЙ
  categoriesShowImages?: boolean
  categoriesShowDescription?: boolean
  categoriesShowProductCount?: boolean
  categoriesShowSubcategories?: boolean
  categoriesLayoutStyle?: 'grid' | 'list' | 'cards'
  categoriesColumnsCount?: number
  categoriesEnableSearch?: boolean
  categoriesEnableFilters?: boolean
  categoriesSortBy?: 'name' | 'count' | 'custom'
  onCategoriesShowImagesChange?: (show: boolean) => void
  onCategoriesShowDescriptionChange?: (show: boolean) => void
  onCategoriesShowProductCountChange?: (show: boolean) => void
  onCategoriesShowSubcategoriesChange?: (show: boolean) => void
  onCategoriesLayoutStyleChange?: (style: 'grid' | 'list' | 'cards') => void
  onCategoriesColumnsCountChange?: (count: number) => void
  onCategoriesEnableSearchChange?: (enable: boolean) => void
  onCategoriesEnableFiltersChange?: (enable: boolean) => void
  onCategoriesSortByChange?: (sortBy: 'name' | 'count' | 'custom') => void

  // 📱 НОВЫЕ ПРОПСЫ ДЛЯ МЕНЮ
  menuEnabled?: boolean
  menuType?: 'floating-modern' | 'fullwidth-wave'
  menuItems?: any[]
  menuPrimaryColor?: string
  menuBackgroundColor?: string
  menuWaveColor?: string
  menuGlowColor?: string
  menuShadowColor?: string
  menuAnimation?: boolean
  onMenuEnabledChange?: (enabled: boolean) => void
  onMenuTypeChange?: (type: string) => void
  onMenuItemsChange?: (items: any[]) => void
  onMenuPrimaryColorChange?: (color: string) => void
  onMenuBackgroundColorChange?: (color: string) => void
  onMenuWaveColorChange?: (color: string) => void
  onMenuGlowColorChange?: (color: string) => void
  onMenuShadowColorChange?: (color: string) => void
  onMenuAnimationChange?: (animation: boolean) => void
  // Для совместимости (старые пропсы)
  bottomMenu?: any
  onBottomMenuUpdate?: (updates: any) => void
}

export default function NewSettingsPanel({
  activeTab,
  blocks,
  selectedBlockIndex,
  onBlockSelect,
  onBlockMove,
  onBlockDelete,
  onBlockDuplicate,
  onEditBlock,
  // 📱 НОВЫЕ ПРОПСЫ ДЛЯ ИНЛАЙН НАСТРОЕК
  inlineMessageText,
  inlineButtons,
  selectedInlineItem,
  buttonsPerRow,
  onInlineMessageTextChange,
  onInlineButtonAdd,
  onInlineButtonUpdate,
  onInlineButtonDelete,
  onInlineButtonReorder,
  onButtonsPerRowChange,
  onInlineSave,
  // 📱 НОВЫЕ ПРОПСЫ ДЛЯ СТРАНИЦЫ ТОВАРА
  selectedProductId,
  showGallery,
  showDescription,
  showCharacteristics,
  showReviews,
  showRelated,
  buttonText,
  buttonStyle,
  designStyle,
  onProductSelect,
  onShowGalleryChange,
  onShowDescriptionChange,
  onShowCharacteristicsChange,
  onShowReviewsChange,
  onShowRelatedChange,
  onButtonTextChange,
  onButtonStyleChange,
  onDesignStyleChange,
  
  // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ КОРЗИНЫ
  cartStyle,
  cartShowQuantity,
  cartShowTotalPrice,
  cartShowContinueShopping,
  cartShowEmptyCartMessage,
  cartAutoSave,
  cartCurrency,
  onCartStyleChange,
  onCartShowQuantityChange,
  onCartShowTotalPriceChange,
  onCartShowContinueShoppingChange,
  onCartShowEmptyCartMessageChange,
  onCartAutoSaveChange,
  onCartCurrencyChange,
  
  // 👤 НОВЫЕ ПРОПСЫ ДЛЯ ПРОФИЛЯ
  profileShowAvatar,
  profileShowName,
  profileShowEmail,
  profileShowPhone,
  profileShowOrderHistory,
  profileAllowEdit,
  onProfileShowAvatarChange,
  onProfileShowNameChange,
  onProfileShowEmailChange,
  onProfileShowPhoneChange,
  onProfileShowOrderHistoryChange,
  onProfileAllowEditChange,
  
  // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ ОФОРМЛЕНИЯ ЗАКАЗА
  checkoutRequirePhone,
  checkoutRequireEmail,
  checkoutRequireAddress,
  checkoutEnableDelivery,
  checkoutEnablePickup,
  checkoutPaymentMethod,
  checkoutAutoConfirm,
  onCheckoutRequirePhoneChange,
  onCheckoutRequireEmailChange,
  onCheckoutRequireAddressChange,
  onCheckoutEnableDeliveryChange,
  onCheckoutEnablePickupChange,
  onCheckoutPaymentMethodChange,
  onCheckoutAutoConfirmChange,
  
  // 📂 НОВЫЕ ПРОПСЫ ДЛЯ КАТЕГОРИЙ
  categoriesShowImages,
  categoriesShowDescription,
  categoriesShowProductCount,
  categoriesShowSubcategories,
  categoriesLayoutStyle,
  categoriesColumnsCount,
  categoriesEnableSearch,
  categoriesEnableFilters,
  categoriesSortBy,
  onCategoriesShowImagesChange,
  onCategoriesShowDescriptionChange,
  onCategoriesShowProductCountChange,
  onCategoriesShowSubcategoriesChange,
  onCategoriesLayoutStyleChange,
  onCategoriesColumnsCountChange,
  onCategoriesEnableSearchChange,
  onCategoriesEnableFiltersChange,
  onCategoriesSortByChange,

  // 📱 НОВЫЕ ПРОПСЫ ДЛЯ МЕНЮ
  menuEnabled,
  menuType,
  menuItems,
  menuPrimaryColor,
  menuBackgroundColor,
  menuWaveColor,
  menuGlowColor,
  menuShadowColor,
  menuAnimation,
  onMenuEnabledChange,
  onMenuTypeChange,
  onMenuItemsChange,
  onMenuPrimaryColorChange,
  onMenuBackgroundColorChange,
  onMenuWaveColorChange,
  onMenuGlowColorChange,
  onMenuShadowColorChange,
  onMenuAnimationChange,
  // Для совместимости (старые пропсы)
  bottomMenu,
  onBottomMenuUpdate
}: NewSettingsPanelProps) {
  const selectedBlock = selectedBlockIndex !== null ? blocks[selectedBlockIndex] : null

  // Функция для получения заголовка активной вкладки
  const getTabTitle = (tab: SettingsTabType): string => {
    const titles: Record<SettingsTabType, string> = {
      'structure': 'Структура дизайна',
      'settings': 'Настройки блока',
      'inline-settings': 'Инлайн настройки',
      'product-card': 'Карточка товара',
      'cart': 'Корзина',
      'profile': 'Профиль',
      'checkout': 'Оформление заказа',
      'categories': 'Категории',
      'menu': 'Меню навигации'
    }
    return titles[tab]
  }

  // Функция для получения иконки активной вкладки
  const getTabIcon = (tab: SettingsTabType): string => {
    const icons: Record<SettingsTabType, string> = {
      'structure': 'blocks-panel',
      'settings': 'settings',
      'inline-settings': 'settings',
      'product-card': 'product-card',
      'cart': 'cart',
      'profile': 'profile',
      'checkout': 'checkout',
      'categories': 'categories',
      'menu': 'menu'
    }
    return icons[tab]
  }

  // Функция для рендеринга содержимого вкладки
  const renderTabContent = () => {
    switch (activeTab) {
      case 'structure':
        return (
          <StructureSettings
            blocks={blocks}
            selectedBlockIndex={selectedBlockIndex}
            onBlockSelect={onBlockSelect}
            onBlockMove={onBlockMove}
            onBlockDelete={onBlockDelete}
            onBlockDuplicate={onBlockDuplicate}
          />
        )
      
      case 'settings':
        return (
          <BlockSettings
            selectedBlock={selectedBlock}
            onEditBlock={onEditBlock}
            onDeleteBlock={onBlockDelete}
            onDuplicateBlock={onBlockDuplicate}
          />
        )
      
      case 'inline-settings':
        return (
          <InlineSettings
            messageText={inlineMessageText || ''}
            buttons={inlineButtons || []}
            selectedItem={selectedInlineItem || null}
            buttonsPerRow={buttonsPerRow || 2}
            onMessageTextChange={onInlineMessageTextChange || (() => {})}
            onButtonAdd={onInlineButtonAdd || (() => {})}
            onButtonUpdate={onInlineButtonUpdate || (() => {})}
            onButtonDelete={onInlineButtonDelete || (() => {})}
            onButtonReorder={onInlineButtonReorder || (() => {})}
            onButtonsPerRowChange={onButtonsPerRowChange}
            onSave={onInlineSave}
          />
        )
      
      case 'product-card':
        return <ProductCardSettings 
          selectedProductId={selectedProductId}
          showGallery={showGallery}
          showDescription={showDescription}
          showCharacteristics={showCharacteristics}
          showReviews={showReviews}
          showRelated={showRelated}
          buttonText={buttonText}
          buttonStyle={buttonStyle}
          designStyle={designStyle}
          onProductSelect={onProductSelect}
          onShowGalleryChange={onShowGalleryChange}
          onShowDescriptionChange={onShowDescriptionChange}
          onShowCharacteristicsChange={onShowCharacteristicsChange}
          onShowReviewsChange={onShowReviewsChange}
          onShowRelatedChange={onShowRelatedChange}
          onButtonTextChange={onButtonTextChange}
          onButtonStyleChange={onButtonStyleChange}
          onDesignStyleChange={onDesignStyleChange}
        />
      
      case 'cart':
        return <CartSettings 
          cartStyle={cartStyle}
          showQuantity={cartShowQuantity}
          showTotalPrice={cartShowTotalPrice}
          showContinueShopping={cartShowContinueShopping}
          showEmptyCartMessage={cartShowEmptyCartMessage}
          autoSave={cartAutoSave}
          currency={cartCurrency}
          onCartStyleChange={onCartStyleChange}
          onShowQuantityChange={onCartShowQuantityChange}
          onShowTotalPriceChange={onCartShowTotalPriceChange}
          onShowContinueShoppingChange={onCartShowContinueShoppingChange}
          onShowEmptyCartMessageChange={onCartShowEmptyCartMessageChange}
          onAutoSaveChange={onCartAutoSaveChange}
          onCurrencyChange={onCartCurrencyChange}
        />
      
      case 'profile':
        return <ProfileSettings 
          showAvatar={profileShowAvatar}
          showName={profileShowName}
          showEmail={profileShowEmail}
          showPhone={profileShowPhone}
          showOrderHistory={profileShowOrderHistory}
          allowEdit={profileAllowEdit}
          onShowAvatarChange={onProfileShowAvatarChange}
          onShowNameChange={onProfileShowNameChange}
          onShowEmailChange={onProfileShowEmailChange}
          onShowPhoneChange={onProfileShowPhoneChange}
          onShowOrderHistoryChange={onProfileShowOrderHistoryChange}
          onAllowEditChange={onProfileAllowEditChange}
        />
      
      case 'checkout':
        return <CheckoutSettings 
          requirePhone={checkoutRequirePhone}
          requireEmail={checkoutRequireEmail}
          requireAddress={checkoutRequireAddress}
          enableDelivery={checkoutEnableDelivery}
          enablePickup={checkoutEnablePickup}
          paymentMethod={checkoutPaymentMethod}
          autoConfirm={checkoutAutoConfirm}
          onRequirePhoneChange={onCheckoutRequirePhoneChange}
          onRequireEmailChange={onCheckoutRequireEmailChange}
          onRequireAddressChange={onCheckoutRequireAddressChange}
          onEnableDeliveryChange={onCheckoutEnableDeliveryChange}
          onEnablePickupChange={onCheckoutEnablePickupChange}
          onPaymentMethodChange={onCheckoutPaymentMethodChange}
          onAutoConfirmChange={onCheckoutAutoConfirmChange}
        />
      
      case 'categories':
        return <CategoriesSettings 
          showImages={categoriesShowImages}
          showDescription={categoriesShowDescription}
          showProductCount={categoriesShowProductCount}
          showSubcategories={categoriesShowSubcategories}
          layoutStyle={categoriesLayoutStyle}
          columnsCount={categoriesColumnsCount}
          enableSearch={categoriesEnableSearch}
          enableFilters={categoriesEnableFilters}
          sortBy={categoriesSortBy}
          onShowImagesChange={onCategoriesShowImagesChange}
          onShowDescriptionChange={onCategoriesShowDescriptionChange}
          onShowProductCountChange={onCategoriesShowProductCountChange}
          onShowSubcategoriesChange={onCategoriesShowSubcategoriesChange}
          onLayoutStyleChange={onCategoriesLayoutStyleChange}
          onColumnsCountChange={onCategoriesColumnsCountChange}
          onEnableSearchChange={onCategoriesEnableSearchChange}
          onEnableFiltersChange={onCategoriesEnableFiltersChange}
          onSortByChange={onCategoriesSortByChange}
        />

      case 'menu':
        return <MenuSettingsComponent 
          enabled={menuEnabled ?? false}
          type={menuType || 'floating-wave'}
          items={menuItems || []}
          primaryColor={menuPrimaryColor || '#007bff'}
          backgroundColor={menuBackgroundColor || '#ffffff'}
          waveColor={menuWaveColor}
          glowColor={menuGlowColor}
          shadowColor={menuShadowColor}
          animation={menuAnimation ?? false}
          onEnabledChange={onMenuEnabledChange}
          onTypeChange={onMenuTypeChange}
          onItemsChange={onMenuItemsChange}
          onPrimaryColorChange={onMenuPrimaryColorChange}
          onBackgroundColorChange={onMenuBackgroundColorChange}
          onWaveColorChange={onMenuWaveColorChange}
          onGlowColorChange={onMenuGlowColorChange}
          onShadowColorChange={onMenuShadowColorChange}
          onAnimationChange={onMenuAnimationChange}
        />

      case 'page-settings':
        return <PageSettings 
          backgroundEnabled={false} // TODO: подключить к глобальному состоянию
          backgroundType="solid"
          backgroundColor="#ffffff"
          gradientColors={['#6366f1', '#8b5cf6']}
          gradientDirection="diagonal"
          backgroundOpacity={100}
          // TODO: добавить колбэки для изменения настроек
        />

      default:
        return <StructureSettings
          blocks={blocks}
          selectedBlockIndex={selectedBlockIndex}
          onBlockSelect={onBlockSelect}
          onBlockMove={onBlockMove}
          onBlockDelete={onBlockDelete}
          onBlockDuplicate={onBlockDuplicate}
        />
    }
  }

  return (
    <div className="w-96 bg-gradient-to-b from-white to-gray-50/50 border-l border-gray-200/80 flex flex-col h-full shadow-xl">
      {/* ✨ ЗАГОЛОВОК ПАНЕЛИ */}
      <div className="px-6 py-5 bg-white border-b border-gray-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-indigo-500/20">
            <ConstructorIcon name={getTabIcon(activeTab) as any} className="text-white" size="sm" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-0.5">{getTabTitle(activeTab)}</h2>
            <p className="text-xs text-gray-500 font-medium">
              {activeTab === 'structure' && `${blocks.length} блоков`}
              {activeTab === 'settings' && (selectedBlock ? 'Редактирование блока' : 'Блок не выбран')}
              {activeTab === 'inline-settings' && 'Быстрое редактирование'}
              {activeTab === 'product-card' && 'Настройки товаров'}
              {activeTab === 'cart' && 'Настройки покупок'}
              {activeTab === 'profile' && 'Настройки пользователя'}
              {activeTab === 'checkout' && 'Настройки заказов'}
              {activeTab === 'categories' && 'Настройки категорий'}
            </p>
          </div>
        </div>
      </div>

      {/* ✨ СОДЕРЖИМОЕ ВКЛАДКИ */}
      <div className="flex-1 overflow-y-auto bg-gray-50/30">
        {renderTabContent()}
      </div>
    </div>
  )
} 