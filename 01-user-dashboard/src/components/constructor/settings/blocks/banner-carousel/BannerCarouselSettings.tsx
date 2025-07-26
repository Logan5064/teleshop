'use client'

import React from 'react'
import { SettingsSection, SettingsGroup, SettingsField, ColorPicker, ImageUpload } from '../../shared'
import { BannerCarouselBlockData } from '../../../blocks/flutter-widgets/banner-carousel/types'
import { ViewColumnsIcon, CloudArrowUpIcon, TrashIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import { getBlockDefaults } from '@/lib/constructor/blockDefaults'

export interface BannerCarouselSettingsProps {
  data: BannerCarouselBlockData
  onUpdate: (newData: Partial<BannerCarouselBlockData>) => void
  onDelete?: () => void
}

export default function BannerCarouselSettings({ 
  data, 
  onUpdate, 
  onDelete 
}: BannerCarouselSettingsProps) {
  
  const handleResetToDefaults = () => {
    const defaults = getBlockDefaults('banner-carousel')
    onUpdate(defaults)
  }

  return (
    <div className="space-y-6">
      {/* Основные настройки */}
      <SettingsSection 
        theme="gray" 
        title="Карусель баннеров" 
        icon={<ViewColumnsIcon className="w-4 h-4" />}
      >
        <SettingsGroup title="Основные настройки" icon="📝" variant="content">
          <SettingsField label="Высота блока (px)">
            <input
              type="number"
              value={data.height}
              onChange={(e) => onUpdate({ height: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min={120}
              max={300}
              step={10}
            />
          </SettingsField>

          <SettingsField label="Время автопрокрутки (сек)">
            <input
              type="number"
              value={data.autoScrollDuration}
              onChange={(e) => onUpdate({ autoScrollDuration: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min={1}
              max={10}
              step={1}
            />
          </SettingsField>

          <SettingsField label="Показывать индикаторы">
            <input
              type="checkbox"
              checked={data.showIndicators}
              onChange={(e) => onUpdate({ showIndicators: e.target.checked })}
              className="rounded"
            />
          </SettingsField>
        </SettingsGroup>

        {/* Баннеры */}
        <SettingsGroup title="Баннеры" icon="🖼️" variant="content">
          {data.banners.map((banner, index) => (
            <div key={index} className="bg-gray-50 border border-gray-200 rounded p-3">
              <div className="flex justify-between items-center mb-2">
                <div className="text-xs text-gray-500">Баннер {index + 1}</div>
                <button
                  onClick={() => {
                    const newBanners = data.banners.filter((_, i) => i !== index)
                    onUpdate({ banners: newBanners })
                  }}
                  className="text-red-500 hover:text-red-700 text-xs"
                >
                  ✕ Удалить
                </button>
              </div>
              
              <div className="space-y-2">
                <SettingsField label="Заголовок">
                  <input
                    type="text"
                    value={banner.title}
                    onChange={(e) => {
                      const newBanners = [...data.banners]
                      newBanners[index] = { ...banner, title: e.target.value }
                      onUpdate({ banners: newBanners })
                    }}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                    placeholder="Заголовок баннера"
                  />
                </SettingsField>

                <SettingsField label="Подзаголовок">
                  <input
                    type="text"
                    value={banner.subtitle}
                    onChange={(e) => {
                      const newBanners = [...data.banners]
                      newBanners[index] = { ...banner, subtitle: e.target.value }
                      onUpdate({ banners: newBanners })
                    }}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                    placeholder="Подзаголовок"
                  />
                </SettingsField>

                <SettingsField label="Цвет фона">
                  <ColorPicker
                    value={banner.backgroundColor}
                    onChange={(color: string) => {
                      const newBanners = [...data.banners]
                      newBanners[index] = { ...banner, backgroundColor: color }
                      onUpdate({ banners: newBanners })
                    }}
                    label=""
                  />
                </SettingsField>

                <SettingsField label="Изображение (URL)">
                  <input
                    type="url"
                    value={banner.imageUrl}
                    onChange={(e) => {
                      const newBanners = [...data.banners]
                      newBanners[index] = { ...banner, imageUrl: e.target.value }
                      onUpdate({ banners: newBanners })
                    }}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                    placeholder="https://example.com/image.jpg"
                  />
                </SettingsField>

                <SettingsField label="Текст кнопки">
                  <input
                    type="text"
                    value={banner.buttonText || ''}
                    onChange={(e) => {
                      const newBanners = [...data.banners]
                      newBanners[index] = { ...banner, buttonText: e.target.value }
                      onUpdate({ banners: newBanners })
                    }}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                    placeholder="Купить сейчас"
                  />
                </SettingsField>
              </div>
            </div>
          ))}
          
          {/* Кнопка добавления нового баннера */}
          <button
            onClick={() => {
              const newBanners = [...data.banners, {
                title: 'Новый баннер',
                subtitle: 'Описание баннера',
                imageUrl: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400',
                backgroundColor: '#2196F3',
                buttonText: 'Купить'
              }]
              onUpdate({ banners: newBanners })
            }}
            className="w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors text-sm"
          >
            + Добавить баннер
          </button>
        </SettingsGroup>
      </SettingsSection>
      
      {/* Кнопки действий */}
      <div className="space-y-3">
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