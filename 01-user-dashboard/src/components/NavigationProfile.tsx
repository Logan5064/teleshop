'use client';

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  UserIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon,
  ClockIcon,
  CommandLineIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline'

interface Bot {
  id: string
  name: string
  username: string
  status: 'active' | 'inactive'
}

interface UserData {
  id: string
  username: string
  firstName: string
  lastName?: string
  photoUrl?: string
  sessionExpiry: number
  bots: Bot[]
}

export const NavigationProfile = () => {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  // Проверяем авторизацию и получаем данные пользователя
  useEffect(() => {
    const checkAuth = async () => {
      try {
                 const response = await fetch('/api/user/me', { credentials: 'include' })
        if (response.ok) {
          const data = await response.json()
          setUserData(data)
        } else {
          // Демо данные для показа панели
          setUserData({
            id: 'demo_user',
            username: 'max_5064',
            firstName: 'Максим',
            lastName: 'Демо',
            photoUrl: undefined,
            sessionExpiry: Date.now() + 2 * 60 * 60 * 1000, // 2 часа
            bots: [
              {
                id: 'bot1',
                name: 'Мой Магазин',
                username: 'myshop_bot',
                status: 'active'
              },
              {
                id: 'bot2', 
                name: 'Техно Бот',
                username: 'techno_bot',
                status: 'active'
              },
              {
                id: 'bot3',
                name: 'Одежда Бот',
                username: 'clothes_bot', 
                status: 'inactive'
              }
            ]
          })
        }
      } catch (error) {
        console.error('Error checking auth:', error)
        // Если ошибка - показываем кнопки для неавторизованных
        setUserData(null)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  // Обновляем таймер сессии
  useEffect(() => {
    if (!userData?.sessionExpiry) return

    const updateTimer = () => {
      const now = Date.now()
      const remaining = userData.sessionExpiry - now
      
      if (remaining <= 0) {
        setTimeRemaining('Истекла')
        return
      }

      const hours = Math.floor(remaining / (1000 * 60 * 60))
      const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))
      
      if (hours > 0) {
        setTimeRemaining(`${hours}ч ${minutes}м`)
      } else {
        setTimeRemaining(`${minutes}м`)
      }
    }

    updateTimer()
    const interval = setInterval(updateTimer, 60000)

    return () => clearInterval(interval)
  }, [userData?.sessionExpiry])

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      window.location.reload()
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  // Показываем загрузку
  if (isLoading) {
    return (
      <div className="flex items-center gap-4">
        <div className="animate-spin w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  // Если пользователь не авторизован - показываем обычные кнопки
  if (!userData) {
    return (
      <div className="flex items-center gap-4">
        <Link href="/login" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">
          Войти
        </Link>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 font-medium"
        >
          <RocketLaunchIcon className="w-4 h-4" />
          Начать
        </Link>
      </div>
    )
  }

  // Если авторизован - показываем профиль
  return (
    <div className="relative">
             {/* Кнопка профиля */}
       <button
         onClick={() => setIsOpen(!isOpen)}
         className="flex items-center gap-3 px-4 py-2 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl hover:bg-white hover:border-slate-300 transition-all duration-200 group shadow-sm"
       >
         {/* Аватар */}
         <div className="relative">
           {userData.photoUrl ? (
             <img
               src={userData.photoUrl}
               alt={userData.firstName}
               className="w-9 h-9 rounded-full object-cover ring-2 ring-slate-200 group-hover:ring-slate-300 transition-all"
             />
           ) : (
             <div className="w-9 h-9 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center ring-2 ring-slate-200 group-hover:ring-slate-300 transition-all">
               <UserIcon className="w-5 h-5 text-white" />
             </div>
           )}
           <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white shadow-sm"></div>
         </div>

                  {/* Имя и username */}
          <div className="hidden sm:flex flex-col items-start">
            <span className="text-slate-900 font-medium text-sm leading-tight">
              {userData.firstName}
            </span>
            <span className="text-slate-500 text-xs">
              @{userData.username}
            </span>
          </div>

         {/* Стрелка */}
         <ChevronDownIcon 
           className={`w-4 h-4 text-slate-500 group-hover:text-slate-700 transition-all duration-200 ${
             isOpen ? 'rotate-180' : ''
           }`} 
         />
       </button>

      {/* Выпадающая панель */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-80 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden z-50"
          >
            {/* Header с инфо */}
            <div className="p-6 border-b border-gray-200/50">
              <div className="flex items-center gap-4">
                {/* Аватар большой */}
                <div className="relative">
                  {userData.photoUrl ? (
                    <img
                      src={userData.photoUrl}
                      alt={userData.firstName}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-500/20"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <UserIcon className="w-6 h-6 text-white" />
                    </div>
                  )}
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                </div>

                {/* Имя и username */}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-900 truncate">
                    {userData.firstName} {userData.lastName || ''}
                  </div>
                  <div className="text-sm text-gray-600 truncate">
                    @{userData.username}
                  </div>
                </div>
              </div>

              {/* Время сессии */}
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                <ClockIcon className="w-4 h-4" />
                <span>Сессия: {timeRemaining}</span>
              </div>
            </div>

            {/* Боты */}
            <div className="p-6 border-b border-gray-200/50">
              <div className="flex items-center gap-2 mb-3">
                <CommandLineIcon className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">
                  Боты ({userData.bots?.length || 0})
                </span>
              </div>
              
              {userData.bots && userData.bots.length > 0 ? (
                <div className="space-y-2">
                  {userData.bots.slice(0, 3).map((bot) => (
                    <div key={bot.id} className="flex items-center justify-between p-2 bg-gray-50/50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">
                          {bot.name}
                        </div>
                        <div className="text-xs text-gray-600 truncate">
                          @{bot.username}
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        bot.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                      }`}></div>
                    </div>
                  ))}
                  
                  {userData.bots && userData.bots.length > 3 && (
                    <div className="text-xs text-gray-500 text-center py-1">
                      +{userData.bots.length - 3} ещё
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-sm text-gray-500 text-center py-4">
                  Нет подключенных ботов
                </div>
              )}
            </div>

            {/* Действия */}
            <div className="p-6 space-y-3">
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium text-sm"
              >
                <Cog6ToothIcon className="w-4 h-4" />
                Перейти в дашборд
              </Link>

              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 w-full px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-200 font-medium text-sm"
              >
                <CommandLineIcon className="w-4 h-4" />
                Админ панель
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all duration-200 font-medium text-sm"
              >
                <ArrowLeftOnRectangleIcon className="w-4 h-4" />
                Выйти
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
} 