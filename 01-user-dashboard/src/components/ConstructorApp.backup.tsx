'use client'

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useUndoRedo } from '@/hooks/useUndoRedo'
import { useUser } from '@/lib/contexts/UserContext'
import { useBot } from '@/lib/contexts/BotContext'
import { constructorApi, CreateDesignRequest } from '@/services/constructor'
import { BlockData, BlockType, BlockDataType } from '@/types/blocks'
import { GlobalBackgroundSettings } from '@/types/constructor'
import { getBlockDefaults } from '@/lib/constructor/blockDefaults'
import TopPanel from './constructor/panels/TopPanel'
import BlockSelector from './constructor/panels/BlockSelector'
import PreviewPanel from './constructor/panels/PreviewPanel/index'
import ActionPanel, { SettingsTabType } from './constructor/panels/ActionPanel'
import NewSettingsPanel from './constructor/panels/NewSettingsPanel'
import TemplateModal from './modals/TemplateModal'
import DesignSavedModal from './modals/DesignSavedModal'
import CreateDesignModal from './modals/CreateDesignModal'
import ManageDesignsModal from './modals/ManageDesignsModal'
import { InlineButton } from './constructor/TelegramInlinePreview'
import { API_CONFIG } from '@/lib/config'

interface User {
  id: number
  telegram_id: string
  username?: string
  first_name?: string
  last_name?: string
}

interface Bot {
  id: number
  shop_name: string
  description?: string
  bot_username?: string
  is_active: boolean
  bot_settings?: any
}

interface ConstructorAppProps {
  save: () => Promise<void>;
}

export default function ConstructorApp({ save }: ConstructorAppProps) {
  // 🆕 Используем глобальные контексты
  const { user: currentUser, loading: userLoading } = useUser()
  const { selectedBot, setSelectedBot, loading: botLoading } = useBot()

  // === СОСТОЯНИЯ ===
  const [blocks, setBlocks] = useState<BlockData[]>([])
  const [selectedBlockIndex, setSelectedBlockIndex] = useState<number | null>(null)
  const [shopName, setShopName] = useState(selectedBot?.shop_name || 'Мой магазин')
  const [globalBackground, setGlobalBackground] = useState<GlobalBackgroundSettings>({
    enabled: false,
    backgroundType: 'solid',
    backgroundColor: '#ffffff'
  })
  const [activeSettingsTab, setActiveSettingsTab] = useState<SettingsTabType>('structure')
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false)
  const [bottomMenu, setBottomMenu] = useState<BlockData | null>(null)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [isDesignSavedModalOpen, setIsDesignSavedModalOpen] = useState(false)
  const [isCreateDesignModalOpen, setIsCreateDesignModalOpen] = useState(false)
  const [isManageDesignsModalOpen, setIsManageDesignsModalOpen] = useState(false)
  
  // 🎨 СОСТОЯНИЕ ДИЗАЙНОВ
  const [selectedDesign, setSelectedDesign] = useState<any>(null)
  const [userDesigns, setUserDesigns] = useState<any[]>([])
  const [designLoading, setDesignLoading] = useState(false)

  // 📱 СОСТОЯНИЕ ИНЛАЙН НАСТРОЕК
  const [inlineMessageText, setInlineMessageText] = useState('Добро пожаловать! 👋\n\nВыберите действие:')
  const [inlineButtons, setInlineButtons] = useState<InlineButton[]>([
    {
      id: '1',
      text: '🛍️ Открыть магазин',
      action: 'webapp',
      url: '/shop'
    },
    {
      id: '2',
      text: '📞 Связаться',
      action: 'contact'
    },
    {
      id: '3',
      text: 'ℹ️ О магазине',
      action: 'info'
    },
    {
      id: '4',
      text: '🎁 Акции',
      action: 'promotions'
    }
  ])
  const [selectedInlineItem, setSelectedInlineItem] = useState<string | null>(null)
  const [buttonsPerRow, setButtonsPerRow] = useState(2)

  // 📱 СОСТОЯНИЕ СТРАНИЦЫ ТОВАРА
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [showGallery, setShowGallery] = useState(true)
  const [showDescription, setShowDescription] = useState(true)
  const [showCharacteristics, setShowCharacteristics] = useState(true)
  const [showReviews, setShowReviews] = useState(true)
  const [showRelated, setShowRelated] = useState(true)
  const [buttonText, setButtonText] = useState('Добавить в корзину')
  const [buttonStyle, setButtonStyle] = useState<'primary' | 'secondary' | 'outline'>('primary')
  const [designStyle, setDesignStyle] = useState<'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern'>('classic')
  
  console.log('🎨 ConstructorApp designStyle:', designStyle);
  
  // 🛒 СОСТОЯНИЕ КОРЗИНЫ
  const [cartStyle, setCartStyle] = useState<'sidebar' | 'modal'>('sidebar')
  const [cartShowQuantity, setCartShowQuantity] = useState(true)
  const [cartShowTotalPrice, setCartShowTotalPrice] = useState(true)
  const [cartShowContinueShopping, setCartShowContinueShopping] = useState(true)
  const [cartShowEmptyCartMessage, setCartShowEmptyCartMessage] = useState(true)
  const [cartAutoSave, setCartAutoSave] = useState(true)
  const [cartCurrency, setCartCurrency] = useState('RUB')
  
  // 👤 СОСТОЯНИЕ ПРОФИЛЯ
  const [profileShowAvatar, setProfileShowAvatar] = useState(true)
  const [profileShowName, setProfileShowName] = useState(true)
  const [profileShowEmail, setProfileShowEmail] = useState(false)
  const [profileShowPhone, setProfileShowPhone] = useState(true)
  const [profileShowOrderHistory, setProfileShowOrderHistory] = useState(true)
  const [profileAllowEdit, setProfileAllowEdit] = useState(true)
  
  // 🛒 СОСТОЯНИЕ ОФОРМЛЕНИЯ ЗАКАЗА
  const [checkoutRequirePhone, setCheckoutRequirePhone] = useState(true)
  const [checkoutRequireEmail, setCheckoutRequireEmail] = useState(false)
  const [checkoutRequireAddress, setCheckoutRequireAddress] = useState(true)
  const [checkoutEnableDelivery, setCheckoutEnableDelivery] = useState(true)
  const [checkoutEnablePickup, setCheckoutEnablePickup] = useState(true)
  const [checkoutPaymentMethod, setCheckoutPaymentMethod] = useState<'multiple' | 'card' | 'cash'>('multiple')
  const [checkoutAutoConfirm, setCheckoutAutoConfirm] = useState(false)
  
  // 📂 СОСТОЯНИЕ КАТЕГОРИЙ
  const [categoriesShowImages, setCategoriesShowImages] = useState(true)
  const [categoriesShowDescription, setCategoriesShowDescription] = useState(true)
  const [categoriesShowProductCount, setCategoriesShowProductCount] = useState(true)
  const [categoriesShowSubcategories, setCategoriesShowSubcategories] = useState(true)
  const [categoriesLayoutStyle, setCategoriesLayoutStyle] = useState<'grid' | 'list' | 'cards'>('grid')
  const [categoriesColumnsCount, setCategoriesColumnsCount] = useState(2)
  const [categoriesEnableSearch, setCategoriesEnableSearch] = useState(true)
  const [categoriesEnableFilters, setCategoriesEnableFilters] = useState(true)
  const [categoriesSortBy, setCategoriesSortBy] = useState<'name' | 'count' | 'custom'>('custom')
        
  // История изменений
  const { canUndo, canRedo, undo, redo, addToHistory } = useUndoRedo(blocks, setBlocks)

  // 📱 ОБРАБОТЧИКИ ИНЛАЙН НАСТРОЕК
  const handleInlineMessageTextChange = useCallback((text: string) => {
    setInlineMessageText(text)
  }, [])

  const handleInlineButtonAdd = useCallback(() => {
    const newButton: InlineButton = {
      id: `btn-${Date.now()}`,
      text: 'Новая кнопка',
      action: 'webapp'
    }
    setInlineButtons(prev => [...prev, newButton])
  }, [])

  const handleInlineButtonUpdate = useCallback((buttonId: string, updates: Partial<InlineButton>) => {
    setInlineButtons(prev => prev.map(btn => 
      btn.id === buttonId ? { ...btn, ...updates } : btn
    ))
  }, [])

  const handleInlineButtonDelete = useCallback((buttonId: string) => {
    setInlineButtons(prev => prev.filter(btn => btn.id !== buttonId))
    if (selectedInlineItem === buttonId) {
      setSelectedInlineItem(null)
    }
  }, [selectedInlineItem])

  const handleInlineButtonReorder = useCallback((fromIndex: number, toIndex: number) => {
    setInlineButtons(prev => {
      const newButtons = [...prev]
      const [removed] = newButtons.splice(fromIndex, 1)
      newButtons.splice(toIndex, 0, removed)
      return newButtons
    })
  }, [])

  const handleButtonsPerRowChange = useCallback((newButtonsPerRow: number) => {
    setButtonsPerRow(newButtonsPerRow)
  }, [])

  // 📱 ОБРАБОТЧИКИ СТРАНИЦЫ ТОВАРА
  const handleProductSelect = useCallback(async (productId: number | null) => {
    setSelectedProductId(productId)
    
    if (!productId || !selectedBot) {
      setSelectedProduct(null)
      return
    }

    try {
      const response = await fetch(`${API_CONFIG.SECURE_URL}/products?shop_id=${selectedBot.id}`, {
        credentials: 'include',
      })
      if (!response.ok) {
        throw new Error('Ошибка загрузки товаров')
      }
      const products = await response.json()
      const product = products.find((p: any) => Number(p.id) === Number(productId))
      
      if (product) {
        // Загружаем все изображения товара
        try {
          const imagesResponse = await fetch(`${API_CONFIG.SECURE_URL}/products/${productId}/images`, {
            credentials: 'include',
          })
          
          if (imagesResponse.ok) {
            const imagesData = await imagesResponse.json()
            console.log('🖼️ Загружены все изображения товара:', imagesData)
            
            // Добавляем все изображения к товару
            product.all_images = imagesData.images || []
          } else {
            console.warn('⚠️ Не удалось загрузить изображения товара')
            product.all_images = []
          }
        } catch (error) {
          console.error('❌ Ошибка загрузки изображений:', error)
          product.all_images = []
        }
        
        setSelectedProduct(product)
      } else {
        setSelectedProduct(null)
      }
    } catch (error) {
      console.error('Ошибка загрузки товара:', error)
      setSelectedProduct(null)
    }
  }, [selectedBot])

  // 🚀 Инициализация: загрузка данных при монтировании компонента
  useEffect(() => {
    const initializeData = async () => {
      try {
        console.log('👤 Загружаем данные пользователя...')
        
        // Ждем пока BotContext загрузит ботов
        if (!botLoading && selectedBot) {
          console.log('🎯 Бот выбран из контекста:', selectedBot)
          setShopName(`Дизайн для ${selectedBot.shop_name}`)
          
          // Загружаем активный дизайн для выбранного бота
          await loadShopDesigns(selectedBot.id)
        } else if (!botLoading && !selectedBot) {
          console.warn('⚠️ У пользователя нет ботов!')
        }
        
      } catch (error) {
        console.error('❌ Ошибка инициализации:', error)
      } finally {
        // setIsLoading(false) // This state was removed
      }
    }

    // Запускаем инициализацию только когда BotContext загрузился
    if (!botLoading) {
      initializeData()
    }
  }, [selectedBot, botLoading]) // 🔧 Зависимость от selectedBot из контекста

  // Загрузка дизайнов для конкретного магазина
  const loadShopDesigns = async (shopId: number) => {
    try {
      setDesignLoading(true)
      console.log(`🎨 Загружаем дизайны для shop_id=${shopId}...`)
      
      // Получаем все дизайны для магазина
      const designs = await constructorApi.getShopDesigns(shopId);
      
      console.log(`🎨 Найдено дизайнов: ${designs.length}`)
      setUserDesigns(designs)
      
      // Если есть дизайны, выбираем последний обновленный
      if (designs.length > 0) {
        const latestDesign = designs[0] // уже отсортированы по updated_at DESC
        setSelectedDesign(latestDesign)
        
        if (latestDesign.blocks_data && Array.isArray(latestDesign.blocks_data)) {
          setBlocks(latestDesign.blocks_data)
          console.log(`📦 Загружено блоков: ${latestDesign.blocks_data.length}`)
        }
        
        setShopName(latestDesign.name || `Дизайн для ${selectedBot?.shop_name}`)
        console.log('✅ Выбран дизайн:', latestDesign.name)
      } else {
        console.log(`📝 Дизайны не найдены для shop_id=${shopId}`)
        setSelectedDesign(null)
        setBlocks([])
      }
    } catch (error: any) {
      console.error('❌ Ошибка загрузки дизайнов:', error)
      console.error('❌ Статус ошибки:', error.response?.status)
      console.error('❌ Данные ошибки:', error.response?.data)
    } finally {
      setDesignLoading(false)
    }
    }
  }

  // 💬 НОВАЯ: Функция сохранения инлайн настроек в bot_settings
  const saveInlineSettings = useCallback(async () => {
    if (!selectedBot) {
      console.error('❌ Не выбран бот для сохранения инлайн настроек!')
      return null
    }

    console.log('💬 Сохраняем инлайн настройки для бота:', selectedBot.id)
    
    try {
              // Подготавливаем данные инлайн настроек
        const inlineSettingsData = {
          message_text: inlineMessageText,
          buttons_per_row: buttonsPerRow,
          buttons: inlineButtons.map(button => ({
            id: button.id,
            text: button.text,
            action: button.action,
            url: button.url || null
          }))
        }

      // Получаем текущие bot_settings
      const currentBotSettings = selectedBot.bot_settings || {}
      
      // Обновляем только inline_settings
      const updatedBotSettings = {
        ...currentBotSettings,
        inline_settings: inlineSettingsData
      }

      console.log('💾 Сохраняем bot_settings:', updatedBotSettings)

      // Обновляем магазин с новыми bot_settings
      const response = await fetch(`/api/secure/bots/${selectedBot.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bot_settings: updatedBotSettings
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      console.log('✅ Инлайн настройки сохранены:', result)
      
      // Обновляем selectedBot в контексте
      if (setSelectedBot) {
        setSelectedBot({
          ...selectedBot,
          bot_settings: updatedBotSettings
        })
      }

      return result
      
    } catch (error: any) {
      console.error('❌ Ошибка сохранения инлайн настроек:', error)
      alert('❌ Произошла ошибка при сохранении инлайн настроек!')
      return null
    }
  }, [selectedBot, inlineMessageText, inlineButtons, setSelectedBot])

  // 🔧 ИСПРАВЛЕННАЯ: Функция реального сохранения в БД
  const saveDesign = useCallback(async () => {
    console.log('🎯 НАЧИНАЕМ СОХРАНЕНИЕ ДИЗАЙНА...')
    console.log('🤖 DEBUG selectedBot:', selectedBot)
    console.log('🔄 DEBUG botLoading:', botLoading)
    
    // Если боты еще загружаются, просто пропускаем сохранение
    if (botLoading) {
      console.log('⏳ Боты еще загружаются, пропускаем сохранение...')
      return null
    }
    
    if (!selectedBot) {
      console.error('❌ Не выбран бот для сохранения!')
      alert('Выберите бота для сохранения дизайна!')
      return null
    }
    
    // Не сохраняем пустые дизайны при автосохранении
    if (blocks.length === 0) {
      console.log('⏭️ Пропускаем сохранение пустого дизайна')
      return null
    }
    
    console.log('📊 Сохраняем данные:', {
      selectedBot: selectedBot.id,
      blocksCount: blocks.length,
      blocks: blocks.map(b => ({ type: b.type, id: b.id }))
    })
    
    try {
      // Правильная структура данных для backend API
      const designData: CreateDesignRequest = {
        shop_id: selectedBot.id,
        theme_name: "custom",
        primary_color: "#ff6b35",
        secondary_color: "#2d2d2d",
        font_family: "system-ui",
        blocks_data: blocks.map(block => ({
          id: block.id,
          type: block.type,
          order: block.order,
          data: block.data
        })),
        is_active: true,
        name: shopName || `Дизайн для ${selectedBot.shop_name}`,
        description: `Создан для бота ${selectedBot.shop_name}`,
        is_template: false
      }

      console.log('💾 Сохраняем дизайн:', designData)
      console.log('🤖 Для бота:', selectedBot.shop_name, `(ID: ${selectedBot.id})`)
      // console.log('🆔 Текущий currentDesignId:', currentDesignId) // This state was removed

      let savedDesign
      
      // if (currentDesignId) { // This state was removed
      //   // Обновляем существующий дизайн
      //   console.log(`🔄 Обновляем существующий дизайн с ID: ${currentDesignId}`)
      //   savedDesign = await constructorApi.updateDesign(currentDesignId, designData)
      //   console.log('✅ Дизайн обновлен:', savedDesign)
      // } else {
        // Создаем новый дизайн
        console.log('📝 Создаем новый дизайн...')
        savedDesign = await constructorApi.createDesign(designData)
        console.log('✅ Новый дизайн создан:', savedDesign)
        
        // Устанавливаем currentDesignId для последующих сохранений // This state was removed
        // if (savedDesign && savedDesign.id) {
        //   setCurrentDesignId(savedDesign.id)
        //   console.log('🆔 Установлен currentDesignId:', savedDesign.id)
        // }
      // }
      
      console.log('🎉 ДИЗАЙН УСПЕШНО СОХРАНЕН!')
      
      // 🎯 ПОКАЗЫВАЕМ МОДАЛЬНОЕ ОКНО С ССЫЛКОЙ НА ПРЕВЬЮ!
      setIsDesignSavedModalOpen(true)
      
      return savedDesign
      
    } catch (error: any) {
      console.error('❌ Ошибка сохранения:', error)
      
      if (error.response?.data?.detail) {
        alert(`❌ Ошибка сохранения: ${error.response.data.detail}`)
      } else {
        alert('❌ Произошла ошибка при сохранении дизайна!')
      }
      
      return null
    }
  }, [selectedBot, botLoading, blocks, shopName]) // Removed currentDesignId from dependencies

  // 🎨 ОБРАБОТЧИКИ ДИЗАЙНОВ
  const handleDesignChange = useCallback(async (design: any) => {
    setSelectedDesign(design)
    console.log('🎨 Выбран дизайн:', design)
    
    // Загружаем блоки выбранного дизайна
    if (design && design.blocks_data && Array.isArray(design.blocks_data)) {
      setBlocks(design.blocks_data)
      setShopName(design.name || `Дизайн для ${selectedBot?.shop_name}`)
      console.log(`📦 Загружено блоков: ${design.blocks_data.length}`)
    }
  }, [selectedBot])

  const handleDesignSave = useCallback(async () => {
    if (!selectedBot) return
    
    try {
      console.log('💾 Сохранение дизайна...')
      
      if (selectedDesign) {
        // Обновляем существующий дизайн
        const updatedDesign = await constructorApi.updateDesign(selectedDesign.id, {
          shop_id: selectedBot.id,
          theme_name: "custom",
          primary_color: "#ff6b35",
          secondary_color: "#2d2d2d", 
          font_family: "system-ui",
          blocks_data: blocks,
          is_active: true,
          name: shopName || selectedDesign.name,
          description: `Обновлен ${new Date().toLocaleString()}`,
          is_template: false
        })
        
        setSelectedDesign(updatedDesign)
        console.log('✅ Дизайн обновлен:', updatedDesign.name)
        
        // Обновляем список дизайнов
        await loadShopDesigns(selectedBot.id)
      } else {
        // Открываем модал создания нового дизайна
        setIsCreateDesignModalOpen(true)
      }
    } catch (error) {
      console.error('❌ Ошибка сохранения дизайна:', error)
    }
  }, [selectedBot, selectedDesign, blocks, shopName])

  const handleDesignDelete = useCallback(async (designId: number) => {
    if (!selectedBot) return
    
    try {
      console.log('🗑️ Удаление дизайна:', designId)
      await constructorApi.deleteDesign(designId)
      
      // Обновляем список дизайнов
      await loadShopDesigns(selectedBot.id)
      
      // Если удаленный дизайн был выбран, сбрасываем выбор
      if (selectedDesign?.id === designId) {
        setSelectedDesign(null)
        setBlocks([])
      }
      
      console.log('✅ Дизайн удален')
    } catch (error) {
      console.error('❌ Ошибка удаления дизайна:', error)
    }
  }, [selectedBot, selectedDesign])

  // 🎨 НОВЫЕ ОБРАБОТЧИКИ ДЛЯ МОДАЛОВ
  const handleCreateDesign = useCallback(async (name: string, description?: string) => {
    if (!selectedBot) return
    
    try {
      const newDesign = await constructorApi.createDesign({
        shop_id: selectedBot.id,
        theme_name: "custom",
        primary_color: "#ff6b35",
        secondary_color: "#2d2d2d",
        font_family: "system-ui", 
        blocks_data: blocks,
        is_active: true,
        name: name,
        description: description || `Создан ${new Date().toLocaleString()}`,
        is_template: false
      })
      
      setSelectedDesign(newDesign)
      console.log('✅ Дизайн создан:', newDesign.name)
      
      // Обновляем список дизайнов
      await loadShopDesigns(selectedBot.id)
    } catch (error) {
      console.error('❌ Ошибка создания дизайна:', error)
      throw error
    }
  }, [selectedBot, blocks])

  const handleEditDesign = useCallback(async (id: number, name: string, description?: string) => {
    if (!selectedBot) return
    
    try {
      await constructorApi.updateDesign(id, {
        shop_id: selectedBot.id,
        theme_name: "custom",
        primary_color: "#ff6b35",
        secondary_color: "#2d2d2d",
        font_family: "system-ui",
        blocks_data: blocks,
        is_active: true,
        name: name,
        description: description,
        is_template: false
      })
      
      // Обновляем список дизайнов
      await loadShopDesigns(selectedBot.id)
      
      // Если редактируем выбранный дизайн, обновляем его
      if (selectedDesign?.id === id) {
        setShopName(name)
      }
    } catch (error) {
      console.error('❌ Ошибка редактирования дизайна:', error)
      throw error
    }
  }, [selectedBot, blocks, selectedDesign])

  const handleDuplicateDesign = useCallback(async (id: number) => {
    if (!selectedBot) return
    
    try {
      const duplicatedDesign = await constructorApi.duplicateDesign(id)
      console.log('✅ Дизайн дублирован:', duplicatedDesign.name)
      
      // Обновляем список дизайнов
      await loadShopDesigns(selectedBot.id)
    } catch (error) {
      console.error('❌ Ошибка дублирования дизайна:', error)
      throw error
    }
  }, [selectedBot])

  // 🔧 Смена бота (теперь через BotContext)
  const handleBotChange = useCallback(async (bot: any) => {
    console.log('🔄 Смена бота на:', bot.shop_name)
    setSelectedBot(bot) // Остальная логика выполнится в useEffect автоматически
  }, [setSelectedBot])

  // Обработчики блоков - остаются без изменений
  const handleBlockAdd = useCallback((blockType: string) => {
    const blockTypeTyped = blockType as BlockType;
    
    const menuTypes = ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'shadow-menu', 'glow-menu'];
    
    if (menuTypes.includes(blockType)) {
      const newMenuBlock: BlockData = {
        id: `menu-${Date.now()}`,
        type: blockTypeTyped,
        data: {
          ...getBlockDefaults(blockTypeTyped),
        },
        order: 0
      };
      setBottomMenu(newMenuBlock);
      addToHistory([...blocks]);
      console.log('🍔 Меню добавлено через клик:', blockType);
    } else {
      const newBlock: BlockData = {
        id: `${blockType}-${Date.now()}`,
        type: blockTypeTyped,
        order: blocks.length,
        data: getBlockDefaults(blockTypeTyped) as BlockDataType
      };
      
      const newBlocks = [...blocks, newBlock];
      setBlocks(newBlocks);
      addToHistory(newBlocks);
      setSelectedBlockIndex(newBlocks.length - 1);
      
      console.log(`✅ Обычный блок добавлен через клик: ${blockType}`, newBlock);
    }
  }, [blocks, addToHistory])

  const handleBlockDrop = useCallback((blockType: string) => {
    console.log('🎯 Block dropped:', blockType)
    handleBlockAdd(blockType)
  }, [handleBlockAdd])

  const handleBlocksReorder = useCallback((newBlocks: BlockData[]) => {
    const reorderedBlocks = newBlocks.map((block, index) => ({
      ...block,
      order: index
    }))
    setBlocks(reorderedBlocks)
    addToHistory(reorderedBlocks)
  }, [addToHistory])

  const handleBlockSelect = useCallback((index: number) => {
    setSelectedBlockIndex(index)
  }, [])

  const handleBlockUpdate = useCallback((blockData: BlockData) => {
    setBlocks(prev => {
      if (selectedBlockIndex === null) return prev
      
      const newBlocks = [...prev]
      newBlocks[selectedBlockIndex] = blockData
      addToHistory(newBlocks)
      return newBlocks
    })
  }, [selectedBlockIndex, addToHistory])

  const handleBlockDelete = useCallback((index: number) => {
    setBlocks(prev => {
      const newBlocks = prev.filter((_, i) => i !== index).map((block, i) => ({
        ...block,
        order: i
      }))
      addToHistory(newBlocks)
      return newBlocks
    })
    setSelectedBlockIndex(null)
  }, [addToHistory])

  const handleBlockDuplicate = useCallback((index: number) => {
    setBlocks(prev => {
      const blockToDuplicate = prev[index]
      const newBlock: BlockData = {
        ...blockToDuplicate,
        id: `block_${Date.now()}`,
        order: index + 1
      }
      
      const newBlocks = [...prev]
      newBlocks.splice(index + 1, 0, newBlock)
      const reorderedBlocks = newBlocks.map((block, i) => ({
        ...block,
        order: i
      }))
      addToHistory(reorderedBlocks)
      return reorderedBlocks
    })
  }, [addToHistory])

  const handleBottomMenuSet = useCallback((menuBlock: BlockData) => {
    const processedBlock = {
      ...menuBlock,
      data: {
        ...getBlockDefaults(menuBlock.type as BlockType),
        ...menuBlock.data
      }
    }
    setBottomMenu(processedBlock)
    addToHistory([...blocks])
    console.log('🍔 Bottom menu установлено:', processedBlock.type)
  }, [blocks, addToHistory])

  const handleBottomMenuDelete = useCallback(() => {
    setBottomMenu(null)
    addToHistory([...blocks])
    console.log('🗑️ Bottom menu удалено')
  }, [blocks, addToHistory])

  const handleBottomMenuUpdate = useCallback((newData: any) => {
    if (!bottomMenu) return
    
    const updatedMenu: BlockData = {
      ...bottomMenu,
      data: {
        ...bottomMenu.data,
        ...newData
      }
    }
    
    setBottomMenu(updatedMenu)
    addToHistory([...blocks])
    console.log('🔄 Bottom menu обновлено:', newData)
  }, [bottomMenu, blocks, addToHistory])

  const handleBackgroundChange = useCallback((settings: GlobalBackgroundSettings) => {
    setGlobalBackground(settings)
    addToHistory([...blocks])
  }, [blocks, addToHistory])

  // Показываем загрузку пока данные пользователя загружаются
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

  // Показываем ошибку если нет пользователя (только после загрузки)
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

  // Показываем сообщение если нет ботов
  if (!selectedBot) { // Упрощенная проверка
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
        canUndo={canUndo}
        canRedo={canRedo}
        lastSaved={lastSaved || undefined}
        saveStatus={saveStatus}
        blocksCount={blocks.length}
        blocks={blocks}
        shopName={shopName}
        currentUser={currentUser ? {
          id: parseInt(currentUser.id),
          telegram_id: currentUser.telegram_id,
          username: currentUser.username,
          first_name: currentUser.first_name
        } : undefined}
        onShopNameChange={setShopName}
        onUndo={undo}
        onRedo={redo}
        onOpenTemplates={() => setIsTemplateModalOpen(true)}
        onSave={async () => { await saveDesign() }}
        onSaveAsTemplate={() => {}}
        onPublish={() => {}}
        onExport={() => {}}
        onImport={() => {}}
        
        // 🆕 Новые пропсы для выбора бота
        selectedBot={selectedBot}
        userBots={[]} // Удален userBots из пропсов
        onBotChange={handleBotChange}

        // 🎨 НОВЫЕ ПРОПСЫ ДЛЯ ДИЗАЙНОВ
        selectedDesign={selectedDesign}
        userDesigns={userDesigns}
        onDesignChange={handleDesignChange}
        onDesignSave={handleDesignSave}
        onDesignDelete={handleDesignDelete}
        onCreateDesignOpen={() => setIsCreateDesignModalOpen(true)}
        onManageDesignsOpen={() => setIsManageDesignsModalOpen(true)}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden -mt-px">
        {/* Левая панель - блоки */}
        <BlockSelector 
          onBlockAdd={handleBlockAdd} 
          globalBackground={{
            enabled: globalBackground.enabled,
            type: globalBackground.backgroundType || 'solid',
            value: globalBackground.backgroundColor || '#ffffff'
          }}
          onBackgroundToggle={() => {
            // Фон убран из настроек
            console.log('Background toggle removed')
          }}
        />

        <PreviewPanel 
          blocks={blocks}
          onBlocksReorder={handleBlocksReorder}
          onBlockSelect={handleBlockSelect}
          selectedBlockIndex={selectedBlockIndex}
          onBlockDelete={handleBlockDelete}
          onBlockDuplicate={handleBlockDuplicate}
          onBlockDrop={handleBlockDrop}
          globalBackground={globalBackground}
          bottomMenu={bottomMenu}
          onBottomMenuSet={handleBottomMenuSet}
          onBottomMenuDelete={handleBottomMenuDelete}
          // 📱 НОВЫЕ ПРОПСЫ ДЛЯ ИНЛАЙН ПРЕВЬЮ
          activeTab={(() => {
            console.log('🚀 ConstructorApp передает activeTab в PreviewPanel:', activeSettingsTab);
            return activeSettingsTab;
          })()}
          inlineMessageText={inlineMessageText}
          inlineButtons={inlineButtons}
          selectedInlineItem={selectedInlineItem}
          onInlineButtonClick={setSelectedInlineItem}
          onInlineMessageClick={() => setSelectedInlineItem('message')}
          // 📱 НОВЫЕ ПРОПСЫ ДЛЯ СТРАНИЦЫ ТОВАРА
          selectedProduct={selectedProduct}
          showGallery={showGallery}
          showDescription={showDescription}
          showCharacteristics={showCharacteristics}
          showReviews={showReviews}
          showRelated={showRelated}
          buttonText={buttonText}
          buttonStyle={buttonStyle}
          designStyle={(() => {
            console.log('🚀 ConstructorApp передает designStyle в PreviewPanel:', designStyle);
            return designStyle;
          })()}
          
          // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ КОРЗИНЫ
          cartStyle={cartStyle}
          showQuantity={cartShowQuantity}
          showTotalPrice={cartShowTotalPrice}
          showContinueShopping={cartShowContinueShopping}
          showEmptyCartMessage={cartShowEmptyCartMessage}
          cartCurrency={cartCurrency}
          
          // 👤 НОВЫЕ ПРОПСЫ ДЛЯ ПРОФИЛЯ
          profileShowAvatar={profileShowAvatar}
          profileShowName={profileShowName}
          profileShowEmail={profileShowEmail}
          profileShowPhone={profileShowPhone}
          profileShowOrderHistory={profileShowOrderHistory}
          profileAllowEdit={profileAllowEdit}
          
          // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ ОФОРМЛЕНИЯ ЗАКАЗА
          checkoutRequirePhone={checkoutRequirePhone}
          checkoutRequireEmail={checkoutRequireEmail}
          checkoutRequireAddress={checkoutRequireAddress}
          checkoutEnableDelivery={checkoutEnableDelivery}
          checkoutEnablePickup={checkoutEnablePickup}
          checkoutPaymentMethod={checkoutPaymentMethod}
          checkoutAutoConfirm={checkoutAutoConfirm}
          
          // 📂 НОВЫЕ ПРОПСЫ ДЛЯ КАТЕГОРИЙ
          categoriesShowImages={categoriesShowImages}
          categoriesShowDescription={categoriesShowDescription}
          categoriesShowProductCount={categoriesShowProductCount}
          categoriesShowSubcategories={categoriesShowSubcategories}
          categoriesLayoutStyle={categoriesLayoutStyle}
          categoriesColumnsCount={categoriesColumnsCount}
          categoriesEnableSearch={categoriesEnableSearch}
          categoriesEnableFilters={categoriesEnableFilters}
          categoriesSortBy={categoriesSortBy}
          
          // 🏪 ОБЩИЕ ПРОПСЫ
          shopId={selectedBot?.id}
          selectedBot={selectedBot}
        />

        {/* Отладочная информация */}
        {process.env.NODE_ENV === 'development' && (
          <div className="fixed bottom-4 right-4 bg-black/80 text-white p-2 rounded text-xs z-50">
            <div>selectedBot: {selectedBot ? `id=${selectedBot.id}, name=${selectedBot.shop_name}` : 'null'}</div>
            <div>botLoading: {botLoading.toString()}</div>
          </div>
        )}

        <ActionPanel
          activeTab={activeSettingsTab}
          onTabChange={setActiveSettingsTab}
        />

        <NewSettingsPanel
          activeTab={activeSettingsTab}
          blocks={blocks}
          selectedBlockIndex={selectedBlockIndex}
          onBlockSelect={(blockId) => {
            if (blockId) {
              const index = blocks.findIndex(b => b.id === blockId)
              if (index !== -1) setSelectedBlockIndex(index)
            } else {
              setSelectedBlockIndex(null)
            }
          }}
          onBlockMove={(fromIndex: number, toIndex: number) => {
            const newBlocks = [...blocks]
            const [removed] = newBlocks.splice(fromIndex, 1)
            newBlocks.splice(toIndex, 0, removed)
            handleBlocksReorder(newBlocks)
          }}
          onBlockDelete={(blockId: string) => {
            const index = blocks.findIndex(b => b.id === blockId)
            if (index !== -1) handleBlockDelete(index)
          }}
          onBlockDuplicate={(blockId: string) => {
            const index = blocks.findIndex(b => b.id === blockId)
            if (index !== -1) handleBlockDuplicate(index)
          }}
          onEditBlock={(id, newData) => {
            const blockToUpdate = blocks.find(b => b.id === id)
            if (blockToUpdate) {
              const updatedBlock = { 
                ...blockToUpdate, 
                data: { ...blockToUpdate.data, ...newData }
              }
              handleBlockUpdate(updatedBlock)
            }
          }}
          // 📱 НОВЫЕ ПРОПСЫ ДЛЯ ИНЛАЙН НАСТРОЕК
          inlineMessageText={inlineMessageText}
          inlineButtons={inlineButtons}
          selectedInlineItem={selectedInlineItem}
          buttonsPerRow={buttonsPerRow}
          onInlineMessageTextChange={handleInlineMessageTextChange}
          onInlineButtonAdd={handleInlineButtonAdd}
          onInlineButtonUpdate={handleInlineButtonUpdate}
          onInlineButtonDelete={handleInlineButtonDelete}
          onInlineButtonReorder={handleInlineButtonReorder}
          onButtonsPerRowChange={handleButtonsPerRowChange}
          onInlineSave={saveInlineSettings}
          // 📱 НОВЫЕ ПРОПСЫ ДЛЯ СТРАНИЦЫ ТОВАРА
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
          
          // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ КОРЗИНЫ
          cartStyle={cartStyle}
          cartShowQuantity={cartShowQuantity}
          cartShowTotalPrice={cartShowTotalPrice}
          cartShowContinueShopping={cartShowContinueShopping}
          cartShowEmptyCartMessage={cartShowEmptyCartMessage}
          cartAutoSave={cartAutoSave}
          cartCurrency={cartCurrency}
          onCartStyleChange={setCartStyle}
          onCartShowQuantityChange={setCartShowQuantity}
          onCartShowTotalPriceChange={setCartShowTotalPrice}
          onCartShowContinueShoppingChange={setCartShowContinueShopping}
          onCartShowEmptyCartMessageChange={setCartShowEmptyCartMessage}
          onCartAutoSaveChange={setCartAutoSave}
          onCartCurrencyChange={setCartCurrency}
          
          // 👤 НОВЫЕ ПРОПСЫ ДЛЯ ПРОФИЛЯ
          profileShowAvatar={profileShowAvatar}
          profileShowName={profileShowName}
          profileShowEmail={profileShowEmail}
          profileShowPhone={profileShowPhone}
          profileShowOrderHistory={profileShowOrderHistory}
          profileAllowEdit={profileAllowEdit}
          onProfileShowAvatarChange={setProfileShowAvatar}
          onProfileShowNameChange={setProfileShowName}
          onProfileShowEmailChange={setProfileShowEmail}
          onProfileShowPhoneChange={setProfileShowPhone}
          onProfileShowOrderHistoryChange={setProfileShowOrderHistory}
          onProfileAllowEditChange={setProfileAllowEdit}
          
          // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ ОФОРМЛЕНИЯ ЗАКАЗА
          checkoutRequirePhone={checkoutRequirePhone}
          checkoutRequireEmail={checkoutRequireEmail}
          checkoutRequireAddress={checkoutRequireAddress}
          checkoutEnableDelivery={checkoutEnableDelivery}
          checkoutEnablePickup={checkoutEnablePickup}
          checkoutPaymentMethod={checkoutPaymentMethod}
          checkoutAutoConfirm={checkoutAutoConfirm}
          onCheckoutRequirePhoneChange={setCheckoutRequirePhone}
          onCheckoutRequireEmailChange={setCheckoutRequireEmail}
          onCheckoutRequireAddressChange={setCheckoutRequireAddress}
          onCheckoutEnableDeliveryChange={setCheckoutEnableDelivery}
          onCheckoutEnablePickupChange={setCheckoutEnablePickup}
          onCheckoutPaymentMethodChange={setCheckoutPaymentMethod}
          onCheckoutAutoConfirmChange={setCheckoutAutoConfirm}
          
          // 📂 НОВЫЕ ПРОПСЫ ДЛЯ КАТЕГОРИЙ
          categoriesShowImages={categoriesShowImages}
          categoriesShowDescription={categoriesShowDescription}
          categoriesShowProductCount={categoriesShowProductCount}
          categoriesShowSubcategories={categoriesShowSubcategories}
          categoriesLayoutStyle={categoriesLayoutStyle}
          categoriesColumnsCount={categoriesColumnsCount}
          categoriesEnableSearch={categoriesEnableSearch}
          categoriesEnableFilters={categoriesEnableFilters}
          categoriesSortBy={categoriesSortBy}
          onCategoriesShowImagesChange={setCategoriesShowImages}
          onCategoriesShowDescriptionChange={setCategoriesShowDescription}
          onCategoriesShowProductCountChange={setCategoriesShowProductCount}
          onCategoriesShowSubcategoriesChange={setCategoriesShowSubcategories}
          onCategoriesLayoutStyleChange={setCategoriesLayoutStyle}
          onCategoriesColumnsCountChange={setCategoriesColumnsCount}
          onCategoriesEnableSearchChange={setCategoriesEnableSearch}
          onCategoriesEnableFiltersChange={setCategoriesEnableFilters}
          onCategoriesSortByChange={setCategoriesSortBy}
        />
      </div>

      {isTemplateModalOpen && (
        <TemplateModal
          isOpen={isTemplateModalOpen}
          onClose={() => setIsTemplateModalOpen(false)}
          onSelect={() => {}}
        />
      )}

      {/* 🎯 НОВОЕ МОДАЛЬНОЕ ОКНО ПОСЛЕ СОХРАНЕНИЯ */}
      {isDesignSavedModalOpen && selectedBot && (
        <DesignSavedModal
          isOpen={isDesignSavedModalOpen}
          onClose={() => setIsDesignSavedModalOpen(false)}
          shopId={selectedBot.id}
          shopName={selectedBot.shop_name}
          blocksCount={blocks.length}
        />
      )}

      {/* CreateDesignModal */}
      <CreateDesignModal
        isOpen={isCreateDesignModalOpen}
        onClose={() => setIsCreateDesignModalOpen(false)}
        onCreateDesign={handleCreateDesign}
        shopName={selectedBot?.shop_name}
      />

      {/* ManageDesignsModal */}
      <ManageDesignsModal
        isOpen={isManageDesignsModalOpen}
        onClose={() => setIsManageDesignsModalOpen(false)}
        designs={userDesigns}
        selectedDesign={selectedDesign}
        onSelectDesign={handleDesignChange}
        onEditDesign={handleEditDesign}
        onDeleteDesign={handleDesignDelete}
        onDuplicateDesign={handleDuplicateDesign}
        shopName={selectedBot?.shop_name}
      />
    </div>
  )
}
