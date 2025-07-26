'use client'

import React from 'react'
import { SettingsSection, SettingsGroup, SettingsField, ColorPicker, ImageUpload, TransparencySlider } from '../../shared'
import { AsymmetricalGridBlockData } from '../../../blocks/flutter-widgets/asymmetrical-grid/types'
import { ViewColumnsIcon, DocumentTextIcon, PaintBrushIcon } from '@heroicons/react/24/outline'

export interface Slider1SettingsProps {
  data: AsymmetricalGridBlockData
  onUpdate: (newData: Partial<AsymmetricalGridBlockData>) => void
}

export default function Slider1Settings({ data, onUpdate }: Slider1SettingsProps) {
  const banner = data.leftBanners[0]
  
  if (!banner) {
    return (
      <SettingsSection 
        theme="gray" 
        title="Слайдер 1 (Верхний левый)" 
        icon={<ViewColumnsIcon className="w-4 h-4" />}
      >
        <div className="text-center py-6">
          <DocumentTextIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-700 font-medium">Слайдер 1 не настроен</p>
          <p className="text-sm text-gray-600 mt-1">Добавьте первый баннер в данные блока</p>
        </div>
      </SettingsSection>
    )
  }

  const updateBanner = (updates: Partial<typeof banner>) => {
    const newBanners = [...data.leftBanners]
    newBanners[0] = { ...banner, ...updates }
    onUpdate({ leftBanners: newBanners })
  }

  return (
    <SettingsSection 
      theme="gray" 
      title="Слайдер 1 (Верхний левый)" 
      icon={<ViewColumnsIcon className="w-4 h-4" />}
    >
      <div className="space-y-4">
        {/* Основной контент */}
        <SettingsGroup title="Основной контент" icon="📝" variant="content">
          <SettingsField label="Заголовок">
            <textarea
              value={banner.title}
              onChange={(e) => updateBanner({ title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Заголовок баннера"
              rows={2}
            />
          </SettingsField>

          <ImageUpload
            value={banner.imageUrl || ''}
            onChange={(url: string) => updateBanner({ imageUrl: url })}
            label="Изображение (URL)"
            quickSelectButtons={[
              { label: 'Магазин', url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400', theme: 'blue' },
              { label: 'Товары', url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400', theme: 'green' },
              { label: 'Технологии', url: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400', theme: 'purple' },
            ]}
          />

          {banner.subtitle !== undefined && (
            <SettingsField label="Подзаголовок">
              <input
                type="text"
                value={banner.subtitle || ''}
                onChange={(e) => updateBanner({ subtitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="Подзаголовок"
              />
            </SettingsField>
          )}

          {banner.badge !== undefined && (
            <SettingsField label="Бейдж">
              <input
                type="text"
                value={banner.badge || ''}
                onChange={(e) => updateBanner({ badge: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="Текст бейджа"
              />
            </SettingsField>
          )}
        </SettingsGroup>

        {/* Внешний вид */}
        <SettingsGroup title="Внешний вид" icon="🎨" variant="appearance">
          <SettingsField label="Текст действия">
            <input
              type="text"
              value={banner.actionText || ''}
              onChange={(e) => updateBanner({ actionText: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Текст действия"
            />
          </SettingsField>

          <SettingsField label="Ссылка">
            <input
              type="url"
              value={banner.link || ''}
              onChange={(e) => updateBanner({ link: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="https://example.com или /page"
            />
          </SettingsField>

          <div className="grid grid-cols-2 gap-3">
            <ColorPicker
              value={banner.gradientColors[0] || '#6366f1'}
              onChange={(color: string) => updateBanner({ 
                gradientColors: [color, banner.gradientColors[1] || color]
              })}
              label="Градиент: начало"
            />
            
            <ColorPicker
              value={banner.gradientColors[1] || banner.gradientColors[0] || '#8b5cf6'}
              onChange={(color: string) => updateBanner({ 
                gradientColors: [banner.gradientColors[0] || '#6366f1', color]
              })}
              label="Градиент: конец"
            />
          </div>

          <TransparencySlider
            value={banner.gradientOpacity || 80}
            onChange={(value: number) => updateBanner({ gradientOpacity: value })}
            label="Прозрачность градиента"
          />

          <TransparencySlider
            value={banner.imageOpacity || 30}
            onChange={(value: number) => updateBanner({ imageOpacity: value })}
            label="Прозрачность изображения"
          />

          {banner.badge && (
            <ColorPicker
              value={banner.badgeColor || '#6366f1'}
              onChange={(color: string) => updateBanner({ badgeColor: color })}
              label="Цвет фона бейджа"
              showTransparency={true}
              transparencyValue={banner.badgeOpacity || 100}
              onTransparencyChange={(opacity: number) => updateBanner({ badgeOpacity: opacity })}
            />
          )}
        </SettingsGroup>
      </div>
    </SettingsSection>
  )
} 