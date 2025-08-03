'use client'

import React, { useState } from 'react'
import { AVAILABLE_MENU_ITEMS, MENU_DESIGN_TYPES } from '../pages/menu/types'

// UI компоненты
interface ToggleFieldProps {
  label: string
  value: boolean
  onChange: (value: boolean) => void
  description?: string
}

const ToggleField: React.FC<ToggleFieldProps> = ({ label, value, onChange, description }) => (
  <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
    <div className="flex-1">
      <label className="block text-sm font-medium text-gray-900 mb-1">{label}</label>
      {description && <p className="text-xs text-gray-500">{description}</p>}
    </div>
    <button
      onClick={() => onChange(!value)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
        value ? 'bg-indigo-600' : 'bg-gray-200'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          value ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
)

interface SelectFieldProps {
  label: string
  value: string
  options: Array<{ value: string; label: string; description?: string; icon?: string }>
  onChange: (value: string) => void
}

const SelectField: React.FC<SelectFieldProps> = ({ label, value, options, onChange }) => (
  <div className="space-y-3">
    <label className="block text-sm font-medium text-gray-900">{label}</label>
    <div className="grid grid-cols-1 gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`p-3 rounded-lg border text-left transition-all ${
            value === option.value
              ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
              : 'border-gray-200 bg-white text-gray-900 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center gap-3">
            {option.icon && <span className="text-lg">{option.icon}</span>}
            <div className="flex-1">
              <div className="font-medium">{option.label}</div>
              {option.description && (
                <div className="text-xs text-gray-500 mt-1">{option.description}</div>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  </div>
)

interface ColorFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
}

const ColorField: React.FC<ColorFieldProps> = ({ label, value, onChange }) => (
  <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
    <label className="block text-sm font-medium text-gray-900">{label}</label>
    <div className="flex items-center gap-3">
      <div 
        className="w-8 h-8 rounded border border-gray-300"
        style={{ backgroundColor: value }}
      />
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded border-0 cursor-pointer"
      />
    </div>
  </div>
)

interface MenuSettingsComponentProps {
  enabled: boolean
  type: 'floating-modern' | 'fullwidth-wave'
  items: any[]
  primaryColor: string
  backgroundColor: string
  waveColor?: string
  glowColor?: string
  shadowColor?: string
  animation: boolean
  onEnabledChange?: (enabled: boolean) => void
  onTypeChange?: (type: string) => void
  onItemsChange?: (items: any[]) => void
  onPrimaryColorChange?: (color: string) => void
  onBackgroundColorChange?: (color: string) => void
  onWaveColorChange?: (color: string) => void
  onGlowColorChange?: (color: string) => void
  onShadowColorChange?: (color: string) => void
  onAnimationChange?: (animation: boolean) => void
}

export default function MenuSettingsComponent({
  enabled,
  type,
  items,
  primaryColor,
  backgroundColor,
  waveColor,
  glowColor,
  shadowColor,
  animation,
  onEnabledChange,
  onTypeChange,
  onItemsChange,
  onPrimaryColorChange,
  onBackgroundColorChange,
  onWaveColorChange,
  onGlowColorChange,
  onShadowColorChange,
  onAnimationChange
}: MenuSettingsComponentProps) {
  const [selectedItems, setSelectedItems] = useState(
    items.length > 0 ? items : AVAILABLE_MENU_ITEMS.slice(0, 4)
  )

  const handleItemToggle = (itemId: string) => {
    const item = AVAILABLE_MENU_ITEMS.find(i => i.id === itemId)
    if (!item) return

    const isSelected = selectedItems.some(i => i.id === itemId)
    let newItems: typeof selectedItems
    
    if (isSelected) {
      newItems = selectedItems.filter(i => i.id !== itemId)
    } else {
      newItems = [...selectedItems, item]
    }
    
    setSelectedItems(newItems)
    onItemsChange?.(newItems)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg p-4 border border-violet-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">📱 Настройки меню</h3>
        <p className="text-sm text-gray-600">
          Настройте навигационное меню для вашего Telegram-магазина
        </p>
      </div>

      {/* Включение/выключение меню */}
      <ToggleField
        label="Показывать меню"
        description="Отображать липкое меню навигации внизу экрана"
        value={enabled}
        onChange={onEnabledChange || (() => {})}
      />

      {enabled && (
        <>
          {/* Выбор типа дизайна */}
          <SelectField
            label="Дизайн меню"
            value={type}
            options={MENU_DESIGN_TYPES.map(menuType => ({
              value: menuType.value,
              label: menuType.label,
              description: menuType.description,
              icon: menuType.icon
            }))}
            onChange={(value) => onTypeChange?.(value)}
          />

          {/* Пункты меню */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-900">Пункты меню</label>
            <div className="grid grid-cols-1 gap-2">
              {AVAILABLE_MENU_ITEMS.map((item) => {
                const isSelected = selectedItems.some(i => i.id === item.id)
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemToggle(item.id)}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                        : 'border-gray-200 bg-white text-gray-900 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{item.icon}</span>
                      <div className="flex-1">
                        <div className="font-medium">{item.title}</div>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
            <p className="text-xs text-gray-500">
              Выберите пункты меню, которые будут отображаться. Порядок можно будет настроить позже.
            </p>
          </div>

          {/* Цветовые настройки */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-900">🎨 Цветовая схема</h4>
            
            <ColorField
              label="Основной цвет"
              value={primaryColor}
              onChange={onPrimaryColorChange || (() => {})}
            />
            
            <ColorField
              label="Цвет фона"
              value={backgroundColor}
              onChange={onBackgroundColorChange || (() => {})}
            />

            {/* Дополнительные цвета в зависимости от типа */}
            {type === 'wave-menu' && (
              <ColorField
                label="Цвет волн"
                value={waveColor || primaryColor}
                onChange={onWaveColorChange || (() => {})}
              />
            )}
            
            {type === 'glow-menu' && (
              <ColorField
                label="Цвет свечения"
                value={glowColor || primaryColor}
                onChange={onGlowColorChange || (() => {})}
              />
            )}
            
            {type === 'shadow-menu' && (
              <ColorField
                label="Цвет тени"
                value={shadowColor || '#000000'}
                onChange={onShadowColorChange || (() => {})}
              />
            )}
          </div>

          {/* Анимация */}
          {(['wave-menu', 'animated-menu', 'glow-menu'].includes(type)) && (
            <ToggleField
              label="Анимация"
              description="Включить анимационные эффекты в меню"
              value={animation}
              onChange={onAnimationChange || (() => {})}
            />
          )}

          {/* Предварительный просмотр */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <h4 className="text-sm font-medium text-gray-900 mb-2">👀 Предварительный просмотр</h4>
            <p className="text-xs text-gray-500">
              Меню будет отображаться внизу экрана с выбранными настройками. 
              Переключитесь на вкладку "Меню" для полного просмотра.
            </p>
          </div>
        </>
      )}
    </div>
  )
}