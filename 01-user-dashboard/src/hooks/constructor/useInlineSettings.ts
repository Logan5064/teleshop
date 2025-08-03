'use client'

import { useState, useCallback } from 'react'
import { constructorApi } from '@/services/constructor'

export interface InlineButton {
  id: string
  text: string
  action: 'webapp' | 'contact' | 'info' | 'promotions'
  url?: string
}

interface Bot {
  id: number
  shop_name: string
  bot_username?: string
  is_active: boolean
}

export function useInlineSettings(selectedBot: Bot | null) {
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
  const [buttonsPerRow, setButtonsPerRow] = useState(2)
  const [selectedInlineItem, setSelectedInlineItem] = useState<string | null>(null)

  // Изменение текста сообщения
  const handleInlineMessageTextChange = useCallback((text: string) => {
    setInlineMessageText(text)
  }, [])

  // Добавление новой кнопки
  const handleInlineButtonAdd = useCallback(() => {
    const newButton: InlineButton = {
      id: Date.now().toString(),
      text: 'Новая кнопка',
      action: 'webapp',
      url: '/new'
    }
    setInlineButtons(prev => [...prev, newButton])
    console.log('➕ Добавлена новая кнопка:', newButton.text)
  }, [])

  // Обновление кнопки
  const handleInlineButtonUpdate = useCallback((buttonId: string, updates: Partial<InlineButton>) => {
    setInlineButtons(prev => prev.map(button => 
      button.id === buttonId ? { ...button, ...updates } : button
    ))
    console.log('🔄 Обновлена кнопка:', buttonId, updates)
  }, [])

  // Удаление кнопки
  const handleInlineButtonDelete = useCallback((buttonId: string) => {
    setInlineButtons(prev => prev.filter(button => button.id !== buttonId))
    console.log('🗑️ Удалена кнопка:', buttonId)
  }, [])

  // Изменение порядка кнопок
  const handleInlineButtonReorder = useCallback((fromIndex: number, toIndex: number) => {
    setInlineButtons(prev => {
      const newButtons = [...prev]
      const [removed] = newButtons.splice(fromIndex, 1)
      newButtons.splice(toIndex, 0, removed)
      return newButtons
    })
    console.log('↕️ Изменен порядок кнопок:', fromIndex, '->', toIndex)
  }, [])

  // Изменение количества кнопок в ряду
  const handleButtonsPerRowChange = useCallback((newButtonsPerRow: number) => {
    setButtonsPerRow(newButtonsPerRow)
    console.log('📱 Изменено кнопок в ряду:', newButtonsPerRow)
  }, [])

  // Сохранение настроек инлайн клавиатуры
  const saveInlineSettings = useCallback(async () => {
    if (!selectedBot) {
      console.warn('❌ Нет выбранного бота для сохранения настроек')
      return
    }

    try {
      console.log('💾 Сохраняем настройки инлайн клавиатуры...')
      
      const inlineSettingsData = {
        message_text: inlineMessageText,
        buttons: inlineButtons.map(button => ({
          id: button.id,
          text: button.text,
          action: button.action,
          url: button.url || null
        })),
        buttons_per_row: buttonsPerRow
      }

      console.log('📋 Данные для сохранения:', inlineSettingsData)

      await constructorApi.updateBotSettings(selectedBot.id, {
        inline_settings: inlineSettingsData
      })

      console.log('✅ Настройки инлайн клавиатуры сохранены для бота:', selectedBot.shop_name)
    } catch (error) {
      console.error('❌ Ошибка сохранения настроек инлайн клавиатуры:', error)
      throw error
    }
  }, [selectedBot, inlineMessageText, inlineButtons, buttonsPerRow])

  // Загрузка настроек инлайн клавиатуры
  const loadInlineSettings = useCallback(async (shopId: number) => {
    try {
      console.log('📱 Загружаем настройки инлайн клавиатуры для магазина:', shopId)
      
      const botData = await constructorApi.getBotSettings(shopId)
      
      if (botData?.bot_settings?.inline_settings) {
        const settings = botData.bot_settings.inline_settings
        
        setInlineMessageText(settings.message_text || 'Добро пожаловать! 👋\n\nВыберите действие:')
        setInlineButtons(settings.buttons || [])
        setButtonsPerRow(settings.buttons_per_row || 2)
        
        console.log('✅ Настройки инлайн клавиатуры загружены')
      }
    } catch (error) {
      console.error('❌ Ошибка загрузки настроек инлайн клавиатуры:', error)
    }
  }, [])

  return {
    // Состояния
    inlineMessageText,
    inlineButtons,
    buttonsPerRow,
    selectedInlineItem,
    
    // Методы
    handleInlineMessageTextChange,
    handleInlineButtonAdd,
    handleInlineButtonUpdate,
    handleInlineButtonDelete,
    handleInlineButtonReorder,
    handleButtonsPerRowChange,
    saveInlineSettings,
    loadInlineSettings,
    
    // Сеттеры
    setInlineMessageText,
    setInlineButtons,
    setButtonsPerRow,
    setSelectedInlineItem
  }
} 