'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useUser } from '@/lib/contexts/UserContext'
import { useBot } from '@/lib/contexts/BotContext'
import { GlobalBackgroundSettings } from '@/types/constructor'

// Импортируем наши новые хуки
import { useDesignManager } from '@/hooks/constructor/useDesignManager'
import { useInlineSettings } from '@/hooks/constructor/useInlineSettings'
import { useBlocksManager } from '@/hooks/constructor/useBlocksManager'
import { usePageSettings } from '@/hooks/constructor/usePageSettings'

// Компоненты
import TopPanel from './constructor/panels/TopPanel'
import BlockSelector from './constructor/panels/BlockSelector'
import PreviewPanel from './constructor/panels/PreviewPanel/index'
import ActionPanel, { SettingsTabType } from './constructor/panels/ActionPanel'
import NewSettingsPanel from './constructor/panels/NewSettingsPanel'
import TemplateModal from './modals/TemplateModal'
import DesignSavedModal from './modals/DesignSavedModal'
import CreateDesignModal from './modals/CreateDesignModal'
import ManageDesignsModal from './modals/ManageDesignsModal'

interface ConstructorAppProps {
  save?: boolean
}

export default function ConstructorApp({ save }: ConstructorAppProps) {
  // Контексты
  const { user: currentUser, loading: userLoading } = useUser()
  const { selectedBot, loading: botLoading, setSelectedBot } = useBot()

  // Основные хуки
  const pageSettings = usePageSettings()
  const designManager = useDesignManager(selectedBot, pageSettings.pageSettings)
  const inlineSettings = useInlineSettings(selectedBot)
  const blocksManager = useBlocksManager()

  // Локальные состояния
  const [shopName, setShopName] = useState('Мой магазин')
  const [activeSettingsTab, setActiveSettingsTab] = useState<SettingsTabType>('structure')
  const [globalBackground, setGlobalBackground] = useState<GlobalBackgroundSettings>({
    enabled: false,
    backgroundType: 'solid',
    backgroundColor: '#ffffff'
  })


  // Модальные окна
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false)
  const [isDesignSavedModalOpen, setIsDesignSavedModalOpen] = useState(false)
  const [isCreateDesignModalOpen, setIsCreateDesignModalOpen] = useState(false)
  const [isManageDesignsModalOpen, setIsManageDesignsModalOpen] = useState(false)

  // Состояния сохранения
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  // Дополнительные состояния для настроек (упрощенные)
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)
  const [showGallery, setShowGallery] = useState(true)
  const [showDescription, setShowDescription] = useState(true)
  const [showCharacteristics, setShowCharacteristics] = useState(true)
  const [showReviews, setShowReviews] = useState(true)
  const [showRelated, setShowRelated] = useState(true)
  const [buttonText, setButtonText] = useState('В корзину')
  const [buttonStyle, setButtonStyle] = useState<'primary' | 'secondary' | 'outline'>('primary')
  const [designStyle, setDesignStyle] = useState<'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern'>('classic')

  // 📱 СОСТОЯНИЯ МЕНЮ - теперь из pageSettings

  // Эффект для загрузки данных при смене бота
  useEffect(() => {
    if (selectedBot && !botLoading) {
      console.log('🤖 Загружаем данные для бота:', selectedBot.shop_name)
      
      // Загружаем дизайны
      designManager.loadShopDesigns(selectedBot.id)
      
      // Загружаем настройки инлайн клавиатуры
      inlineSettings.loadInlineSettings(selectedBot.id)
      
      setShopName(selectedBot.shop_name)
    }
  }, [selectedBot, botLoading])

  // Эффект для загрузки блоков при смене дизайна
  useEffect(() => {
    if (designManager.selectedDesign) {
      const blocks = designManager.selectedDesign.blocks_data || []
      blocksManager.loadBlocks(blocks)
      setShopName(designManager.selectedDesign.name)
      
      // Загружаем настройки страниц из дизайна
      pageSettings.loadFromDesign(designManager.selectedDesign)
      
      console.log('🎨 Загружены блоки из дизайна:', designManager.selectedDesign.name)
      console.log('⚙️ Загружены настройки страниц:', designManager.selectedDesign.page_settings)
    }
  }, [designManager.selectedDesign])

  // Обработчик смены дизайна
  const handleDesignChange = useCallback(async (design: any) => {
    const result = await designManager.handleDesignChange(design)
    if (result) {
      blocksManager.loadBlocks(result.blocks)
      setShopName(result.shopName)
    }
  }, [designManager, blocksManager])

  // Обработчик сохранения дизайна
  const handleDesignSave = useCallback(async () => {
    const result = await designManager.handleDesignSave(blocksManager.blocks, shopName, pageSettings.pageSettings)
    if (result?.needsCreate) {
      setIsCreateDesignModalOpen(true)
    }
  }, [designManager, blocksManager.blocks, shopName, pageSettings.pageSettings])

  // Обработчик создания дизайна
  const handleCreateDesign = useCallback(async (name: string, description?: string) => {
    await designManager.handleCreateDesign(name, description, blocksManager.blocks, pageSettings.pageSettings)
  }, [designManager, blocksManager.blocks, pageSettings.pageSettings])

  // Обработчик редактирования дизайна
  const handleEditDesign = useCallback(async (id: number, name: string, description?: string) => {
    await designManager.handleEditDesign(id, name, description, blocksManager.blocks, pageSettings.pageSettings)
    if (designManager.selectedDesign?.id === id) {
      setShopName(name)
    }
  }, [designManager, blocksManager.blocks, pageSettings.pageSettings])

  // Обработчик удаления дизайна
  const handleDeleteDesign = useCallback(async (designId: number) => {
    const shouldClearBlocks = await designManager.handleDeleteDesign(designId)
    if (shouldClearBlocks) {
      blocksManager.clearBlocks()
    }
  }, [designManager, blocksManager])

  // Обработчик смены бота
  const handleBotChange = useCallback(async (bot: any) => {
    console.log('🔄 Смена бота на:', bot.shop_name)
    setSelectedBot(bot)
  }, [setSelectedBot])

  // Обработчик изменения фона
  const handleBackgroundChange = useCallback((settings: GlobalBackgroundSettings) => {
    setGlobalBackground(settings)
    blocksManager.addToHistory([...blocksManager.blocks])
  }, [blocksManager])

  // Обработчик выбора продукта
  const handleProductSelect = useCallback(async (productId: number | null) => {
    setSelectedProductId(productId)
    console.log('🛍️ Выбран продукт:', productId)
  }, [])

  // Сохранение дизайна (упрощенная версия)
  const saveDesign = useCallback(async () => {
    try {
      setSaveStatus('saving')
      await handleDesignSave()
      setSaveStatus('saved')
      setLastSaved(new Date())
      
      setTimeout(() => setSaveStatus('idle'), 2000)
    } catch (error) {
      console.error('❌ Ошибка сохранения:', error)
      setSaveStatus('error')
      setTimeout(() => setSaveStatus('idle'), 3000)
    }
  }, [handleDesignSave])

  // Условные рендеры для состояний загрузки
  if (userLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Загрузка пользователя...</p>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">Ошибка авторизации</p>
          <a href="/login" className="text-blue-500 hover:underline">
            Перейти к авторизации
          </a>
        </div>
      </div>
    )
  }

  if (!selectedBot) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-4">У вас пока нет ботов</h2>
          <p className="text-gray-600 mb-4">Создайте бота чтобы использовать конструктор</p>
          <a href="/bots" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Создать бота
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      {/* Верхняя панель */}
      <TopPanel
        canUndo={blocksManager.canUndo}
        canRedo={blocksManager.canRedo}
        lastSaved={lastSaved || undefined}
        saveStatus={saveStatus}
        blocksCount={blocksManager.blocks.length}
        blocks={blocksManager.blocks}
        shopName={shopName}
        currentUser={currentUser ? {
          id: parseInt(currentUser.id),
          telegram_id: currentUser.telegram_id,
          username: currentUser.username,
          first_name: currentUser.first_name
        } : undefined}
        onShopNameChange={setShopName}
        onUndo={blocksManager.undo}
        onRedo={blocksManager.redo}
        onOpenTemplates={() => setIsTemplateModalOpen(true)}
        onSave={saveDesign}
        onSaveAsTemplate={() => {}}
        onPublish={() => {}}
        onExport={() => {}}
        onImport={() => {}}
        
        // Пропсы для выбора бота
        selectedBot={selectedBot}
        userBots={[]}
        onBotChange={handleBotChange}

        // Пропсы для дизайнов
        selectedDesign={designManager.selectedDesign}
        userDesigns={designManager.userDesigns}
        onDesignChange={handleDesignChange}
        onDesignSave={handleDesignSave}
        onDesignDelete={handleDeleteDesign}
        onCreateDesignOpen={() => setIsCreateDesignModalOpen(true)}
        onManageDesignsOpen={() => setIsManageDesignsModalOpen(true)}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden -mt-px">
        {/* Левая панель - блоки */}
        <BlockSelector 
          onBlockAdd={blocksManager.handleBlockAdd} 
          globalBackground={{
            enabled: globalBackground.enabled,
            type: globalBackground.backgroundType || 'solid',
            value: globalBackground.backgroundColor || '#ffffff'
          }}
          onBackgroundToggle={() => {
            console.log('Background toggle removed')
          }}
        />

        {/* Центральная панель - превью */}
        <PreviewPanel 
          blocks={blocksManager.blocks}
          onBlocksReorder={blocksManager.handleBlocksReorder}
          onBlockSelect={blocksManager.handleBlockSelect}
          selectedBlockIndex={blocksManager.selectedBlockIndex}
          onBlockDelete={blocksManager.handleBlockDelete}
          onBlockDuplicate={blocksManager.handleBlockDuplicate}
          onBlockDrop={blocksManager.handleBlockDrop}
          globalBackground={globalBackground}
          
          // Пропсы для инлайн превью
          activeTab={activeSettingsTab}
          onTabChange={setActiveSettingsTab}
          inlineMessageText={inlineSettings.inlineMessageText}
          inlineButtons={inlineSettings.inlineButtons}
          selectedInlineItem={inlineSettings.selectedInlineItem}
          onInlineButtonClick={inlineSettings.setSelectedInlineItem}
          onInlineMessageClick={() => inlineSettings.setSelectedInlineItem('message')}
          
          // Пропсы для страницы товара
          selectedProduct={null}
          showGallery={showGallery}
          showDescription={showDescription}
          showCharacteristics={showCharacteristics}
          showReviews={showReviews}
          showRelated={showRelated}
          buttonText={buttonText}
          buttonStyle={buttonStyle}
          designStyle={designStyle}
          
          // Общие пропсы
          shopId={selectedBot?.id}
          selectedBot={selectedBot}
          
          // Настройки страниц из usePageSettings
          cartStyle={pageSettings.pageSettings.cart.style}
          showQuantity={pageSettings.pageSettings.cart.showQuantity}
          showTotalPrice={pageSettings.pageSettings.cart.showTotalPrice}
          showContinueShopping={pageSettings.pageSettings.cart.showContinueShopping}
          showEmptyCartMessage={pageSettings.pageSettings.cart.showEmptyCartMessage}
          cartCurrency={pageSettings.pageSettings.cart.currency}
          profileShowAvatar={pageSettings.pageSettings.profile.showAvatar}
          profileShowName={pageSettings.pageSettings.profile.showName}
          profileShowEmail={pageSettings.pageSettings.profile.showEmail}
          profileShowPhone={pageSettings.pageSettings.profile.showPhone}
          profileShowOrderHistory={pageSettings.pageSettings.profile.showOrderHistory}
          profileAllowEdit={pageSettings.pageSettings.profile.allowEdit}
          checkoutRequirePhone={pageSettings.pageSettings.checkout.requirePhone}
          checkoutRequireEmail={pageSettings.pageSettings.checkout.requireEmail}
          checkoutRequireAddress={pageSettings.pageSettings.checkout.requireAddress}
          checkoutEnableDelivery={pageSettings.pageSettings.checkout.enableDelivery}
          checkoutEnablePickup={pageSettings.pageSettings.checkout.enablePickup}
          checkoutPaymentMethod={pageSettings.pageSettings.checkout.paymentMethod}
          checkoutAutoConfirm={pageSettings.pageSettings.checkout.autoConfirm}
          categoriesShowImages={pageSettings.pageSettings.categories.showImages}
          categoriesShowDescription={pageSettings.pageSettings.categories.showDescription}
          categoriesShowProductCount={pageSettings.pageSettings.categories.showProductCount}
          categoriesShowSubcategories={pageSettings.pageSettings.categories.showSubcategories}
          categoriesLayoutStyle={pageSettings.pageSettings.categories.layoutStyle}
          categoriesColumnsCount={pageSettings.pageSettings.categories.columnsCount}
          categoriesEnableSearch={pageSettings.pageSettings.categories.enableSearch}
          categoriesEnableFilters={pageSettings.pageSettings.categories.enableFilters}
          categoriesSortBy={pageSettings.pageSettings.categories.sortBy}
          
          // 📱 НАСТРОЙКИ МЕНЮ
          pageSettings={{
            menu: {
              enabled: pageSettings.pageSettings.menu.enabled,
              type: pageSettings.pageSettings.menu.type,
              items: pageSettings.pageSettings.menu.items,
              design: {
                primaryColor: pageSettings.pageSettings.menu.primaryColor,
                backgroundColor: pageSettings.pageSettings.menu.backgroundColor,
                waveColor: pageSettings.pageSettings.menu.waveColor,
                glowColor: pageSettings.pageSettings.menu.glowColor,
                shadowColor: pageSettings.pageSettings.menu.shadowColor,
                animation: pageSettings.pageSettings.menu.animation
              }
            }
          }}
        />

        {/* Правая панель - настройки */}
        <ActionPanel
          activeTab={activeSettingsTab}
          onTabChange={setActiveSettingsTab}
        />

        <NewSettingsPanel
          activeTab={activeSettingsTab}
          blocks={blocksManager.blocks}
          selectedBlockIndex={blocksManager.selectedBlockIndex}
          onBlockSelect={(blockId) => {
            if (blockId) {
              const index = blocksManager.blocks.findIndex(b => b.id === blockId)
              if (index !== -1) blocksManager.setSelectedBlockIndex(index)
            } else {
              blocksManager.setSelectedBlockIndex(null)
            }
          }}
          onBlockMove={(fromIndex: number, toIndex: number) => {
            const newBlocks = [...blocksManager.blocks]
            const [removed] = newBlocks.splice(fromIndex, 1)
            newBlocks.splice(toIndex, 0, removed)
            blocksManager.handleBlocksReorder(newBlocks)
          }}
          onBlockDelete={(blockId: string) => {
            const index = blocksManager.blocks.findIndex(b => b.id === blockId)
            if (index !== -1) blocksManager.handleBlockDelete(index)
          }}
          onBlockDuplicate={(blockId: string) => {
            const index = blocksManager.blocks.findIndex(b => b.id === blockId)
            if (index !== -1) blocksManager.handleBlockDuplicate(index)
          }}
          onEditBlock={(id, newData) => {
            const blockToUpdate = blocksManager.blocks.find(b => b.id === id)
            if (blockToUpdate) {
              const updatedBlock = { 
                ...blockToUpdate, 
                data: { ...blockToUpdate.data, ...newData }
              }
              blocksManager.handleBlockUpdate(updatedBlock)
            }
          }}
          
          // Пропсы для инлайн настроек
          inlineMessageText={inlineSettings.inlineMessageText}
          inlineButtons={inlineSettings.inlineButtons}
          selectedInlineItem={inlineSettings.selectedInlineItem}
          buttonsPerRow={inlineSettings.buttonsPerRow}
          onInlineMessageTextChange={inlineSettings.handleInlineMessageTextChange}
          onInlineButtonAdd={inlineSettings.handleInlineButtonAdd}
          onInlineButtonUpdate={inlineSettings.handleInlineButtonUpdate}
          onInlineButtonDelete={inlineSettings.handleInlineButtonDelete}
          onInlineButtonReorder={inlineSettings.handleInlineButtonReorder}
          onButtonsPerRowChange={inlineSettings.handleButtonsPerRowChange}
          onInlineSave={inlineSettings.saveInlineSettings}
          
          // Пропсы для страницы товара
          selectedProductId={selectedProductId}
          showGallery={showGallery}
          showDescription={showDescription}
          showCharacteristics={showCharacteristics}
          showReviews={showReviews}
          showRelated={showRelated}
          buttonText={buttonText}
          buttonStyle={buttonStyle}
          designStyle={designStyle}
          onProductSelect={handleProductSelect}
          onShowGalleryChange={setShowGallery}
          onShowDescriptionChange={setShowDescription}
          onShowCharacteristicsChange={setShowCharacteristics}
          onShowReviewsChange={setShowReviews}
          onShowRelatedChange={setShowRelated}
          onButtonTextChange={setButtonText}
          onButtonStyleChange={setButtonStyle}
          onDesignStyleChange={setDesignStyle}
          
          // Настройки страниц и их обработчики
          cartStyle={pageSettings.pageSettings.cart.style}
          cartShowQuantity={pageSettings.pageSettings.cart.showQuantity}
          cartShowTotalPrice={pageSettings.pageSettings.cart.showTotalPrice}
          cartShowContinueShopping={pageSettings.pageSettings.cart.showContinueShopping}
          cartShowEmptyCartMessage={pageSettings.pageSettings.cart.showEmptyCartMessage}
          cartAutoSave={pageSettings.pageSettings.cart.autoSave}
          cartCurrency={pageSettings.pageSettings.cart.currency}
          onCartStyleChange={(style) => pageSettings.updateCartSettings({ style })}
          onCartShowQuantityChange={(show) => pageSettings.updateCartSettings({ showQuantity: show })}
          onCartShowTotalPriceChange={(show) => pageSettings.updateCartSettings({ showTotalPrice: show })}
          onCartShowContinueShoppingChange={(show) => pageSettings.updateCartSettings({ showContinueShopping: show })}
          onCartShowEmptyCartMessageChange={(show) => pageSettings.updateCartSettings({ showEmptyCartMessage: show })}
          onCartAutoSaveChange={(auto) => pageSettings.updateCartSettings({ autoSave: auto })}
          onCartCurrencyChange={(currency) => pageSettings.updateCartSettings({ currency })}
          profileShowAvatar={pageSettings.pageSettings.profile.showAvatar}
          profileShowName={pageSettings.pageSettings.profile.showName}
          profileShowEmail={pageSettings.pageSettings.profile.showEmail}
          profileShowPhone={pageSettings.pageSettings.profile.showPhone}
          profileShowOrderHistory={pageSettings.pageSettings.profile.showOrderHistory}
          profileAllowEdit={pageSettings.pageSettings.profile.allowEdit}
          onProfileShowAvatarChange={(show) => pageSettings.updateProfileSettings({ showAvatar: show })}
          onProfileShowNameChange={(show) => pageSettings.updateProfileSettings({ showName: show })}
          onProfileShowEmailChange={(show) => pageSettings.updateProfileSettings({ showEmail: show })}
          onProfileShowPhoneChange={(show) => pageSettings.updateProfileSettings({ showPhone: show })}
          onProfileShowOrderHistoryChange={(show) => pageSettings.updateProfileSettings({ showOrderHistory: show })}
          onProfileAllowEditChange={(allow) => pageSettings.updateProfileSettings({ allowEdit: allow })}
          checkoutRequirePhone={pageSettings.pageSettings.checkout.requirePhone}
          checkoutRequireEmail={pageSettings.pageSettings.checkout.requireEmail}
          checkoutRequireAddress={pageSettings.pageSettings.checkout.requireAddress}
          checkoutEnableDelivery={pageSettings.pageSettings.checkout.enableDelivery}
          checkoutEnablePickup={pageSettings.pageSettings.checkout.enablePickup}
          checkoutPaymentMethod={pageSettings.pageSettings.checkout.paymentMethod}
          checkoutAutoConfirm={pageSettings.pageSettings.checkout.autoConfirm}
          onCheckoutRequirePhoneChange={(require) => pageSettings.updateCheckoutSettings({ requirePhone: require })}
          onCheckoutRequireEmailChange={(require) => pageSettings.updateCheckoutSettings({ requireEmail: require })}
          onCheckoutRequireAddressChange={(require) => pageSettings.updateCheckoutSettings({ requireAddress: require })}
          onCheckoutEnableDeliveryChange={(enable) => pageSettings.updateCheckoutSettings({ enableDelivery: enable })}
          onCheckoutEnablePickupChange={(enable) => pageSettings.updateCheckoutSettings({ enablePickup: enable })}
          onCheckoutPaymentMethodChange={(method) => pageSettings.updateCheckoutSettings({ paymentMethod: method })}
          onCheckoutAutoConfirmChange={(auto) => pageSettings.updateCheckoutSettings({ autoConfirm: auto })}
          categoriesShowImages={pageSettings.pageSettings.categories.showImages}
          categoriesShowDescription={pageSettings.pageSettings.categories.showDescription}
          categoriesShowProductCount={pageSettings.pageSettings.categories.showProductCount}
          categoriesShowSubcategories={pageSettings.pageSettings.categories.showSubcategories}
          categoriesLayoutStyle={pageSettings.pageSettings.categories.layoutStyle}
          categoriesColumnsCount={pageSettings.pageSettings.categories.columnsCount}
          categoriesEnableSearch={pageSettings.pageSettings.categories.enableSearch}
          categoriesEnableFilters={pageSettings.pageSettings.categories.enableFilters}
          categoriesSortBy={pageSettings.pageSettings.categories.sortBy}
          onCategoriesShowImagesChange={(show) => pageSettings.updateCategoriesSettings({ showImages: show })}
          onCategoriesShowDescriptionChange={(show) => pageSettings.updateCategoriesSettings({ showDescription: show })}
          onCategoriesShowProductCountChange={(show) => pageSettings.updateCategoriesSettings({ showProductCount: show })}
          onCategoriesShowSubcategoriesChange={(show) => pageSettings.updateCategoriesSettings({ showSubcategories: show })}
          onCategoriesLayoutStyleChange={(style) => pageSettings.updateCategoriesSettings({ layoutStyle: style })}
          onCategoriesColumnsCountChange={(count) => pageSettings.updateCategoriesSettings({ columnsCount: count })}
          onCategoriesEnableSearchChange={(enable) => pageSettings.updateCategoriesSettings({ enableSearch: enable })}
          onCategoriesEnableFiltersChange={(enable) => pageSettings.updateCategoriesSettings({ enableFilters: enable })}
          onCategoriesSortByChange={(sort) => pageSettings.updateCategoriesSettings({ sortBy: sort })}

          // 📱 ПРОПСЫ МЕНЮ - из pageSettings
          menuEnabled={pageSettings.pageSettings.menu.enabled}
          menuType={pageSettings.pageSettings.menu.type}
          menuItems={pageSettings.pageSettings.menu.items}
          menuPrimaryColor={pageSettings.pageSettings.menu.primaryColor}
          menuBackgroundColor={pageSettings.pageSettings.menu.backgroundColor}
          menuWaveColor={pageSettings.pageSettings.menu.waveColor}
          menuGlowColor={pageSettings.pageSettings.menu.glowColor}
          menuShadowColor={pageSettings.pageSettings.menu.shadowColor}
          menuAnimation={pageSettings.pageSettings.menu.animation}
          onMenuEnabledChange={(enabled) => pageSettings.updateMenuSettings({ enabled })}
          onMenuTypeChange={(type) => pageSettings.updateMenuSettings({ type: type as 'floating-modern' | 'fullwidth-wave' })}
          onMenuItemsChange={(items) => pageSettings.updateMenuSettings({ items })}
          onMenuPrimaryColorChange={(color) => pageSettings.updateMenuSettings({ primaryColor: color })}
          onMenuBackgroundColorChange={(color) => pageSettings.updateMenuSettings({ backgroundColor: color })}
          onMenuWaveColorChange={(color) => pageSettings.updateMenuSettings({ waveColor: color })}
          onMenuGlowColorChange={(color) => pageSettings.updateMenuSettings({ glowColor: color })}
          onMenuShadowColorChange={(color) => pageSettings.updateMenuSettings({ shadowColor: color })}
          onMenuAnimationChange={(animation) => pageSettings.updateMenuSettings({ animation })}

        />
      </div>

      {/* Модальные окна */}
      {isTemplateModalOpen && (
        <TemplateModal
          isOpen={isTemplateModalOpen}
          onClose={() => setIsTemplateModalOpen(false)}
          onSelect={() => {}}
        />
      )}

      {isDesignSavedModalOpen && selectedBot && (
        <DesignSavedModal
          isOpen={isDesignSavedModalOpen}
          onClose={() => setIsDesignSavedModalOpen(false)}
          shopId={selectedBot.id}
          shopName={selectedBot.shop_name}
          blocksCount={blocksManager.blocks.length}
        />
      )}

      <CreateDesignModal
        isOpen={isCreateDesignModalOpen}
        onClose={() => setIsCreateDesignModalOpen(false)}
        onCreateDesign={handleCreateDesign}
        shopName={selectedBot?.shop_name}
      />

      <ManageDesignsModal
        isOpen={isManageDesignsModalOpen}
        onClose={() => setIsManageDesignsModalOpen(false)}
        designs={designManager.userDesigns}
        selectedDesign={designManager.selectedDesign}
        onSelectDesign={handleDesignChange}
        onEditDesign={handleEditDesign}
        onDeleteDesign={handleDeleteDesign}
        onDuplicateDesign={designManager.handleDuplicateDesign}
        shopName={selectedBot?.shop_name}
      />
    </div>
  )
}
