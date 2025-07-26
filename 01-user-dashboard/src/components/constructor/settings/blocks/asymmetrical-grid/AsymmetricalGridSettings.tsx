'use client'

import React from 'react'
import { GlobalSettings, Slider1Settings, Slider2Settings, Slider3Settings } from './index'
import { AsymmetricalGridBlockData } from '../../../blocks/flutter-widgets/asymmetrical-grid/types'
import { CloudArrowUpIcon, TrashIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import { getBlockDefaults } from '@/lib/constructor/blockDefaults'

export interface AsymmetricalGridSettingsProps {
  data: AsymmetricalGridBlockData
  onUpdate: (newData: Partial<AsymmetricalGridBlockData>) => void
  onDelete?: () => void
}

export default function AsymmetricalGridSettings({ 
  data, 
  onUpdate, 
  onDelete 
}: AsymmetricalGridSettingsProps) {
  
  const handleResetToDefaults = () => {
    const defaults = getBlockDefaults('asymmetrical-grid')
    onUpdate(defaults)
  }

  return (
    <div className="space-y-6">
      {/* Глобальные настройки */}
      <GlobalSettings data={data} onUpdate={onUpdate} />
      
      {/* Слайдер 1 */}
      <Slider1Settings data={data} onUpdate={onUpdate} />
      
      {/* Слайдер 2 */}
      <Slider2Settings data={data} onUpdate={onUpdate} />
      
      {/* Слайдер 3 (Правый баннер) */}
      <Slider3Settings data={data} onUpdate={onUpdate} />
      
      {/* Кнопки действий */}
      <div className="pt-4 border-t border-gray-200 space-y-3">
        {/* Кнопка сброса к исходному дизайну */}
        <button
          onClick={handleResetToDefaults}
          className="w-full px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
        >
          <ArrowPathIcon className="w-4 h-4" />
          Сбросить к исходному дизайну
        </button>
        
        {/* Кнопка сохранения */}
        <button
          onClick={() => {
            // TODO: Добавить логику сохранения
            console.log('Настройки сохранены:', data)
          }}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
        >
          <CloudArrowUpIcon className="w-4 h-4" />
          Сохранить настройки
        </button>
        
        {/* Кнопка удаления */}
        {onDelete && (
          <button
            onClick={onDelete}
            className="w-full px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
          >
            <TrashIcon className="w-4 h-4" />
            Удалить блок
          </button>
        )}
      </div>
    </div>
  )
} 