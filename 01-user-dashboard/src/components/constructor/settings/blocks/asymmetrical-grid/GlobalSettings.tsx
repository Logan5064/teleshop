'use client'

import React from 'react'
import { SettingsSection, SettingsField, FontSettings, ColorPicker } from '../../shared'
import { AsymmetricalGridBlockData } from '../../../blocks/flutter-widgets/asymmetrical-grid/types'

export interface GlobalSettingsProps {
  data: AsymmetricalGridBlockData
  onUpdate: (newData: Partial<AsymmetricalGridBlockData>) => void
}

export default function GlobalSettings({ data, onUpdate }: GlobalSettingsProps) {
  return (
    <SettingsSection 
      theme="gray" 
      title="Глобальные настройки" 
      icon={
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      }
    >
      <div className="space-y-4">
        <SettingsField label="Заголовок секции">
          <input
            type="text"
            value={data.sectionTitle}
            onChange={(e) => onUpdate({ sectionTitle: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Заголовок секции"
          />
        </SettingsField>
        
        <SettingsField label="Бейдж секции">
          <input
            type="text"
            value={data.sectionBadge || ''}
            onChange={(e) => onUpdate({ sectionBadge: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Текст бейджа"
          />
        </SettingsField>
        
        {data.sectionBadge && (
          <ColorPicker
            value={data.sectionBadgeColor || '#B2EBF2'}
            onChange={(color: string) => onUpdate({ sectionBadgeColor: color })}
            label="Цвет фона бейджа секции"
            showTransparency={true}
            transparencyValue={data.sectionBadgeOpacity || 100}
            onTransparencyChange={(opacity: number) => onUpdate({ sectionBadgeOpacity: opacity })}
          />
        )}
        
        <SettingsField label="Высота блока (px)">
          <input
            type="number"
            value={data.height}
            onChange={(e) => onUpdate({ height: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            min={200}
            max={500}
            step={10}
          />
        </SettingsField>

        <div className="pt-4 border-t border-gray-200">
          <FontSettings
            title="Шрифты для всего блока"
            fontFamily={data.globalFontFamily}
            fontSize={data.globalFontSize}
            fontWeight={data.globalFontWeight}
            fontColor={data.globalFontColor}
            onFontFamilyChange={(family: string) => onUpdate({ globalFontFamily: family })}
            onFontSizeChange={(size: number) => onUpdate({ globalFontSize: size })}
            onFontWeightChange={(weight: string) => onUpdate({ globalFontWeight: weight })}
            onFontColorChange={(color: string) => onUpdate({ globalFontColor: color })}
          />
        </div>
      </div>
    </SettingsSection>
  )
} 