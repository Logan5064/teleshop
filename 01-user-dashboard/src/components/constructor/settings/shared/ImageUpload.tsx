'use client'

import React from 'react'
import SettingsField from './SettingsField'

export interface QuickSelectButton {
  label: string
  url: string
  theme: string
}

export interface ImageUploadProps {
  value: string
  onChange: (url: string) => void
  label: string
  placeholder?: string
  quickSelectButtons?: QuickSelectButton[]
  showPreview?: boolean
  description?: string
}

const DEFAULT_QUICK_SELECT = [
  { label: 'Магазин', url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400', theme: 'blue' },
  { label: 'Товары', url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400', theme: 'green' },
  { label: 'Технологии', url: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400', theme: 'purple' },
  { label: 'Одежда', url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400', theme: 'orange' },
  { label: 'Гаджеты', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', theme: 'red' },
  { label: 'Обувь', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', theme: 'indigo' },
]

const THEME_CLASSES = {
  blue: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
  green: 'bg-green-100 text-green-700 hover:bg-green-200',
  purple: 'bg-purple-100 text-purple-700 hover:bg-purple-200',
  orange: 'bg-orange-100 text-orange-700 hover:bg-orange-200',
  red: 'bg-red-100 text-red-700 hover:bg-red-200',
  indigo: 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200',
}

export default function ImageUpload({
  value,
  onChange,
  label,
  placeholder = "https://example.com/image.jpg",
  quickSelectButtons = DEFAULT_QUICK_SELECT,
  showPreview = true,
  description
}: ImageUploadProps) {
  return (
    <SettingsField label={label} description={description}>
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        placeholder={placeholder}
      />
      
      {quickSelectButtons.length > 0 && (
        <div className="mt-1 flex gap-1 flex-wrap">
          {quickSelectButtons.map((button, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onChange(button.url)}
              className={`text-xs px-2 py-1 rounded ${THEME_CLASSES[button.theme as keyof typeof THEME_CLASSES] || 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              {button.label}
            </button>
          ))}
        </div>
      )}
      
      {showPreview && value && (
        <div className="mt-2">
          <img
            src={value}
            alt="Превью"
            className="w-full h-20 object-cover rounded border"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        </div>
      )}
    </SettingsField>
  )
} 