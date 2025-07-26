'use client'

import React from 'react'
import { GlobalBackgroundSettings as GlobalBackgroundSettingsType } from '@/types/constructor'
import SettingsSection from '../shared/SettingsSection'
import SettingsGroup from '../shared/SettingsGroup'
import SettingsField from '../shared/SettingsField'
import ColorPicker from '../shared/ColorPicker'
import ImageUpload from '../shared/ImageUpload'
import TransparencySlider from '../shared/TransparencySlider'
import { PaintBrushIcon, PhotoIcon, SparklesIcon, EyeIcon } from '@heroicons/react/24/outline'

interface GlobalBackgroundSettingsProps {
  globalBackground: GlobalBackgroundSettingsType
  onUpdate: (settings: GlobalBackgroundSettingsType) => void
}

export default function GlobalBackgroundSettings({ 
  globalBackground, 
  onUpdate 
}: GlobalBackgroundSettingsProps) {
  
  const updateSetting = (updates: Partial<GlobalBackgroundSettingsType>) => {
    onUpdate({
      ...globalBackground,
      ...updates
    })
  }

  const renderGradientSettings = () => (
    <SettingsGroup title="Градиент" icon="🌈" variant="appearance">
      <div className="space-y-3">
        <SettingsField label="Направление градиента">
          <select
            value={globalBackground.gradientDirection || 'diagonal'}
            onChange={(e) => updateSetting({ gradientDirection: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            <option value="horizontal">Горизонтальный</option>
            <option value="vertical">Вертикальный</option>
            <option value="diagonal">Диагональный</option>
            <option value="radial">Радиальный</option>
          </select>
        </SettingsField>

        <div className="grid grid-cols-2 gap-3">
          <ColorPicker
            value={globalBackground.gradientColors?.[0] || '#0f0f23'}
            onChange={(color) => updateSetting({ 
              gradientColors: [color, globalBackground.gradientColors?.[1] || '#1a1a2e'] 
            })}
            label="Цвет 1"
          />
          <ColorPicker
            value={globalBackground.gradientColors?.[1] || '#1a1a2e'}
            onChange={(color) => updateSetting({ 
              gradientColors: [globalBackground.gradientColors?.[0] || '#0f0f23', color] 
            })}
            label="Цвет 2"
          />
        </div>

        <ColorPicker
          value={globalBackground.gradientColors?.[2] || '#16213e'}
          onChange={(color) => updateSetting({ 
            gradientColors: [
              globalBackground.gradientColors?.[0] || '#0f0f23',
              globalBackground.gradientColors?.[1] || '#1a1a2e',
              color
            ] 
          })}
          label="Цвет 3 (опционально)"
        />

        <TransparencySlider
          value={globalBackground.gradientOpacity || 100}
          onChange={(opacity) => updateSetting({ gradientOpacity: opacity })}
          label="Прозрачность градиента"
        />
      </div>
    </SettingsGroup>
  )

  const renderImageSettings = () => (
    <SettingsGroup title="Изображение" icon="🖼️" variant="content">
      <div className="space-y-3">
        <ImageUpload
          value={globalBackground.imageUrl || ''}
          onChange={(url) => updateSetting({ imageUrl: url })}
          label="URL изображения"
          quickSelectButtons={[
            { label: 'Звездное небо', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920', theme: 'purple' },
            { label: 'Градиент', url: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?w=1920', theme: 'blue' },
            { label: 'Абстракция', url: 'https://images.unsplash.com/photo-1557683304-673a23048d34?w=1920', theme: 'orange' },
            { label: 'Минимализм', url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1920', theme: 'green' },
          ]}
        />

        <SettingsField label="Размер изображения">
          <select
            value={globalBackground.imageSize || 'cover'}
            onChange={(e) => updateSetting({ imageSize: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            <option value="cover">Заполнить экран</option>
            <option value="contain">Вместить полностью</option>
            <option value="stretch">Растянуть</option>
            <option value="repeat">Повторить</option>
          </select>
        </SettingsField>

        <SettingsField label="Позиция изображения">
          <select
            value={globalBackground.imagePosition || 'center'}
            onChange={(e) => updateSetting({ imagePosition: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            <option value="center">По центру</option>
            <option value="top">Сверху</option>
            <option value="bottom">Снизу</option>
            <option value="left">Слева</option>
            <option value="right">Справа</option>
          </select>
        </SettingsField>

        <TransparencySlider
          value={globalBackground.imageOpacity || 100}
          onChange={(opacity) => updateSetting({ imageOpacity: opacity })}
          label="Прозрачность изображения"
        />
      </div>
    </SettingsGroup>
  )

  const renderSolidSettings = () => (
    <SettingsGroup title="Сплошной цвет" icon="🎨" variant="appearance">
      <div className="space-y-3">
        <ColorPicker
          value={globalBackground.backgroundColor || '#1a1a2e'}
          onChange={(color) => updateSetting({ backgroundColor: color })}
          label="Цвет фона"
        />

        <TransparencySlider
          value={globalBackground.backgroundOpacity || 100}
          onChange={(opacity) => updateSetting({ backgroundOpacity: opacity })}
          label="Прозрачность"
        />
      </div>
    </SettingsGroup>
  )

  const renderPatternSettings = () => (
    <SettingsGroup title="Паттерн" icon="⚡" variant="layout">
      <div className="space-y-3">
        <SettingsField label="Тип паттерна">
          <select
            value={globalBackground.patternType || 'stars'}
            onChange={(e) => updateSetting({ patternType: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            <option value="stars">Звезды</option>
            <option value="dots">Точки</option>
            <option value="lines">Линии</option>
            <option value="grid">Сетка</option>
            <option value="waves">Волны</option>
            <option value="noise">Шум</option>
          </select>
        </SettingsField>

        <ColorPicker
          value={globalBackground.patternColor || '#6b7280'}
          onChange={(color) => updateSetting({ patternColor: color })}
          label="Цвет паттерна"
        />

        <SettingsField label="Размер паттерна">
          <select
            value={globalBackground.patternSize || 'medium'}
            onChange={(e) => updateSetting({ patternSize: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            <option value="small">Маленький</option>
            <option value="medium">Средний</option>
            <option value="large">Большой</option>
          </select>
        </SettingsField>

        <TransparencySlider
          value={globalBackground.patternOpacity || 50}
          onChange={(opacity) => updateSetting({ patternOpacity: opacity })}
          label="Прозрачность паттерна"
        />
      </div>
    </SettingsGroup>
  )

  const renderEffectsSettings = () => (
    <SettingsGroup title="Эффекты" icon="✨" variant="effects">
      <div className="space-y-3">
        <SettingsField label="Размытие">
          <input
            type="range"
            min="0"
            max="20"
            value={globalBackground.overlayBlur || 0}
            onChange={(e) => updateSetting({ overlayBlur: Number(e.target.value) })}
            className="w-full"
          />
          <span className="text-xs text-gray-500">{globalBackground.overlayBlur || 0}px</span>
        </SettingsField>

        <SettingsField label="Шум">
          <input
            type="range"
            min="0"
            max="100"
            value={globalBackground.overlayNoise || 0}
            onChange={(e) => updateSetting({ overlayNoise: Number(e.target.value) })}
            className="w-full"
          />
          <span className="text-xs text-gray-500">{globalBackground.overlayNoise || 0}%</span>
        </SettingsField>

        <SettingsField label="Виньетка">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={globalBackground.overlayVignette || false}
              onChange={(e) => updateSetting({ overlayVignette: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm">Включить виньетку</span>
          </label>
        </SettingsField>

        {globalBackground.overlayVignette && (
          <TransparencySlider
            value={globalBackground.vignetteOpacity || 30}
            onChange={(opacity) => updateSetting({ vignetteOpacity: opacity })}
            label="Интенсивность виньетки"
          />
        )}
      </div>
    </SettingsGroup>
  )

  const renderAnimationSettings = () => (
    <SettingsGroup title="Анимация" icon="🎬" variant="animation">
      <div className="space-y-3">
        <SettingsField label="Анимация">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={globalBackground.animationEnabled || false}
              onChange={(e) => updateSetting({ animationEnabled: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm">Включить анимацию</span>
          </label>
        </SettingsField>

        {globalBackground.animationEnabled && (
          <>
            <SettingsField label="Тип анимации">
              <select
                value={globalBackground.animationType || 'float'}
                onChange={(e) => updateSetting({ animationType: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="float">Плавание</option>
                <option value="wave">Волна</option>
                <option value="rotate">Вращение</option>
                <option value="pulse">Пульсация</option>
                <option value="parallax">Параллакс</option>
              </select>
            </SettingsField>

            <SettingsField label="Скорость анимации">
              <select
                value={globalBackground.animationSpeed || 'medium'}
                onChange={(e) => updateSetting({ animationSpeed: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="slow">Медленно</option>
                <option value="medium">Средне</option>
                <option value="fast">Быстро</option>
              </select>
            </SettingsField>
          </>
        )}
      </div>
    </SettingsGroup>
  )

  return (
    <div className="space-y-6">
      {/* Основные настройки */}
      <SettingsSection 
        title="Основные настройки" 
        icon={<PaintBrushIcon className="w-4 h-4" />}
        theme="purple"
      >
        <SettingsField label="Включить глобальный фон">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={globalBackground.enabled}
              onChange={(e) => updateSetting({ enabled: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm">Фон включен</span>
          </label>
        </SettingsField>

        {globalBackground.enabled && (
          <SettingsField label="Тип фона">
            <select
              value={globalBackground.backgroundType}
              onChange={(e) => updateSetting({ backgroundType: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="gradient">Градиент</option>
              <option value="image">Изображение</option>
              <option value="solid">Сплошной цвет</option>
              <option value="pattern">Паттерн</option>
            </select>
          </SettingsField>
        )}
      </SettingsSection>

      {/* Настройки в зависимости от типа фона */}
      {globalBackground.enabled && (
        <>
          {globalBackground.backgroundType === 'gradient' && renderGradientSettings()}
          {globalBackground.backgroundType === 'image' && renderImageSettings()}
          {globalBackground.backgroundType === 'solid' && renderSolidSettings()}
          {globalBackground.backgroundType === 'pattern' && renderPatternSettings()}
          
          {/* Эффекты и анимация для всех типов */}
          {renderEffectsSettings()}
          {renderAnimationSettings()}
        </>
      )}
    </div>
  )
} 