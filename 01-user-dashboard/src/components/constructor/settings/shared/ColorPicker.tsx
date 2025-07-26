'use client'

import React from 'react'
import SettingsField from './SettingsField'

// Цветовые палитры
const COLOR_PALETTES = {
  primary: [
    { name: 'Индиго', value: '#6366f1' },
    { name: 'Синий', value: '#3b82f6' },
    { name: 'Голубой', value: '#06b6d4' },
    { name: 'Изумрудный', value: '#10b981' },
  ],
  secondary: [
    { name: 'Фиолетовый', value: '#8b5cf6' },
    { name: 'Розовый', value: '#ec4899' },
    { name: 'Красный', value: '#ef4444' },
    { name: 'Оранжевый', value: '#f59e0b' },
  ],
  neutral: [
    { name: 'Темно-серый', value: '#1f2937' },
    { name: 'Серый', value: '#6b7280' },
    { name: 'Черный', value: '#000000' },
    { name: 'Белый', value: '#ffffff' },
  ]
}

export interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
  label: string
  showTransparency?: boolean
  transparencyValue?: number
  onTransparencyChange?: (value: number) => void
  description?: string
}

export default function ColorPicker({ 
  value, 
  onChange, 
  label, 
  showTransparency = false,
  transparencyValue = 100,
  onTransparencyChange,
  description
}: ColorPickerProps) {
  const allColors = [...COLOR_PALETTES.primary, ...COLOR_PALETTES.secondary, ...COLOR_PALETTES.neutral]
  
  return (
    <SettingsField label={label} description={description}>
      <div className="grid grid-cols-6 gap-1">
        {allColors.map((color) => (
          <button
            key={color.value}
            type="button"
            onClick={() => onChange(color.value)}
            className={`w-8 h-8 rounded border-2 transition-all ${
              value === color.value ? 'border-gray-900 scale-110' : 'border-gray-300 hover:border-gray-400'
            }`}
            style={{ backgroundColor: color.value }}
            title={color.name}
          />
        ))}
      </div>
      {showTransparency && onTransparencyChange && (
        <div className="mt-2">
          <label className="block text-xs text-gray-500 mb-1">
            Прозрачность: {transparencyValue}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={transparencyValue}
            onChange={(e) => onTransparencyChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      )}
    </SettingsField>
  )
} 