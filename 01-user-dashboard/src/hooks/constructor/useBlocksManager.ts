'use client'

import { useState, useCallback } from 'react'
import { BlockData, BlockType } from '@/types/blocks'
import { getBlockDefaults } from '@/lib/constructor/blockDefaults'
import { useUndoRedo } from '@/hooks/useUndoRedo'

export function useBlocksManager() {
  const [blocks, setBlocks] = useState<BlockData[]>([])
  const [selectedBlockIndex, setSelectedBlockIndex] = useState<number | null>(null)
  
  // Undo/Redo functionality
  const { history, currentIndex, canUndo, canRedo, addToHistory, undo, redo } = useUndoRedo<BlockData[]>([])

  // Проверка, является ли блок меню
  const isMenuBlock = (blockType: string): boolean => {
    return ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(blockType)
  }

  // Добавление блока
  const handleBlockAdd = useCallback((blockType: string) => {
    const newBlock: BlockData = {
      id: Date.now().toString(),
      type: blockType as BlockType,
      data: getBlockDefaults(blockType as BlockType)
    }
    
    let newBlocks = [...blocks]
    
    // Если добавляется блок меню, удаляем все существующие блоки меню
    if (isMenuBlock(blockType)) {
      newBlocks = newBlocks.filter(block => !isMenuBlock(block.type))
      console.log('🔄 Заменяем существующее меню на:', blockType)
    }
    
    newBlocks = [...newBlocks, newBlock]
    setBlocks(newBlocks)
    addToHistory(newBlocks)
    
    console.log('➕ Добавлен блок:', blockType)
  }, [blocks, addToHistory])

  // Удаление блока
  const handleBlockDelete = useCallback((index: number) => {
    if (index < 0 || index >= blocks.length) return
    
    const newBlocks = blocks.filter((_, i) => i !== index)
    setBlocks(newBlocks)
    addToHistory(newBlocks)
    
    // Сбрасываем выбор если удаляем выбранный блок
    if (selectedBlockIndex === index) {
      setSelectedBlockIndex(null)
    } else if (selectedBlockIndex !== null && selectedBlockIndex > index) {
      setSelectedBlockIndex(selectedBlockIndex - 1)
    }
    
    console.log('🗑️ Удален блок с индексом:', index)
  }, [blocks, selectedBlockIndex, addToHistory])

  // Дублирование блока
  const handleBlockDuplicate = useCallback((index: number) => {
    if (index < 0 || index >= blocks.length) return
    
    const blockToDuplicate = blocks[index]
    const duplicatedBlock: BlockData = {
      ...blockToDuplicate,
      id: Date.now().toString()
    }
    
    const newBlocks = [...blocks]
    newBlocks.splice(index + 1, 0, duplicatedBlock)
    setBlocks(newBlocks)
    addToHistory(newBlocks)
    
    console.log('📋 Дублирован блок:', blockToDuplicate.type)
  }, [blocks, addToHistory])

  // Обновление блока
  const handleBlockUpdate = useCallback((blockData: BlockData) => {
    const blockIndex = blocks.findIndex(b => b.id === blockData.id)
    if (blockIndex === -1) return
    
    const newBlocks = [...blocks]
    newBlocks[blockIndex] = blockData
    setBlocks(newBlocks)
    addToHistory(newBlocks)
    
    console.log('🔄 Обновлен блок:', blockData.type)
  }, [blocks, addToHistory])

  // Выбор блока
  const handleBlockSelect = useCallback((index: number) => {
    setSelectedBlockIndex(index)
    console.log('🎯 Выбран блок с индексом:', index)
  }, [])

  // Изменение порядка блоков
  const handleBlocksReorder = useCallback((newBlocks: BlockData[]) => {
    setBlocks(newBlocks)
    addToHistory(newBlocks)
    console.log('↕️ Изменен порядок блоков')
  }, [addToHistory])

  // Drop блока (для drag & drop)
  const handleBlockDrop = useCallback((blockType: string) => {
    console.log('📦 Drop блока:', blockType)
    handleBlockAdd(blockType)
  }, [handleBlockAdd])



  // Загрузка блоков (например, из дизайна)
  const loadBlocks = useCallback((newBlocks: BlockData[]) => {
    setBlocks(newBlocks)
    addToHistory(newBlocks)
    setSelectedBlockIndex(null)
    console.log('📥 Загружены блоки:', newBlocks.length)
  }, [addToHistory])

  // Очистка блоков
  const clearBlocks = useCallback(() => {
    setBlocks([])
    addToHistory([])
    setSelectedBlockIndex(null)
    console.log('🧹 Блоки очищены')
  }, [addToHistory])

  return {
    // Состояния
    blocks,
    selectedBlockIndex,
    
    // Undo/Redo
    canUndo,
    canRedo,
    undo,
    redo,
    addToHistory,
    
    // Методы управления блоками
    handleBlockAdd,
    handleBlockDelete,
    handleBlockDuplicate,
    handleBlockUpdate,
    handleBlockSelect,
    handleBlocksReorder,
    handleBlockDrop,
    
    // Утилиты
    loadBlocks,
    clearBlocks,
    isMenuBlock,
    
    // Сеттеры
    setBlocks,
    setSelectedBlockIndex
  }
} 