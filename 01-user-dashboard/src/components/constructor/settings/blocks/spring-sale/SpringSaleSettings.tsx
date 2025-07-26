'use client'

import React from 'react'
import { SettingsSection, SettingsGroup, SettingsField, ColorPicker } from '../../shared'
import { getBlockDefaults } from '@/lib/constructor/blockDefaults'
import { ArrowPathIcon, TrashIcon } from '@heroicons/react/24/outline'

// Типы данных для SpringSale блока
export interface SpringSaleData {
  title: string
  description: string
  discount: string
  primaryColor: string
  secondaryColor: string
  buttonText: string
}

export interface SpringSaleSettingsProps {
  data: SpringSaleData
  onUpdate: (newData: Partial<SpringSaleData>) => void
  onDelete?: () => void
}

export default function SpringSaleSettings({ 
  data, 
  onUpdate, 
  onDelete 
}: SpringSaleSettingsProps) {
  
  const handleResetToDefaults = () => {
    const defaults = getBlockDefaults('spring-sale')
    onUpdate(defaults)
  }

  // Парсинг числового значения скидки для слайдера
  const discountValue = parseInt(data.discount?.replace('%', '') || '30')
  
  const handleDiscountChange = (value: number) => {
    onUpdate({ discount: `${value}%` })
  }

  return (
    <div className="space-y-6">
      {/* Основные настройки */}
      <SettingsSection title="🌸 Основные настройки">
        <SettingsGroup title="Тексты" variant="content">
          <SettingsField 
            label="Заголовок"
            description="Основной текст акции"
          >
            <input
              type="text"
              value={data.title || ''}
              onChange={(e) => onUpdate({ title: e.target.value })}
              placeholder="Весенняя акция"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </SettingsField>

          <SettingsField 
            label="Описание"
            description="Дополнительная информация"
          >
            <input
              type="text"
              value={data.description || ''}
              onChange={(e) => onUpdate({ description: e.target.value })}
              placeholder="Встречаем весну со скидками"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </SettingsField>

          <SettingsField 
            label="Текст кнопки"
            description="Надпись на кнопке действия"
          >
            <input
              type="text"
              value={data.buttonText || ''}
              onChange={(e) => onUpdate({ buttonText: e.target.value })}
              placeholder="Подробнее"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </SettingsField>
        </SettingsGroup>
      </SettingsSection>

      {/* Настройки скидки */}
      <SettingsSection title="💰 Скидка">
        <SettingsGroup title="Размер" variant="content">
          <SettingsField 
            label={`Размер скидки: ${data.discount || '30%'}`}
            description="Процент скидки от 1% до 99%"
          >
            <div className="space-y-2">
              <input
                type="range"
                min="1"
                max="99"
                value={discountValue}
                onChange={(e) => handleDiscountChange(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>1%</span>
                <span className="font-medium text-blue-600">{data.discount || '30%'}</span>
                <span>99%</span>
              </div>
            </div>
          </SettingsField>
        </SettingsGroup>
      </SettingsSection>

      {/* Цветовая схема */}
      <SettingsSection title="🎨 Цвета">
        <SettingsGroup title="Градиент" variant="appearance">
          <SettingsField 
            label="Основной цвет"
            description="Цвет градиента слева"
          >
            <ColorPicker
              label="Основной цвет"
              value={data.primaryColor || '#10B981'}
              onChange={(color) => onUpdate({ primaryColor: color })}
            />
          </SettingsField>

          <SettingsField 
            label="Второй цвет"
            description="Цвет градиента справа"
          >
            <ColorPicker
              label="Второй цвет"
              value={data.secondaryColor || '#34D399'}
              onChange={(color) => onUpdate({ secondaryColor: color })}
            />
          </SettingsField>
        </SettingsGroup>
      </SettingsSection>

      {/* Действия */}
      <SettingsSection title="⚙️ Действия">
        <SettingsGroup title="Управление" variant="default">
          <div className="flex gap-2">
            <button
              onClick={handleResetToDefaults}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <ArrowPathIcon className="w-4 h-4" />
              Сбросить
            </button>
            
            {onDelete && (
              <button
                onClick={onDelete}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
              >
                <TrashIcon className="w-4 h-4" />
                Удалить
              </button>
            )}
          </div>
        </SettingsGroup>
      </SettingsSection>
    </div>
  )
} 