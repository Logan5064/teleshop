'use client'

import React from 'react'
import { ConstructorIcon } from '../icons'

interface Block {
  id: string
  type: string
  order: number
  data?: any
}

interface StructureSettingsProps {
  blocks: Block[]
  selectedBlockIndex: number | null
  onBlockSelect: (blockId: string | null) => void
  onBlockMove?: (fromIndex: number, toIndex: number) => void
  onBlockDelete: (blockId: string) => void
  onBlockDuplicate: (blockId: string) => void
}

export default function StructureSettings({
  blocks,
  selectedBlockIndex,
  onBlockSelect,
  onBlockMove,
  onBlockDelete,
  onBlockDuplicate
}: StructureSettingsProps) {
  // Функция для получения названия типа блока
  const getBlockTypeName = (type: string): string => {
    const names: Record<string, string> = {
      'spring-sale': 'Весенняя акция',
      'sale-timer': 'Таймер акции',
      'promo-code': 'Промокод',
      'elegant-offer': 'Элегантное предложение',
      'flash-sale': 'Быстрая распродажа',
      'retro-coupon': 'Ретро купон',
      'floating-menu': 'Плавающее меню',
      'wave-menu': 'Волновое меню',
      'segmented-menu': 'Сегментированное меню',
      'animated-menu': 'Анимированное меню',
      'glow-menu': 'Светящееся меню',
      'shadow-menu': 'Теневое меню',
      'video-card-categories': 'Видео категории',
      'card-style-categories': 'Карточные категории',
      'carousel-categories': 'Карусель категорий',
      'list-style-categories': 'Список категорий',
      'image-categories': 'Изображения категорий',
      'carousel-3d-slider': '3D карусель',
      'vertical-slider': 'Вертикальный слайдер',
      'stack-slider': 'Стековый слайдер',
      'fade-slider': 'Плавный слайдер'
    }
    return names[type] || type
  }

  const selectedBlock = selectedBlockIndex !== null ? blocks[selectedBlockIndex] : null

  if (blocks.length === 0) {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ConstructorIcon name="no-blocks" className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="font-semibold text-gray-700 mb-2">Нет блоков</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Добавьте блоки из левой панели<br/>для создания дизайна</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-4">
      {/* ЗАГОЛОВОК */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-1">Структура дизайна</h3>
        <p className="text-sm text-gray-500">{blocks.length} блоков в дизайне</p>
      </div>
      
      {/* СПИСОК БЛОКОВ */}
      <div className="space-y-3">
        {blocks.map((block, index) => (
          <div
            key={block.id}
            onClick={() => onBlockSelect(block.id)}
            className={`group p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
              selectedBlock?.id === block.id
                ? 'border-blue-500/50 bg-blue-50/50 shadow-md ring-2 ring-blue-500/10'
                : 'border-gray-200 hover:border-gray-300 hover:bg-white hover:shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm ${
                  selectedBlock?.id === block.id
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                    : 'bg-gradient-to-br from-gray-400 to-gray-500'
                }`}>
                  <span className="text-white text-xs font-bold">#{index + 1}</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">
                    {getBlockTypeName(block.type)}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    Позиция {index + 1} из {blocks.length}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {index > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onBlockMove?.(index, index - 1)
                    }}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="Переместить вверх"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                )}
                {index < blocks.length - 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onBlockMove?.(index, index + 1)
                    }}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="Переместить вниз"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onBlockDuplicate(block.id)
                  }}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                  title="Дублировать"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onBlockDelete(block.id)
                  }}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  title="Удалить"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 