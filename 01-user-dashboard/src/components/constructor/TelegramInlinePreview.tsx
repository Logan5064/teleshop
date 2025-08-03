'use client'

import React from 'react'
import TelegramHeader from './TelegramHeader'

export interface InlineButton {
  id: string
  text: string
  action?: string
  url?: string
  callback_data?: string
}

interface TelegramInlinePreviewProps {
  messageText: string
  buttons: InlineButton[]
  botName?: string // Добавляем название бота для шапки
  buttonsPerRow?: number // Количество кнопок в ряд
}

export default function TelegramInlinePreview({
  messageText,
  buttons,
  botName,
  buttonsPerRow = 2
}: TelegramInlinePreviewProps) {
  // Группируем кнопки согласно настройке buttonsPerRow
  const buttonRows: InlineButton[][] = []
  for (let i = 0; i < buttons.length; i += buttonsPerRow) {
    buttonRows.push(buttons.slice(i, i + buttonsPerRow))
  }

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-slate-100 to-slate-200">
      {/* Telegram шапка */}
      <TelegramHeader botName={botName} />

      {/* 💬 CHAT AREA */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col justify-end">
        <div className="space-y-4">
          <div className="flex justify-end">
            {/* Сообщение пользователя */}
            <div className="bg-blue-500 text-white px-4 py-2 rounded-2xl rounded-br-md max-w-xs">
              <div className="text-sm">/start</div>
            </div>
          </div>

          {/* Ответ бота */}
          <div className="flex justify-start">
            <div className="space-y-2 max-w-sm">
              {/* Текст сообщения */}
              <div className="bg-white rounded-2xl rounded-bl-md shadow-sm border border-gray-100">
                <div className="p-4">
                  <div className="text-sm text-gray-800 whitespace-pre-wrap">
                    {messageText || 'Добро пожаловать! 👋\n\nВыберите действие:'}
                  </div>
                </div>
                {/* Время сообщения */}
                <div className="px-4 pb-2">
                  <div className="text-xs text-gray-400 text-right">10:58</div>
                </div>
              </div>

              {/* Инлайн кнопки как отдельные элементы */}
              {buttonRows.length > 0 && (
                <div className="space-y-1">
                  {buttonRows.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex gap-1">
                      {row.map((button) => (
                        <div
                          key={button.id}
                          className="flex-1 px-3 py-2 text-sm font-medium rounded-lg bg-white text-gray-700 text-center shadow-sm border border-gray-200"
                        >
                          {button.text}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 📝 INPUT AREA (неактивная) */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-gray-100 rounded-full px-4 py-2">
            <span className="text-gray-400 text-sm">Сообщение...</span>
          </div>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm">→</span>
          </div>
        </div>
      </div>
    </div>
  )
} 