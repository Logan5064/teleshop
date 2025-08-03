'use client'

import React from 'react'
import { ConstructorIcon } from '../icons'

interface Block {
  id: string
  type: string
  order: number
  data?: any
}

interface BlockSettingsProps {
  selectedBlock: Block | null
  onEditBlock: (id: string, newData: any) => void
  onDeleteBlock: (blockId: string) => void
  onDuplicateBlock: (blockId: string) => void
}

export default function BlockSettings({
  selectedBlock,
  onEditBlock,
  onDeleteBlock,
  onDuplicateBlock
}: BlockSettingsProps) {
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
      'fade-slider': 'Плавный слайдер',
      'basic-contacts': 'Контакты'
    }
    return names[type] || type
  }

  if (!selectedBlock) {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ConstructorIcon name="settings" className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="font-semibold text-gray-700 mb-2">Блок не выбран</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Выберите блок из структуры<br/>для настройки параметров</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* ИНФОРМАЦИЯ О БЛОКЕ */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-green-500/20">
              <ConstructorIcon name="settings" className="text-white" size="md" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">{getBlockTypeName(selectedBlock.type)}</h3>
              <p className="text-sm text-gray-600 font-medium">Настройки блока</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => onDuplicateBlock(selectedBlock.id)}
              className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all shadow-sm hover:shadow-md"
              title="Дублировать блок"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              onClick={() => onDeleteBlock(selectedBlock.id)}
              className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all shadow-sm hover:shadow-md"
              title="Удалить блок"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* БАЗОВАЯ ИНФОРМАЦИЯ */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Тип блока:</span>
            <div className="font-semibold text-gray-900">{selectedBlock.type}</div>
          </div>
          <div>
            <span className="text-gray-600">ID блока:</span>
            <div className="font-mono text-xs text-gray-700">{selectedBlock.id}</div>
          </div>
        </div>
      </div>

      {/* НАСТРОЙКИ БЛОКА */}
      <div className="bg-white rounded-xl border border-gray-200/50 shadow-sm">
        <div className="p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <ConstructorIcon name="settings" className="text-gray-600" size="sm" />
            Параметры блока
          </h4>
          
          {/* ЗАГЛУШКА ДЛЯ НАСТРОЕК */}
          <div className="p-8 text-center border-2 border-dashed border-gray-200 rounded-lg">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <div className="text-yellow-600 text-xl">⚙️</div>
            </div>
            <h5 className="font-semibold text-gray-700 mb-2">Настройки в разработке</h5>
            <p className="text-sm text-gray-500">
              Специфические настройки для блока<br/>
              "{getBlockTypeName(selectedBlock.type)}" будут добавлены позже
            </p>
          </div>
        </div>
      </div>

      {/* ДОПОЛНИТЕЛЬНЫЕ ДЕЙСТВИЯ */}
      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-900 mb-3 text-sm">Дополнительные действия</h4>
        <div className="flex gap-2">
          <button
            onClick={() => {
              // Здесь будет логика сброса настроек
              console.log('Сброс настроек блока:', selectedBlock.id)
            }}
            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Сбросить настройки
          </button>
          <button
            onClick={() => {
              // Здесь будет логика экспорта блока
              console.log('Экспорт блока:', selectedBlock.id)
            }}
            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Экспорт блока
          </button>
        </div>
      </div>
    </div>
  )
} 