'use client'

import { useState, useCallback } from 'react'
import { constructorApi, CreateDesignRequest } from '@/services/constructor'

interface Design {
  id: number
  name: string
  description?: string
  created_at: string
  updated_at: string
  blocks_data: any[]
  bottom_menu?: any
  shop_id: number
  theme_name: string
  primary_color: string
  secondary_color: string
  font_family: string
  is_active: boolean
  is_template: boolean
  is_default: boolean
  page_settings?: any
}

interface Bot {
  id: number
  shop_name: string
  bot_username?: string
  is_active: boolean
}

export function useDesignManager(selectedBot: Bot | null, pageSettings?: any) {
  const [userDesigns, setUserDesigns] = useState<Design[]>([])
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null)
  const [designLoading, setDesignLoading] = useState(false)

  // Загрузка дизайнов для магазина
  const loadShopDesigns = useCallback(async (shopId: number) => {
    if (!shopId) return

    try {
      setDesignLoading(true)
      console.log('🎨 Загружаем дизайны для магазина:', shopId)
      
      const designs = await constructorApi.getShopDesigns(shopId)
      console.log('✅ Загружены дизайны:', designs)
      
      // Добавляем поле is_default для совместимости с TopPanel
      const designsWithDefault = designs.map((design: any) => ({
        ...design,
        is_default: false
      }))
      
      setUserDesigns(designsWithDefault)
      
      // Выбираем последний обновленный дизайн
              if (designsWithDefault.length > 0) {
          const latestDesign = designsWithDefault.reduce((latest, current) => 
            new Date(current.updated_at) > new Date(latest.updated_at) ? current : latest
          )
          setSelectedDesign(latestDesign)
        console.log('🎯 Выбран дизайн:', latestDesign.name)
      } else {
        setSelectedDesign(null)
      }
    } catch (error) {
      console.error('❌ Ошибка загрузки дизайнов:', error)
      setUserDesigns([])
      setSelectedDesign(null)
    } finally {
      setDesignLoading(false)
    }
  }, [])

  // Смена дизайна
  const handleDesignChange = useCallback(async (design: Design) => {
    if (!design) return

    try {
      console.log('🔄 Переключение на дизайн:', design.name)
      setSelectedDesign(design)
      
      return {
        blocks: design.blocks_data || [],
        shopName: design.name
      }
    } catch (error) {
      console.error('❌ Ошибка смены дизайна:', error)
      return null
    }
  }, [])

  // Создание нового дизайна
  const handleCreateDesign = useCallback(async (name: string, description?: string, blocks: any[] = [], pageSettings?: any) => {
    if (!selectedBot) return

    try {
      // Добавляем поле order к каждому блоку (требуется бэкендом)
      const blocksWithOrder = blocks.map((block, index) => ({
        ...block,
        order: index
      }))
      
      const newDesign = await constructorApi.createDesign({
        shop_id: selectedBot.id,
        theme_name: "custom",
        primary_color: "#ff6b35",
        secondary_color: "#2d2d2d",
        font_family: "system-ui", 
        blocks_data: blocksWithOrder,
        page_settings: pageSettings,  // Сохраняем настройки страниц ✅
        is_active: true,
        name: name,
        description: description || `Создан ${new Date().toLocaleString()}`,
        is_template: false
      })
      
      const designWithDefault = { ...newDesign, is_default: false }
      setSelectedDesign(designWithDefault)
      console.log('✅ Дизайн создан:', newDesign.name)
      
      // Обновляем список дизайнов
      await loadShopDesigns(selectedBot.id)
      
      return newDesign
    } catch (error) {
      console.error('❌ Ошибка создания дизайна:', error)
      throw error
    }
  }, [selectedBot, loadShopDesigns])

  // Редактирование дизайна
  const handleEditDesign = useCallback(async (id: number, name: string, description?: string, blocks: any[] = [], pageSettings?: any) => {
    if (!selectedBot) return

    try {
      await constructorApi.updateDesign(id, {
        shop_id: selectedBot.id,
        theme_name: "custom",
        primary_color: "#ff6b35",
        secondary_color: "#2d2d2d",
        font_family: "system-ui",
        blocks_data: blocks,
        page_settings: pageSettings,  // Добавляем настройки страниц
        is_active: true,
        name: name,
        description: description,
        is_template: false
      })
      
      // Обновляем список дизайнов
      await loadShopDesigns(selectedBot.id)
      
      // Если редактируем выбранный дизайн, обновляем его название
      if (selectedDesign?.id === id) {
        setSelectedDesign(prev => prev ? { ...prev, name, description } : null)
      }
    } catch (error) {
      console.error('❌ Ошибка редактирования дизайна:', error)
      throw error
    }
  }, [selectedBot, loadShopDesigns, selectedDesign])

  // Удаление дизайна
  const handleDeleteDesign = useCallback(async (designId: number) => {
    if (!selectedBot) return

    try {
      console.log('🗑️ Удаление дизайна:', designId)
      await constructorApi.deleteDesign(designId)
      
      // Обновляем список дизайнов
      await loadShopDesigns(selectedBot.id)
      
      // Если удаленный дизайн был выбран, сбрасываем выбор
      if (selectedDesign?.id === designId) {
        setSelectedDesign(null)
        return true // Сигнал что нужно очистить блоки
      }
      
      console.log('✅ Дизайн удален')
      return false
    } catch (error) {
      console.error('❌ Ошибка удаления дизайна:', error)
      throw error
    }
  }, [selectedBot, selectedDesign, loadShopDesigns])

  // Дублирование дизайна
  const handleDuplicateDesign = useCallback(async (id: number) => {
    if (!selectedBot) return

    try {
      const duplicatedDesign = await constructorApi.duplicateDesign(id)
      console.log('✅ Дизайн дублирован:', duplicatedDesign.name)
      
      // Обновляем список дизайнов
      await loadShopDesigns(selectedBot.id)
      
      return duplicatedDesign
    } catch (error) {
      console.error('❌ Ошибка дублирования дизайна:', error)
      throw error
    }
  }, [selectedBot, loadShopDesigns])

  // Сохранение текущего дизайна
  const handleDesignSave = useCallback(async (blocks: any[], shopName?: string, pageSettings?: any) => {
    if (!selectedBot) return

    try {
      console.log('💾 Сохранение дизайна...')
      
      // Добавляем поле order к каждому блоку (требуется бэкендом)
      const blocksWithOrder = blocks.map((block, index) => ({
        ...block,
        order: index
      }))
      
      if (selectedDesign) {
        // Обновляем существующий дизайн
        const updatedDesign = await constructorApi.updateDesign(selectedDesign.id, {
          shop_id: selectedBot.id,
          theme_name: "custom",
          primary_color: "#ff6b35",
          secondary_color: "#2d2d2d", 
          font_family: "system-ui",
          blocks_data: blocksWithOrder,
          page_settings: pageSettings,  // Сохраняем настройки страниц ✅
          is_active: true,
          name: shopName || selectedDesign.name,
          description: `Обновлен ${new Date().toLocaleString()}`,
          is_template: false
        })
        
        const designWithDefault = { ...updatedDesign, is_default: false }
        setSelectedDesign(designWithDefault)
        console.log('✅ Дизайн обновлен:', updatedDesign.name)
        
        // Обновляем список дизайнов
        await loadShopDesigns(selectedBot.id)
        
        return { updated: true, design: updatedDesign }
      } else {
        // Нужно создать новый дизайн
        return { updated: false, needsCreate: true }
      }
    } catch (error) {
      console.error('❌ Ошибка сохранения дизайна:', error)
      throw error
    }
  }, [selectedBot, selectedDesign, loadShopDesigns])

  return {
    // Состояния
    userDesigns,
    selectedDesign,
    designLoading,
    
    // Методы
    loadShopDesigns,
    handleDesignChange,
    handleCreateDesign,
    handleEditDesign,
    handleDeleteDesign,
    handleDuplicateDesign,
    handleDesignSave,
    
    // Сеттеры для внешнего управления
    setSelectedDesign,
    setUserDesigns
  }
} 