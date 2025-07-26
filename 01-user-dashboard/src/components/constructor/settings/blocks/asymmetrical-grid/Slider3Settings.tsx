'use client'

import React from 'react'
import { SettingsSection, SettingsGroup, SettingsField, ColorPicker, ImageUpload, TransparencySlider } from '../../shared'
import { AsymmetricalGridBlockData } from '../../../blocks/flutter-widgets/asymmetrical-grid/types'
import { ViewColumnsIcon, LinkIcon } from '@heroicons/react/24/outline'

export interface Slider3SettingsProps {
  data: AsymmetricalGridBlockData
  onUpdate: (newData: Partial<AsymmetricalGridBlockData>) => void
}

export default function Slider3Settings({ data, onUpdate }: Slider3SettingsProps) {
  const banner = data.rightBanner

  const updateBanner = (updates: Partial<typeof banner>) => {
    onUpdate({ rightBanner: { ...banner, ...updates } })
  }

  return (
    <SettingsSection 
      theme="gray" 
      title="Слайдер 3 (Правый большой)" 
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
              { label: 'Одежда', url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400', theme: 'orange' },
              { label: 'Гаджеты', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', theme: 'red' },
              { label: 'Обувь', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', theme: 'indigo' },
            ]}
          />

          <SettingsField label="Описание">
            <textarea
              value={banner.description}
              onChange={(e) => updateBanner({ description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Описание баннера"
              rows={3}
            />
          </SettingsField>

          <SettingsField label="Бейдж">
            <input
              type="text"
              value={banner.badge}
              onChange={(e) => updateBanner({ badge: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Текст бейджа"
            />
          </SettingsField>

          <SettingsField label="Текст кнопки">
            <input
              type="text"
              value={banner.buttonText}
              onChange={(e) => updateBanner({ buttonText: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Текст кнопки"
            />
          </SettingsField>
        </SettingsGroup>

        {/* Ссылки */}
        <SettingsGroup title="Ссылки" icon="🔗" variant="default">
          <SettingsField label="Ссылка баннера">
            <input
              type="url"
              value={banner.link || ''}
              onChange={(e) => updateBanner({ link: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="https://example.com или /page"
            />
          </SettingsField>

          <SettingsField label="Ссылка кнопки">
            <input
              type="url"
              value={banner.buttonLink || ''}
              onChange={(e) => updateBanner({ buttonLink: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="https://example.com или /page"
            />
          </SettingsField>
        </SettingsGroup>

        {/* Внешний вид */}
        <SettingsGroup title="Внешний вид" icon="🎨" variant="appearance">
          <div className="grid grid-cols-2 gap-3">
            <ColorPicker
              value={banner.gradientColors[0] || '#1f2937'}
              onChange={(color: string) => updateBanner({ 
                gradientColors: [color, banner.gradientColors[1] || color]
              })}
              label="Градиент: начало"
            />
            
            <ColorPicker
              value={banner.gradientColors[1] || banner.gradientColors[0] || '#374151'}
              onChange={(color: string) => updateBanner({ 
                gradientColors: [banner.gradientColors[0] || '#1f2937', color]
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
            value={banner.imageOpacity || 25}
            onChange={(value: number) => updateBanner({ imageOpacity: value })}
            label="Прозрачность изображения"
          />

          <ColorPicker
            value={banner.badgeColor || '#f59e0b'}
            onChange={(color: string) => updateBanner({ badgeColor: color })}
            label="Цвет фона бейджа"
            showTransparency={true}
            transparencyValue={banner.badgeOpacity || 100}
            onTransparencyChange={(opacity: number) => updateBanner({ badgeOpacity: opacity })}
          />
        </SettingsGroup>

        {/* Особенности */}
        <SettingsGroup title="Особенности" icon="⭐" variant="default">
          {banner.features.map((feature, index) => (
            <div key={index} className="bg-gray-50 border border-gray-200 rounded p-3">
              <div className="flex justify-between items-center mb-2">
                <div className="text-xs text-gray-500">Особенность {index + 1}</div>
                <button
                  onClick={() => {
                    const newFeatures = banner.features.filter((_, i) => i !== index)
                    updateBanner({ features: newFeatures })
                  }}
                  className="text-red-500 hover:text-red-700 text-xs"
                >
                  ✕ Удалить
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <SettingsField label="Иконка">
                  <select
                    value={feature.icon}
                    onChange={(e) => {
                      const newFeatures = [...banner.features]
                      newFeatures[index] = { ...feature, icon: e.target.value }
                      updateBanner({ features: newFeatures })
                    }}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                  >
                    <option value="verified">✓ Качество</option>
                    <option value="local_shipping">🚚 Доставка</option>
                    <option value="star">⭐ Премиум</option>
                    <option value="arrow_forward">→ Далее</option>
                    <option value="local_offer">🏷️ Скидка</option>
                    <option value="phone">📞 Звонок</option>
                    <option value="email">✉️ Email</option>
                    <option value="telegram">📱 Telegram</option>
                    <option value="favorite">❤️ Избранное</option>
                    <option value="security">🔒 Безопасность</option>
                    <option value="timer">⏰ Быстро</option>
                    <option value="support">🎧 Поддержка</option>
                  </select>
                </SettingsField>
                
                <SettingsField label="Подпись">
                  <input
                    type="text"
                    value={feature.label}
                    onChange={(e) => {
                      const newFeatures = [...banner.features]
                      newFeatures[index] = { ...feature, label: e.target.value }
                      updateBanner({ features: newFeatures })
                    }}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                    placeholder="Подпись"
                  />
                </SettingsField>
              </div>
            </div>
          ))}
          
          {/* Кнопка добавления новой иконки */}
          <button
            onClick={() => {
              const newFeatures = [...banner.features, { icon: 'verified', label: 'Новая особенность' }]
              updateBanner({ features: newFeatures })
            }}
            className="w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors text-sm"
          >
            + Добавить особенность
          </button>
        </SettingsGroup>
      </div>
    </SettingsSection>
  )
} 