'use client'

import React, { useState } from 'react'
import { InlineButton } from '../TelegramInlinePreview'

interface InlineSettingsProps {
  messageText: string
  buttons: InlineButton[]
  selectedItem: string | null
  buttonsPerRow?: number
  onMessageTextChange: (text: string) => void
  onButtonAdd: () => void
  onButtonUpdate: (buttonId: string, updates: Partial<InlineButton>) => void
  onButtonDelete: (buttonId: string) => void
  onButtonReorder: (fromIndex: number, toIndex: number) => void
  onButtonsPerRowChange?: (buttonsPerRow: number) => void
  onSave?: () => void
}

export default function InlineSettings({
  messageText,
  buttons,
  selectedItem,
  buttonsPerRow = 2,
  onMessageTextChange,
  onButtonAdd,
  onButtonUpdate,
  onButtonDelete,
  onButtonReorder,
  onButtonsPerRowChange,
  onSave
}: InlineSettingsProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      onButtonReorder(draggedIndex, dropIndex)
    }
    setDraggedIndex(null)
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* 📱 ЗАГОЛОВОК */}
      <div className="p-6 border-b border-gray-200/80 bg-gradient-to-b from-white to-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-blue-500/20">
            <span className="text-white text-lg">💬</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Инлайн настройки</h3>
            <p className="text-sm text-gray-500">Настройка приветствия и кнопок бота</p>
          </div>
        </div>
      </div>

      {/* 📝 КОНТЕНТ */}
      <div className="flex-1 overflow-y-auto">
        {/* ТЕКСТ СООБЩЕНИЯ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Текст приветствия
            </h4>
            {selectedItem === 'message' && (
              <div className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                Выбрано
              </div>
            )}
          </div>
          <div className="space-y-3">
            <textarea
              value={messageText}
              onChange={(e) => onMessageTextChange(e.target.value)}
              placeholder="Введите приветственное сообщение..."
              className="w-full h-24 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
            />
            <div className="text-xs text-gray-500">
              💡 Используйте \n для переноса строки
            </div>
          </div>
        </div>

        {/* НАСТРОЙКИ МАКЕТА */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Макет кнопок
            </h4>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-gray-700 min-w-0 flex-shrink-0">
                Кнопок в ряду:
              </label>
              <select
                value={buttonsPerRow}
                onChange={(e) => onButtonsPerRowChange?.(parseInt(e.target.value))}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm bg-white"
              >
                <option value={1}>1 кнопка в ряд</option>
                <option value={2}>2 кнопки в ряд</option>
                <option value={3}>3 кнопки в ряд</option>
              </select>
            </div>
            <div className="text-xs text-gray-500">
              💡 Выберите количество кнопок в одном ряду
            </div>
          </div>
        </div>

        {/* УПРАВЛЕНИЕ КНОПКАМИ */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Инлайн кнопки ({buttons.length})
            </h4>
            <button
              onClick={onButtonAdd}
              className="px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1"
            >
              <span className="text-lg leading-none">+</span>
              Добавить
            </button>
          </div>

          {/* СПИСОК КНОПОК */}
          <div className="space-y-3">
            {buttons.map((button, index) => (
              <div
                key={button.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
                className={`group p-4 border rounded-xl transition-all duration-200 cursor-move ${
                  selectedItem === button.id
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500/20'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                } ${draggedIndex === index ? 'opacity-50' : ''}`}
              >
                <div className="flex items-start gap-3">
                  {/* DRAG HANDLE */}
                  <div className="mt-1 text-gray-400 group-hover:text-gray-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
                    </svg>
                  </div>

                  {/* КОНТЕНТ КНОПКИ */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-700">
                        Кнопка {index + 1}
                      </span>
                      {selectedItem === button.id && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                          Активна
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Текст кнопки
                        </label>
                        <input
                          type="text"
                          value={button.text}
                          onChange={(e) => onButtonUpdate(button.id, { text: e.target.value })}
                          placeholder="Текст кнопки"
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Действие
                        </label>
                        <select
                          value={button.action}
                          onChange={(e) => onButtonUpdate(button.id, { action: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        >
                          <option value="webapp">Открыть WebApp</option>
                          <option value="contact">Связаться</option>
                          <option value="info">Информация</option>
                          <option value="promotions">Акции</option>
                          <option value="url">Внешняя ссылка</option>
                        </select>
                      </div>

                      {button.action === 'url' && (
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            URL ссылки
                          </label>
                          <input
                            type="url"
                            value={button.url || ''}
                            onChange={(e) => onButtonUpdate(button.id, { url: e.target.value })}
                            placeholder="https://example.com"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* КНОПКА УДАЛЕНИЯ */}
                  <button
                    onClick={() => onButtonDelete(button.id)}
                    className="mt-1 w-6 h-6 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex items-center justify-center"
                    title="Удалить кнопку"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            {buttons.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔘</span>
                </div>
                <p className="text-sm font-medium mb-1">Нет кнопок</p>
                <p className="text-xs">Добавьте первую инлайн кнопку</p>
              </div>
            )}
          </div>
        </div>

        {/* КНОПКА СОХРАНЕНИЯ */}
        {onSave && (
          <div className="p-6 border-t border-gray-100 bg-white">
            <button
              onClick={onSave}
              className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Сохранить настройки бота
            </button>
          </div>
        )}

        {/* ПОДСКАЗКИ */}
        <div className="p-6 border-t border-gray-100 bg-gray-50/50">
          <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
            <span className="text-blue-500">💡</span>
            Советы по настройке
          </h5>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
              <span>Кнопки отображаются по 2 в ряду для лучшего UX</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
              <span>Используйте эмодзи в тексте кнопок для привлекательности</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
              <span>Перетаскивайте кнопки для изменения порядка</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 