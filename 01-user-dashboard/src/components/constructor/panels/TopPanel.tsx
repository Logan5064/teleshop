'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeftIcon, CpuChipIcon } from '@heroicons/react/24/outline'
import { teleShopAPI } from '@/lib/api'
import { ArrowUturnLeftIcon, ArrowUturnRightIcon, DocumentTextIcon, ArrowPathIcon, CloudArrowDownIcon, BookmarkIcon, PaperAirplaneIcon, CheckCircleIcon, ExclamationTriangleIcon, ClockIcon, EyeIcon, UserIcon } from '@heroicons/react/24/outline'

// ЭКСПЕРИМЕНТАЛЬНЫЙ ИМПОРТ V2 (безопасный)
// import { convertV1toV2, convertV2toV1 } from '@/lib/constructor/dataConverter' // пока закомментировано

export interface TopPanelProps {
  canUndo: boolean;
  canRedo: boolean;
  lastSaved: Date | undefined;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  blocksCount: number;
  blocks?: any[];
  shopName: string;
  onShopNameChange: (name: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onOpenTemplates: () => void;
  onSave: () => Promise<void>;
  onSaveAsTemplate: () => void;
  onPublish: () => void;
  onExport: () => void;
  onImport: () => void;
  currentUser?: {
    id: number
    telegram_id: string
    username?: string
    first_name?: string
  }
  
  // 🆕 Новые пропсы для выбора бота
  selectedBot?: {
    id: number
    shop_name: string
    bot_username?: string
    is_active: boolean
  } | null
  userBots?: Array<{
    id: number
    shop_name: string
    bot_username?: string
    is_active: boolean
  }>
  onBotChange?: (bot: any) => void

  // 🎨 НОВЫЕ ПРОПСЫ ДЛЯ ДИЗАЙНОВ
  selectedDesign?: {
    id: number
    name: string
    is_default: boolean
    created_at: string
  } | null
  userDesigns?: Array<{
    id: number
    name: string
    is_default: boolean
    created_at: string
  }>
  onDesignChange?: (design: any) => void
  onDesignSave?: () => void
  onDesignDelete?: (designId: number) => void
  onCreateDesignOpen?: () => void
  onManageDesignsOpen?: () => void
}

export default function TopPanel({
  shopName,
  onShopNameChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  saveStatus,
  lastSaved,
  onExport,
  onImport,
  blocks = [],
  currentUser,
  onOpenTemplates,
  onSave,
  selectedBot,
  userBots = [],
  onBotChange,
  // 🎨 НОВЫЕ ПРОПСЫ ДИЗАЙНОВ
  selectedDesign,
  userDesigns = [],
  onDesignChange,
  onDesignSave,
  onDesignDelete,
  onCreateDesignOpen,
  onManageDesignsOpen
}: TopPanelProps) {
  const [isTestingPreview, setIsTestingPreview] = useState(false)

  const getSaveStatusText = () => {
    switch (saveStatus) {
      case 'saving': return '💾 Сохранение...'
      case 'saved': return '✅ Сохранено'
      case 'error': return '❌ Ошибка'
      default: return '💾 Сохранить'
    }
  }

  const getLastSavedText = () => {
    if (!lastSaved) return 'Никогда'
    const now = new Date()
    const diff = now.getTime() - lastSaved.getTime()
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return 'Только что'
    if (minutes < 60) return `${minutes} мин назад`
    return lastSaved.toLocaleTimeString()
  }

  const getUserDisplayName = () => {
    if (currentUser?.first_name) return currentUser.first_name
    if (currentUser?.username) return currentUser.username
    if (currentUser?.telegram_id) return `User ${currentUser.telegram_id}`
    return 'Гость'
  }

  // 🔧 ИСПРАВЛЕННАЯ ФУНКЦИЯ: Тест дизайна с правильным shop_id
  const handleTestPreview = async () => {
    if (blocks.length === 0) {
      alert('⚠️ Нельзя протестировать пустой дизайн. Добавьте хотя бы один блок.')
      return
    }

    if (!selectedBot) {
      alert('⚠️ Выберите бота для тестирования дизайна.')
      return
    }

    setIsTestingPreview(true)
    
    try {
      console.log('🧪 Сохраняем дизайн для тестирования...')
      
      // Сначала сохраняем текущий дизайн
      await onSave()
      
      // 🔧 ИСПРАВЛЕНИЕ: Используем ID выбранного бота!
      const shopId = selectedBot.id
      
      console.log('🎯 Тестируем дизайн для бота:', selectedBot.shop_name, `(shop_id: ${shopId})`)
      
      // Формируем ссылку на WebApp 
      const webappUrl = `http://localhost:8000/webapp/${shopId}`
      
      // Показываем модальное окно с информацией
      const shouldOpen = window.confirm(
        `🎉 Дизайн сохранен для тестирования!\n\n` +
        `🤖 Бот: ${selectedBot.shop_name}\n` +
        `📱 Ссылка на WebApp:\n${webappUrl}\n\n` +
        `✅ Нажмите ОК, чтобы открыть в новой вкладке\n` +
        `❌ Отмена - скопировать ссылку вручную`
      )
      
      if (shouldOpen) {
        // Открываем WebApp в новой вкладке
        window.open(webappUrl, '_blank', 'width=400,height=800,scrollbars=yes')
      } else {
        // Копируем ссылку в буфер обмена
        try {
          await navigator.clipboard.writeText(webappUrl)
          alert('📋 Ссылка скопирована в буфер обмена!')
        } catch (err) {
          console.warn('Не удалось скопировать в буфер:', err)
          prompt('📋 Скопируйте ссылку:', webappUrl)
        }
      }
      
    } catch (error) {
      console.error('❌ Ошибка тестирования:', error)
      alert('Ошибка при подготовке тестирования. Попробуйте еще раз.')
    } finally {
      setIsTestingPreview(false)
    }
  }

  const getSaveStatusDisplay = () => {
    switch (saveStatus) {
      case 'saving':
        return (
          <div className="flex items-center gap-2 text-blue-600">
            <ArrowPathIcon className="w-4 h-4 animate-spin" />
            <span className="text-sm">Сохранение...</span>
          </div>
        )
      case 'saved':
        return (
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircleIcon className="w-4 h-4" />
            <span className="text-sm">
              {lastSaved ? lastSaved.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : 'Сохранено'}
            </span>
          </div>
        )
      case 'error':
        return (
          <div className="flex items-center gap-2 text-red-600">
            <ExclamationTriangleIcon className="w-4 h-4" />
            <span className="text-sm">Ошибка сохранения</span>
          </div>
        )
      default:
        return lastSaved ? (
          <div className="flex items-center gap-2 text-gray-500">
            <ClockIcon className="w-4 h-4" />
            <span className="text-sm">
              {lastSaved.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ) : null
    }
  }

  return (
    <header className="h-20 bg-gradient-to-r from-white to-gray-50 border-b border-gray-200/80 shadow-sm">
      <div className="h-full flex items-center justify-between px-8">
        {/* ✨ ЛЕВАЯ ЧАСТЬ - ОСНОВНЫЕ ЭЛЕМЕНТЫ */}
        <div className="flex items-center gap-8">
          {/* 🎨 УПРАВЛЕНИЕ ДИЗАЙНАМИ */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></div>
              <span className="text-sm font-semibold text-gray-700">Дизайны</span>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedDesign?.id ? String(selectedDesign.id) : ''}
                onChange={(e) => {
                  const value = e.target.value
                  if (value === 'create_new') {
                    // Открываем модал создания нового дизайна
                    if (onCreateDesignOpen) {
                      onCreateDesignOpen()
                    }
                  } else if (value) {
                    // Выбираем существующий дизайн
                    const designId = parseInt(value)
                    const design = userDesigns.find(d => d.id === designId)
                    if (design && onDesignChange) {
                      onDesignChange(design)
                    }
                  }
                }}
                className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white shadow-sm hover:shadow-md transition-all min-w-[200px]"
              >
                <option value="">
                  {userDesigns.length > 0 ? 'Выберите дизайн' : 'Нет дизайнов'}
                </option>
                {userDesigns.map(design => (
                  <option key={design.id} value={design.id}>
                    {design.name}
                  </option>
                ))}
                <option value="create_new" className="font-semibold text-green-600">
                  ➕ Создать новый дизайн
                </option>
              </select>
              
              {/* Кнопка управления дизайнами */}
              {userDesigns.length > 0 && (
                <button
                  onClick={onManageDesignsOpen}
                  className="px-3 py-2.5 bg-gradient-to-r from-gray-600 to-gray-700 text-white text-sm font-semibold rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
                  title="Управление дизайнами"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Управление
                </button>
              )}
              
              {/* Кнопка сохранить текущий дизайн */}
              <button
                onClick={onDesignSave}
                className="px-3 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
                title="Сохранить текущий дизайн"
              >
                <BookmarkIcon className="w-4 h-4" />
                Сохранить
              </button>
            </div>
          </div>

          {/* 🤖 ВЫБОР БОТА */}
          {userBots.length > 0 && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-green-600 rounded-full"></div>
                <span className="text-sm font-semibold text-gray-700">Бот</span>
              </div>
              <select
                value={selectedBot?.id || ''}
                onChange={(e) => {
                  const botId = parseInt(e.target.value)
                  const bot = userBots.find(b => b.id === botId)
                  if (bot && onBotChange) {
                    onBotChange(bot)
                  }
                }}
                className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white shadow-sm hover:shadow-md transition-all min-w-[180px]"
              >
                <option value="">Выберите бота</option>
                {userBots.map(bot => (
                  <option key={bot.id} value={bot.id}>
                    {bot.shop_name} {bot.is_active ? '🟢' : '🔴'}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* 📝 НАЗВАНИЕ ДИЗАЙНА */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
              <span className="text-sm font-semibold text-gray-700">Название</span>
            </div>
            <input
              type="text"
              value={shopName}
              onChange={(e) => onShopNameChange(e.target.value)}
              placeholder="Введите название дизайна"
              className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white shadow-sm hover:shadow-md transition-all min-w-[200px]"
            />
          </div>
        </div>

        {/* ✨ ПРАВАЯ ЧАСТЬ - ДЕЙСТВИЯ И СТАТУС */}
        <div className="flex items-center gap-6">
          {/* 📊 СТАТУС СОХРАНЕНИЯ */}
          <div className="flex items-center gap-3 px-4 py-2 bg-white/60 rounded-xl border border-gray-200/50 shadow-sm">
            {getSaveStatusDisplay()}
          </div>

          {/* 🎮 КНОПКИ ДЕЙСТВИЙ */}
          <div className="flex items-center gap-3">
            {/* Кнопка "Тест" */}
            <button
              onClick={handleTestPreview}
              disabled={blocks.length === 0 || !selectedBot || isTestingPreview}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white text-sm font-semibold rounded-xl hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-500/20 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              {isTestingPreview ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  Подготовка...
                </>
              ) : (
                <>
                  <EyeIcon className="w-4 h-4" />
                  Тест
                </>
              )}
            </button>

            {/* Кнопка "Сохранить" */}
            <button
              onClick={onSave}
              disabled={saveStatus === 'saving' || !selectedBot}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              {saveStatus === 'saving' ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  Сохранение...
                </>
              ) : (
                <>
                  <CloudArrowDownIcon className="w-4 h-4" />
                  Сохранить
                </>
              )}
            </button>
          </div>

          {/* 👤 ИНФОРМАЦИЯ О ПОЛЬЗОВАТЕЛЕ */}
          <div className="flex items-center gap-3 px-4 py-2 bg-white/60 rounded-xl border border-gray-200/50 shadow-sm">
            <div className="w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-500 rounded-lg flex items-center justify-center">
              <UserIcon className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">{getUserDisplayName()}</span>
          </div>
        </div>
      </div>
    </header>
  )
} 
