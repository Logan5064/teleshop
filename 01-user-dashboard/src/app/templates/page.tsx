'use client';

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  BookmarkIcon, 
  PlusIcon,
  EyeIcon,
  PlayIcon,
  TrashIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import Sidebar from '@/components/Sidebar'
import { useRouter } from 'next/navigation'
import { getApiUrl } from '@/lib/config'

interface Template {
  id: number
  shop_id: number
  user_id: number
  theme_name: string
  primary_color: string
  secondary_color: string
  font_family: string
  blocks_data: any[]
  is_active: boolean
  created_at: string
  updated_at: string
}

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()

  const loadTemplates = async () => {
    try {
      setIsLoading(true)
      setError('')
      
      console.log('🔄 Загружаем шаблоны...')
      
      const response = await fetch(`${getApiUrl()}/secure/constructor/templates`, {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (response.ok) {
        const templatesData = await response.json()
        console.log('✅ Шаблоны получены:', templatesData)
        setTemplates(templatesData)
      } else if (response.status === 401) {
        setError('Сессия истекла. Необходима повторная авторизация')
        router.push('/login')
      } else {
        throw new Error(`Ошибка сервера: ${response.status}`)
      }
    } catch (err: any) {
      console.error('❌ Ошибка загрузки шаблонов:', err)
      setError(`Ошибка загрузки шаблонов: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleApplyTemplate = async (template: Template) => {
    try {
      console.log('🎨 Применяем шаблон к боту:', template.id)
      
      // Получаем список ботов пользователя
      const botsResponse = await fetch(`${getApiUrl()}/secure/bots`, {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (!botsResponse.ok) {
        throw new Error('Не удалось получить список ботов')
      }
      
      const bots = await botsResponse.json()
      
      if (bots.length === 0) {
        alert('У вас нет ботов. Создайте бота для применения шаблона.')
        return
      }
      
      // Выбираем бота (пока берем первого)
      const selectedBot = bots[0]
      
      // Применяем шаблон к боту
      const applyResponse = await fetch(`${getApiUrl()}/secure/constructor/templates/${template.id}/apply/${selectedBot.id}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (applyResponse.ok) {
        const result = await applyResponse.json()
        console.log('✅ Шаблон успешно применен:', result)
        
        alert(`🎉 Шаблон "${template.theme_name}" успешно применен к боту "${selectedBot.shop_name}"!\n\n` +
              `📱 Ваш бот теперь доступен с новым дизайном\n` +
              `🌐 Web App: ${result.webapp_url}\n\n` +
              `Перейдите в Telegram и напишите /start боту @${selectedBot.bot_username}`)
      } else {
        const error = await applyResponse.text()
        throw new Error(error)
      }
      
    } catch (err: any) {
      console.error('❌ Ошибка применения шаблона:', err)
      alert(`❌ Ошибка применения шаблона: ${err.message}`)
    }
  }

  const handleDeleteTemplate = async (templateId: number) => {
    if (!confirm('Вы уверены, что хотите удалить этот шаблон?')) return
    
    try {
      // Здесь будет логика удаления шаблона
      console.log('🗑️ Удаляем шаблон:', templateId)
      alert('🗑️ Функция удаления шаблона будет добавлена в следующей версии')
    } catch (err: any) {
      console.error('❌ Ошибка удаления шаблона:', err)
      alert('❌ Ошибка удаления шаблона')
    }
  }

  useEffect(() => {
    loadTemplates()
  }, [])

  if (isLoading) {
    return (
      <div className="ts-page-bg">
        <div className="flex h-screen">
          <Sidebar />
          <main className="ts-main-content">
            <div className="ts-container">
              <div className="text-center py-12">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">Загрузка шаблонов...</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="ts-page-bg">
      <div className="flex h-screen">
        <Sidebar />
        <main className="ts-main-content">
          <div className="ts-container">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Шаблоны</h1>
                  <p className="text-gray-600">Управляйте своими сохраненными шаблонами дизайна</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-500">
                    Шаблонов: {templates.length}
                  </div>
                  <a
                    href="/constructor"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <PlusIcon className="w-4 h-4" />
                    Создать шаблон
                  </a>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4"
              >
                <p className="text-red-700 font-medium">{error}</p>
                <button 
                  onClick={loadTemplates}
                  className="text-red-600 underline text-sm hover:text-red-800 font-medium mt-2"
                >
                  Попробовать снова
                </button>
              </motion.div>
            )}

            {/* Templates Grid */}
            {templates.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <BookmarkIcon className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Нет шаблонов</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Создайте свой первый шаблон в конструкторе и сохраните его для повторного использования
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/constructor"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    <SparklesIcon className="w-5 h-5" />
                    Открыть конструктор
                  </a>
                  <a
                    href="/design-showcase"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    <EyeIcon className="w-5 h-5" />
                    Посмотреть примеры
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200"
                  >
                    {/* Template Preview */}
                    <div 
                      className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 p-4 flex items-center justify-center"
                      style={{ 
                        background: `linear-gradient(135deg, ${template.primary_color}20, ${template.secondary_color}20)` 
                      }}
                    >
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-700 mb-1">
                          {template.blocks_data.length}
                        </div>
                        <div className="text-sm text-gray-600">
                          {template.blocks_data.length === 1 ? 'блок' : 
                           template.blocks_data.length < 5 ? 'блока' : 'блоков'}
                        </div>
                      </div>
                    </div>

                    {/* Template Info */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {template.theme_name}
                        </h3>
                        <div className="flex items-center gap-1">
                          <div 
                            className="w-3 h-3 rounded-full border border-gray-300"
                            style={{ backgroundColor: template.primary_color }}
                          />
                          <div 
                            className="w-3 h-3 rounded-full border border-gray-300"
                            style={{ backgroundColor: template.secondary_color }}
                          />
                        </div>
                      </div>
                      
                      <div className="text-sm text-gray-600 mb-4">
                        Создан: {new Date(template.created_at).toLocaleDateString('ru-RU')}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApplyTemplate(template)}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <PlayIcon className="w-4 h-4" />
                          Применить
                        </button>
                        <button
                          onClick={() => handleDeleteTemplate(template.id)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
} 