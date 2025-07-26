'use client'

import React from 'react'
import SettingsField from './SettingsField'
import ColorPicker from './ColorPicker'

// Семейства шрифтов
const FONT_FAMILIES = [
  { name: 'System', value: 'system-ui, -apple-system, sans-serif' },
  { name: 'Inter', value: 'Inter, sans-serif' },
  { name: 'Roboto', value: 'Roboto, sans-serif' },
  { name: 'Open Sans', value: '"Open Sans", sans-serif' },
  { name: 'Lato', value: 'Lato, sans-serif' },
  { name: 'Montserrat', value: 'Montserrat, sans-serif' },
  { name: 'Georgia', value: 'Georgia, serif' },
  { name: 'Times', value: '"Times New Roman", serif' },
]

export interface FontSettingsProps {
  fontFamily?: string
  fontSize?: number
  fontWeight?: string
  fontColor?: string
  onFontFamilyChange: (family: string) => void
  onFontSizeChange: (size: number) => void
  onFontWeightChange: (weight: string) => void
  onFontColorChange: (color: string) => void
  title?: string
}

export default function FontSettings({
  fontFamily,
  fontSize,
  fontWeight,
  fontColor,
  onFontFamilyChange,
  onFontSizeChange,
  onFontWeightChange,
  onFontColorChange,
  title = "Настройки шрифта"
}: FontSettingsProps) {
  return (
    <div className="space-y-3">
      <h5 className="font-medium text-gray-700 text-sm">{title}</h5>
      
      <div className="grid grid-cols-2 gap-3">
        <SettingsField label="Семейство">
          <select
            value={fontFamily || FONT_FAMILIES[0].value}
            onChange={(e) => onFontFamilyChange(e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
          >
            {FONT_FAMILIES.map((font) => (
              <option key={font.value} value={font.value}>
                {font.name}
              </option>
            ))}
          </select>
        </SettingsField>
        
        <SettingsField label="Размер">
          <input
            type="number"
            value={fontSize || 16}
            onChange={(e) => onFontSizeChange(Number(e.target.value))}
            className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
            min="10"
            max="48"
          />
        </SettingsField>
      </div>
      
      <SettingsField label="Толщина">
        <select
          value={fontWeight || 'normal'}
          onChange={(e) => onFontWeightChange(e.target.value)}
          className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
        >
          <option value="300">Светлый</option>
          <option value="normal">Обычный</option>
          <option value="500">Средний</option>
          <option value="600">Полужирный</option>
          <option value="bold">Жирный</option>
          <option value="800">Очень жирный</option>
        </select>
      </SettingsField>
      
      <ColorPicker
        value={fontColor || '#000000'}
        onChange={onFontColorChange}
        label="Цвет текста"
      />
    </div>
  )
} 