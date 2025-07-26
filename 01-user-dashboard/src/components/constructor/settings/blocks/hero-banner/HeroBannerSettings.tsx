'use client'

import React from 'react'
import { SettingsSection, SettingsGroup, SettingsField, ColorPicker } from '../../shared'
import { HeroBannerBlockData, BannerConfig } from '../../../blocks/flutter-widgets/hero-banner/types'
import { ViewColumnsIcon, CloudArrowUpIcon, TrashIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import { getBlockDefaults } from '@/lib/constructor/blockDefaults'

export interface HeroBannerSettingsProps {
  data: HeroBannerBlockData
  onUpdate: (newData: Partial<HeroBannerBlockData>) => void
  onDelete?: () => void
}

export default function HeroBannerSettings({ 
  data, 
  onUpdate, 
  onDelete 
}: HeroBannerSettingsProps) {
  
  const handleResetToDefaults = () => {
    const defaults = getBlockDefaults('hero-banner')
    onUpdate(defaults)
  }

  const updateBanner = (index: number, updates: any) => {
    const newBanners = [...data.banners]
    newBanners[index] = { ...newBanners[index], ...updates }
    onUpdate({ banners: newBanners })
  }

  const removeBanner = (index: number) => {
    const newBanners = data.banners.filter((_, i) => i !== index)
    onUpdate({ banners: newBanners })
  }

  const addBanner = (type: 'sale' | 'collection' | 'app') => {
    const newBanner: BannerConfig = type === 'sale' ? {
      type: 'sale',
      title: 'Скидки до 70%',
      subtitle: 'на все товары',
      badgeText: 'РАСПРОДАЖА',
      buttonText: 'Смотреть',
      backgroundColor: '#667eea',
      discountPercentage: 70,
      discountColor: '#FF4444'
    } : type === 'collection' ? {
      type: 'collection',
      title: 'Новая коллекция',
      subtitle: 'Весна 2024',
      buttonText: 'Открыть',
      backgroundImageUrl: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400',
      textColor: '#FFFFFF'
    } : {
      type: 'app',
      title: 'Скачай приложение',
      subtitle: 'Получи бонус 500₽',
      iconColor: '#FFFFFF',
      backgroundColor: '#2196F3'
    }

    onUpdate({ banners: [...data.banners, newBanner] })
  }

  const renderBannerSettings = (banner: BannerConfig, index: number) => {
    const bannerTypeNames = {
      sale: 'Скидочный баннер',
      collection: 'Баннер коллекции', 
      app: 'Баннер приложения'
    }

    return (
      <div key={index} className="bg-gray-50 border border-gray-200 rounded p-3">
        <div className="flex justify-between items-center mb-2">
          <div className="text-xs text-gray-500">{bannerTypeNames[banner.type]} {index + 1}</div>
          <button
            onClick={() => removeBanner(index)}
            className="text-red-500 hover:text-red-700 text-xs"
          >
            ✕ Удалить
          </button>
        </div>
        
        <div className="space-y-2">
          {/* Общие поля */}
          <SettingsField label="Заголовок">
            <input
              type="text"
              value={banner.title}
              onChange={(e) => updateBanner(index, { title: e.target.value })}
              className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
            />
          </SettingsField>

          <SettingsField label="Подзаголовок">
            <input
              type="text"
              value={banner.subtitle}
              onChange={(e) => updateBanner(index, { subtitle: e.target.value })}
              className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
            />
          </SettingsField>

          {/* Поля для скидочного баннера */}
          {banner.type === 'sale' && (
            <>
              <SettingsField label="Текст бейджа">
                <input
                  type="text"
                  value={banner.badgeText}
                  onChange={(e) => updateBanner(index, { badgeText: e.target.value })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                />
              </SettingsField>

              <SettingsField label="Текст кнопки">
                <input
                  type="text"
                  value={banner.buttonText}
                  onChange={(e) => updateBanner(index, { buttonText: e.target.value })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                />
              </SettingsField>

              <SettingsField label="Цвет фона">
                <ColorPicker
                  value={banner.backgroundColor}
                  onChange={(color: string) => updateBanner(index, { backgroundColor: color })}
                  label=""
                />
              </SettingsField>

              <SettingsField label="Процент скидки">
                <input
                  type="number"
                  value={banner.discountPercentage}
                  onChange={(e) => updateBanner(index, { discountPercentage: Number(e.target.value) })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                  min={1}
                  max={99}
                />
              </SettingsField>

              <SettingsField label="Цвет скидки">
                <ColorPicker
                  value={banner.discountColor}
                  onChange={(color: string) => updateBanner(index, { discountColor: color })}
                  label=""
                />
              </SettingsField>
            </>
          )}

          {/* Поля для баннера коллекции */}
          {banner.type === 'collection' && (
            <>
              <SettingsField label="Текст кнопки">
                <input
                  type="text"
                  value={banner.buttonText}
                  onChange={(e) => updateBanner(index, { buttonText: e.target.value })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                />
              </SettingsField>

              <SettingsField label="Фоновое изображение (URL)">
                <input
                  type="url"
                  value={banner.backgroundImageUrl}
                  onChange={(e) => updateBanner(index, { backgroundImageUrl: e.target.value })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                />
              </SettingsField>

              <SettingsField label="Цвет текста">
                <ColorPicker
                  value={banner.textColor}
                  onChange={(color: string) => updateBanner(index, { textColor: color })}
                  label=""
                />
              </SettingsField>
            </>
          )}

          {/* Поля для баннера приложения */}
          {banner.type === 'app' && (
            <>
              <SettingsField label="Цвет иконки">
                <ColorPicker
                  value={banner.iconColor}
                  onChange={(color: string) => updateBanner(index, { iconColor: color })}
                  label=""
                />
              </SettingsField>

              <SettingsField label="Цвет фона">
                <ColorPicker
                  value={banner.backgroundColor}
                  onChange={(color: string) => updateBanner(index, { backgroundColor: color })}
                  label=""
                />
              </SettingsField>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Основные настройки */}
      <SettingsSection 
        theme="purple" 
        title="Hero Баннеры" 
        icon={<ViewColumnsIcon className="w-4 h-4" />}
      >
        <SettingsGroup title="Основные настройки" icon="📝" variant="content">
          <SettingsField label="Заголовок секции">
            <input
              type="text"
              value={data.sectionTitle}
              onChange={(e) => onUpdate({ sectionTitle: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </SettingsField>

          <SettingsField label="Текст бейджа">
            <input
              type="text"
              value={data.badgeText}
              onChange={(e) => onUpdate({ badgeText: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </SettingsField>

          <SettingsField label="Цвет бейджа">
            <ColorPicker
              value={data.badgeColor}
              onChange={(color: string) => onUpdate({ badgeColor: color })}
              label=""
            />
          </SettingsField>

          <SettingsField label="Высота блока (px)">
            <input
              type="number"
              value={data.height}
              onChange={(e) => onUpdate({ height: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min={300}
              max={600}
              step={10}
            />
          </SettingsField>

          <SettingsField label="Отступы (px)">
            <input
              type="number"
              value={data.spacing}
              onChange={(e) => onUpdate({ spacing: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min={8}
              max={32}
              step={4}
            />
          </SettingsField>
        </SettingsGroup>

        {/* Баннеры */}
        <SettingsGroup title="Баннеры" icon="🎯" variant="content">
          {data.banners.map((banner, index) => renderBannerSettings(banner, index))}
          
          {/* Кнопки добавления баннеров */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => addBanner('sale')}
              className="px-2 py-2 border-2 border-dashed border-red-300 rounded-lg text-red-600 hover:border-red-400 hover:text-red-700 transition-colors text-xs"
            >
              + Скидочный
            </button>
            <button
              onClick={() => addBanner('collection')}
              className="px-2 py-2 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 hover:border-blue-400 hover:text-blue-700 transition-colors text-xs"
            >
              + Коллекция
            </button>
            <button
              onClick={() => addBanner('app')}
              className="px-2 py-2 border-2 border-dashed border-green-300 rounded-lg text-green-600 hover:border-green-400 hover:text-green-700 transition-colors text-xs"
            >
              + Приложение
            </button>
          </div>
        </SettingsGroup>
      </SettingsSection>
      
      {/* Кнопки действий */}
      <div className="space-y-3">
        <button
          onClick={handleResetToDefaults}
          className="w-full px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
        >
          <ArrowPathIcon className="w-4 h-4" />
          Сбросить к исходному дизайну
        </button>
        
        <button
          onClick={() => console.log('Настройки сохранены:', data)}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
        >
          <CloudArrowUpIcon className="w-4 h-4" />
          Сохранить настройки
        </button>
        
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