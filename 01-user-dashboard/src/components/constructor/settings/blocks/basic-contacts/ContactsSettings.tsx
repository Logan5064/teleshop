'use client'

import React from 'react'
import { SettingsSection, SettingsGroup, SettingsField, ColorPicker } from '../../shared'
import { getBlockDefaults } from '@/lib/constructor/blockDefaults'
import { ArrowPathIcon, TrashIcon } from '@heroicons/react/24/outline'

// Типы данных для блока контактов
export interface ContactsData {
  title: string
  phone: string
  email: string
  address: string
  workingHours: string
  primaryColor: string
  secondaryColor: string
  showTitle: boolean
  showPhone: boolean
  showEmail: boolean
  showAddress: boolean
  showWorkingHours: boolean
}

export interface ContactsSettingsProps {
  data: ContactsData
  onUpdate: (newData: Partial<ContactsData>) => void
  onDelete?: () => void
}

export default function ContactsSettings({ 
  data, 
  onUpdate, 
  onDelete 
}: ContactsSettingsProps) {
  
  const handleResetToDefaults = () => {
    const defaults = getBlockDefaults('basic-contacts')
    onUpdate(defaults)
  }

  return (
    <div className="space-y-6">
      {/* Основные настройки */}
      <SettingsSection title="📝 Основные настройки">
        <SettingsGroup title="Тексты" variant="content">
          <SettingsField 
            label="Заголовок"
            description="Основной заголовок блока"
          >
            <input
              type="text"
              value={data.title || ''}
              onChange={(e) => onUpdate({ title: e.target.value })}
              placeholder="Контакты"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </SettingsField>

          <SettingsField 
            label="Телефон"
            description="Номер телефона для связи"
          >
            <input
              type="tel"
              value={data.phone || ''}
              onChange={(e) => onUpdate({ phone: e.target.value })}
              placeholder="+7 (999) 123-45-67"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </SettingsField>

          <SettingsField 
            label="Email"
            description="Электронная почта"
          >
            <input
              type="email"
              value={data.email || ''}
              onChange={(e) => onUpdate({ email: e.target.value })}
              placeholder="info@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </SettingsField>

          <SettingsField 
            label="Адрес"
            description="Физический адрес"
          >
            <textarea
              value={data.address || ''}
              onChange={(e) => onUpdate({ address: e.target.value })}
              placeholder="г. Москва, ул. Примерная, д. 123"
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </SettingsField>

          <SettingsField 
            label="Время работы"
            description="График работы"
          >
            <input
              type="text"
              value={data.workingHours || ''}
              onChange={(e) => onUpdate({ workingHours: e.target.value })}
              placeholder="Пн-Пт: 9:00-18:00"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </SettingsField>
        </SettingsGroup>
      </SettingsSection>

      {/* Отображение элементов */}
      <SettingsSection title="👁️ Отображение">
        <SettingsGroup title="Видимость элементов" variant="appearance">
          <SettingsField 
            label="Показать заголовок"
            description="Отображать заголовок блока"
          >
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={data.showTitle || false}
                onChange={(e) => onUpdate({ showTitle: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {data.showTitle ? 'Показать' : 'Скрыть'}
              </span>
            </label>
          </SettingsField>

          <SettingsField 
            label="Показать телефон"
            description="Отображать номер телефона"
          >
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={data.showPhone || false}
                onChange={(e) => onUpdate({ showPhone: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {data.showPhone ? 'Показать' : 'Скрыть'}
              </span>
            </label>
          </SettingsField>

          <SettingsField 
            label="Показать email"
            description="Отображать электронную почту"
          >
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={data.showEmail || false}
                onChange={(e) => onUpdate({ showEmail: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {data.showEmail ? 'Показать' : 'Скрыть'}
              </span>
            </label>
          </SettingsField>

          <SettingsField 
            label="Показать адрес"
            description="Отображать физический адрес"
          >
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={data.showAddress || false}
                onChange={(e) => onUpdate({ showAddress: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {data.showAddress ? 'Показать' : 'Скрыть'}
              </span>
            </label>
          </SettingsField>

          <SettingsField 
            label="Показать время работы"
            description="Отображать график работы"
          >
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={data.showWorkingHours || false}
                onChange={(e) => onUpdate({ showWorkingHours: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {data.showWorkingHours ? 'Показать' : 'Скрыть'}
              </span>
            </label>
          </SettingsField>
        </SettingsGroup>
      </SettingsSection>

      {/* Цветовая схема */}
      <SettingsSection title="🎨 Цвета">
        <SettingsGroup title="Градиент" variant="appearance">
          <SettingsField 
            label="Основной цвет"
            description="Цвет градиента слева"
          >
            <ColorPicker
              label="Основной цвет"
              value={data.primaryColor || '#3B82F6'}
              onChange={(color) => onUpdate({ primaryColor: color })}
            />
          </SettingsField>

          <SettingsField 
            label="Второй цвет"
            description="Цвет градиента справа"
          >
            <ColorPicker
              label="Второй цвет"
              value={data.secondaryColor || '#60A5FA'}
              onChange={(color) => onUpdate({ secondaryColor: color })}
            />
          </SettingsField>
        </SettingsGroup>
      </SettingsSection>

      {/* Действия */}
      <SettingsSection title="⚙️ Действия">
        <SettingsGroup title="Управление" variant="default">
          <div className="flex gap-2">
            <button
              onClick={handleResetToDefaults}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <ArrowPathIcon className="w-4 h-4" />
              Сбросить
            </button>
            
            {onDelete && (
              <button
                onClick={onDelete}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
              >
                <TrashIcon className="w-4 h-4" />
                Удалить
              </button>
            )}
          </div>
        </SettingsGroup>
      </SettingsSection>
    </div>
  )
} 