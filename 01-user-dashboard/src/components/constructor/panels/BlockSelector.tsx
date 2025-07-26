'use client'

import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { 
  PaintBrushIcon,
  PlusIcon,
} from '@heroicons/react/24/outline'
// НОВЫЕ ИМПОРТЫ из блоков ✅
import { getCategoriesWithBlocks, getBlocksByCategory, CATEGORIES_CONFIG } from '@blocks/registry'
// НОВАЯ СИСТЕМА ИКОНОК ✅
import { ConstructorIcon, CategoryIcon, BlockIcon } from '../icons'
import { PrimaryButton, AddBlockButton } from '../ui/Button'
// НОВЫЕ КАРТОЧКИ В СТИЛЕ ДАШБОРДА ✅
import { BlockCard, CategoryHeader } from '../ui/BlockCard'

interface BlockSelectorProps {
  onBlockAdd: (blockType: string) => void
  globalBackground?: {
    enabled: boolean
    type: string
    value: string
  }
  onBackgroundToggle: () => void
}

// Используем новые категории из registry
const blockCategories = getCategoriesWithBlocks().map(category => ({
  id: category.id,
  name: category.name,
  icon: category.icon,
  color: category.gradient,
  blocks: category.blocks.map(block => ({
    type: block.id,
    name: block.name,
    desc: block.description,
    icon: block.icon
  }))
}))

// Функция для определения градиентов категорий (теперь из CATEGORIES_CONFIG)
function getCategoryGradient(categoryId: string): string {
  return CATEGORIES_CONFIG[categoryId]?.gradient || 'from-gray-500 to-gray-600'
}

export default function BlockSelector({ 
  onBlockAdd, 
  globalBackground, 
  onBackgroundToggle 
}: BlockSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState('discounts') // Начинаем с акций
  const [draggedBlock, setDraggedBlock] = useState<string | null>(null)

  const handleBlockAdd = useCallback((blockType: string) => {
    onBlockAdd(blockType)
  }, [onBlockAdd])

  const handleBackgroundToggle = useCallback(() => {
    onBackgroundToggle()
  }, [onBackgroundToggle])

  const handleDragStart = (e: React.DragEvent, blockType: string) => {
    setDraggedBlock(blockType)
    e.dataTransfer.setData('text/plain', blockType)
  }

  const handleDragEnd = () => {
    setDraggedBlock(null)
  }

  const selectedCategoryData = blockCategories.find(cat => cat.id === selectedCategory)

  return (
    <div className="w-80 h-full bg-gray-50/50 border-r border-gray-200 flex flex-col shadow-xl">
      {/* ✨ ОБНОВЛЕННЫЙ HEADER - КАК В ДАШБОРДЕ */}
      <div className="p-6 bg-white border-b border-gray-200/80">
        <div className="flex items-center gap-4">
          {/* Градиентная иконка (как в StatsCard) */}
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-blue-500/20">
            <ConstructorIcon name="blocks-panel" className="text-white" size="md" />
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-gray-900 mb-1">Блоки конструктора</h1>
            <p className="text-sm text-gray-600 font-medium">Перетащите блоки или нажмите для добавления</p>
          </div>
        </div>
      </div>

      {/* ✨ КАТЕГОРИИ ВЕРТИКАЛЬНО - КАЖДАЯ С НОВОЙ СТРОКИ */}
      <div className="px-6 py-3 bg-white border-b border-gray-200/80">
        <div className="flex flex-col gap-2">
          {blockCategories.map((category) => (
            <CategoryHeader
              key={category.id}
              name={category.name}
              icon={category.icon as any}
              count={category.blocks.length}
              isSelected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            />
          ))}
        </div>
      </div>

      {/* ✨ ОБНОВЛЕННЫЙ СПИСОК БЛОКОВ */}
      <div className="flex-1 overflow-y-auto bg-gray-50/50">
        <div className="p-6">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">
              {selectedCategoryData?.name || 'Блоки'}
            </h3>
            <p className="text-xs text-gray-500">
              Выберите блок для добавления в магазин
            </p>
          </div>
        <div className="space-y-3">
          {/* Специальный раздел для глобального фона */}
          {selectedCategory === 'contacts' && (
            <motion.div
              onClick={handleBackgroundToggle}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`cursor-pointer rounded-xl p-4 border transition-all ${
                globalBackground?.enabled 
                  ? 'border-orange-500 bg-orange-500 text-white' 
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  globalBackground?.enabled
                    ? 'bg-white/20'
                    : 'bg-orange-500'
                }`}>
                  <PaintBrushIcon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`font-semibold text-sm ${globalBackground?.enabled ? 'text-white' : 'text-gray-900'}`}>
                    Глобальный фон
                  </h4>
                  <p className={`text-xs mt-0.5 ${globalBackground?.enabled ? 'text-white/80' : 'text-gray-500'}`}>
                    {globalBackground?.enabled ? 'Фон активен' : 'Добавить фон для всего бота'}
                  </p>
                </div>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  globalBackground?.enabled ? 'bg-white/20' : 'bg-gray-100'
                }`}>
                  {globalBackground?.enabled ? (
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  ) : (
                    <PlusIcon className="w-4 h-4 text-gray-600" />
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Блоки из registry (как в дашборде) */}
          {selectedCategoryData?.blocks.map((block) => (
            <BlockCard
              key={block.type}
              id={block.type}
              name={block.name}
              description={block.desc}
              icon={block.icon as any}
              category={selectedCategory as any}
              onAdd={() => handleBlockAdd(block.type)}
              onDragStart={(e) => handleDragStart(e as any, block.type)}
              onDragEnd={handleDragEnd}
              isDragging={draggedBlock === block.type}
            />
          ))}
          </div>
        </div>
      </div>
    </div>
  )
} 
