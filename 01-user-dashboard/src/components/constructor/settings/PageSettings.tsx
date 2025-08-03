'use client'

import React from 'react'
import { ConstructorIcon } from '../icons'

interface PageSettingsProps {
  // Настройки фона страницы
  backgroundEnabled?: boolean
  backgroundType?: 'solid' | 'gradient'
  backgroundColor?: string
  gradientColors?: string[]
  gradientDirection?: 'horizontal' | 'vertical' | 'diagonal'
  backgroundOpacity?: number
  
  // Колбэки для изменения настроек
  onBackgroundEnabledChange?: (enabled: boolean) => void
  onBackgroundTypeChange?: (type: 'solid' | 'gradient') => void
  onBackgroundColorChange?: (color: string) => void
  onGradientColorsChange?: (colors: string[]) => void
  onGradientDirectionChange?: (direction: 'horizontal' | 'vertical' | 'diagonal') => void
  onBackgroundOpacityChange?: (opacity: number) => void
}

export default function PageSettings({
  backgroundEnabled = false,
  backgroundType = 'solid',
  backgroundColor = '#ffffff',
  gradientColors = ['#6366f1', '#8b5cf6'],
  gradientDirection = 'diagonal',
  backgroundOpacity = 100,
  onBackgroundEnabledChange,
  onBackgroundTypeChange,
  onBackgroundColorChange,
  onGradientColorsChange,
  onGradientDirectionChange,
  onBackgroundOpacityChange
}: PageSettingsProps) {

  return (
    <div className="space-y-6">
      {/* 🎨 ЗАГОЛОВОК РАЗДЕЛА */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <div className="w-10 h-10 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg">
          <ConstructorIcon name="settings" className="text-white" size="sm" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">Настройки страницы</h2>
          <p className="text-sm text-gray-600">Фон и общие параметры дизайна</p>
        </div>
      </div>

      {/* 🖼️ НАСТРОЙКИ ФОНА */}
      <div className="space-y-4">
        <h3 className="text-md font-semibold text-gray-800 flex items-center gap-2">
          <ConstructorIcon name="settings" size="sm" className="text-gray-600" />
          Фон страницы
        </h3>

        {/* Включить/выключить фон */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <label className="text-sm font-medium text-gray-700">Кастомный фон</label>
            <p className="text-xs text-gray-500">Включить настройку фона страницы</p>
          </div>
          <label className="relative inline-flex cursor-pointer">
            <input
              type="checkbox"
              checked={backgroundEnabled}
              onChange={(e) => onBackgroundEnabledChange?.(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {backgroundEnabled && (
          <>
            {/* Тип фона */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Тип фона</label>
              <div className="flex gap-2">
                <button
                  onClick={() => onBackgroundTypeChange?.('solid')}
                  className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                    backgroundType === 'solid'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <div className="text-sm font-medium">Сплошной</div>
                  <div className="text-xs">Один цвет</div>
                </button>
                <button
                  onClick={() => onBackgroundTypeChange?.('gradient')}
                  className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                    backgroundType === 'gradient'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <div className="text-sm font-medium">Градиент</div>
                  <div className="text-xs">Переход цветов</div>
                </button>
              </div>
            </div>

            {/* Настройки сплошного фона */}
            {backgroundType === 'solid' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Цвет фона</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => onBackgroundColorChange?.(e.target.value)}
                    className="w-12 h-12 rounded-lg border-2 border-gray-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={backgroundColor}
                    onChange={(e) => onBackgroundColorChange?.(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                    placeholder="#ffffff"
                  />
                </div>
              </div>
            )}

            {/* Настройки градиента */}
            {backgroundType === 'gradient' && (
              <div className="space-y-4">
                {/* Цвета градиента */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Цвета градиента</label>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="text-xs text-gray-500">Цвет 1</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={gradientColors[0]}
                          onChange={(e) => {
                            const newColors = [...gradientColors]
                            newColors[0] = e.target.value
                            onGradientColorsChange?.(newColors)
                          }}
                          className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={gradientColors[0]}
                          onChange={(e) => {
                            const newColors = [...gradientColors]
                            newColors[0] = e.target.value
                            onGradientColorsChange?.(newColors)
                          }}
                          className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs font-mono"
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-gray-500">Цвет 2</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={gradientColors[1]}
                          onChange={(e) => {
                            const newColors = [...gradientColors]
                            newColors[1] = e.target.value
                            onGradientColorsChange?.(newColors)
                          }}
                          className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={gradientColors[1]}
                          onChange={(e) => {
                            const newColors = [...gradientColors]
                            newColors[1] = e.target.value
                            onGradientColorsChange?.(newColors)
                          }}
                          className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Направление градиента */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Направление</label>
                  <div className="flex gap-2">
                    {[
                      { value: 'horizontal', label: '→', title: 'Горизонтально' },
                      { value: 'vertical', label: '↓', title: 'Вертикально' },
                      { value: 'diagonal', label: '↘', title: 'По диагонали' }
                    ].map((dir) => (
                      <button
                        key={dir.value}
                        onClick={() => onGradientDirectionChange?.(dir.value as any)}
                        className={`flex-1 p-3 rounded-lg border-2 transition-all text-2xl ${
                          gradientDirection === dir.value
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                        }`}
                        title={dir.title}
                      >
                        {dir.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Прозрачность */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Прозрачность: {backgroundOpacity}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={backgroundOpacity}
                onChange={(e) => onBackgroundOpacityChange?.(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* Превью фона */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Превью</label>
              <div 
                className="w-full h-20 rounded-lg border-2 border-gray-200"
                style={{
                  background: backgroundType === 'solid' 
                    ? backgroundColor
                    : `linear-gradient(${
                        gradientDirection === 'horizontal' ? 'to right' :
                        gradientDirection === 'vertical' ? 'to bottom' :
                        'to bottom right'
                      }, ${gradientColors[0]}, ${gradientColors[1]})`,
                  opacity: backgroundOpacity / 100
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}