'use client'

import React from 'react'

interface TelegramHeaderProps {
  botName?: string
  title?: string
}

export default function TelegramHeader({ 
  botName = "TeleShop Bot",
  title 
}: TelegramHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      {/* Левая часть - стрелка назад и название */}
      <div className="flex items-center gap-3">
        {/* Стрелка назад (Telegram UI) */}
        <button className="text-blue-500 hover:text-blue-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        {/* Информация о боте */}
        <div className="min-w-0 flex-1">
          <h1 className="font-semibold text-gray-900 truncate text-base">
            {title || botName}
          </h1>
          <p className="text-xs text-gray-500">мини-приложение</p>
        </div>
      </div>

      {/* Правая часть - три точки (настройки Telegram) */}
      <button className="text-gray-400 hover:text-gray-600 transition-colors p-1">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
        </svg>
      </button>
    </div>
  )
} 