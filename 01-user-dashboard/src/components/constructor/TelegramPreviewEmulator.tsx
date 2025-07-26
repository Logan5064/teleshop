'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  DevicePhoneMobileIcon, 
  SunIcon, 
  MoonIcon,
  ArrowLeftIcon,
  EllipsisVerticalIcon
} from '@heroicons/react/24/outline'
import { applyTelegramTheme, getTelegramTheme } from '@/lib/telegram-theme-utils'

interface TelegramPreviewEmulatorProps {
  children: React.ReactNode
  isActive: boolean
  onToggle: () => void
}

export default function TelegramPreviewEmulator({ 
  children, 
  isActive, 
  onToggle 
}: TelegramPreviewEmulatorProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Применяем тему при изменении
  useEffect(() => {
    if (isActive) {
      document.documentElement.setAttribute('data-tg-theme', theme)
      applyTelegramTheme()
    } else {
      document.documentElement.removeAttribute('data-tg-theme')
    }
  }, [theme, isActive])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const toggleFullscreen = () => {
    setIsFullscreen(prev => !prev)
  }

  if (!isActive) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
        title="Включить эмулятор Telegram"
      >
        <DevicePhoneMobileIcon className="w-6 h-6" />
      </button>
    )
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 ${
          isFullscreen ? 'p-0' : ''
        }`}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className={`bg-gray-900 rounded-2xl overflow-hidden shadow-2xl ${
            isFullscreen ? 'w-full h-full rounded-none' : 'max-w-sm w-full max-h-[90vh]'
          }`}
        >
          {/* Telegram Mobile Frame */}
          <div className="relative">
            {/* Status Bar */}
            <div className="bg-gray-800 px-4 py-2 flex items-center justify-between text-white text-sm">
              <div className="flex items-center gap-1">
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                </div>
                <span className="ml-2 text-xs">Telegram</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span>100%</span>
                <div className="w-6 h-3 border border-white rounded-sm">
                  <div className="w-full h-full bg-green-500 rounded-sm"></div>
                </div>
              </div>
            </div>

            {/* Telegram Header */}
            <div 
              className="px-4 py-3 flex items-center justify-between border-b"
              style={{
                backgroundColor: theme === 'dark' ? '#1c1c1e' : '#ffffff',
                borderColor: theme === 'dark' ? '#333333' : '#e5e5e7',
                color: theme === 'dark' ? '#ffffff' : '#000000'
              }}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={onToggle}
                  className="p-1 hover:bg-gray-100 hover:bg-opacity-10 rounded-full transition-colors"
                >
                  <ArrowLeftIcon className="w-5 h-5" />
                </button>
                <div>
                  <h3 className="font-medium text-sm">TeleShop Constructor</h3>
                  <p className="text-xs opacity-70">Web App</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  className="p-2 hover:bg-gray-100 hover:bg-opacity-10 rounded-full transition-colors"
                  title={`Переключить на ${theme === 'light' ? 'темную' : 'светлую'} тему`}
                >
                  {theme === 'light' ? (
                    <MoonIcon className="w-4 h-4" />
                  ) : (
                    <SunIcon className="w-4 h-4" />
                  )}
                </button>
                
                {/* Fullscreen Toggle */}
                <button
                  onClick={toggleFullscreen}
                  className="p-2 hover:bg-gray-100 hover:bg-opacity-10 rounded-full transition-colors"
                  title={isFullscreen ? 'Выйти из полноэкранного режима' : 'Полноэкранный режим'}
                >
                  <EllipsisVerticalIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Web App Content */}
            <div 
              className="overflow-auto"
              style={{
                height: isFullscreen ? 'calc(100vh - 120px)' : '70vh',
                backgroundColor: theme === 'dark' ? '#000000' : '#ffffff'
              }}
            >
              <div className="telegram-webapp-emulator" data-tg-theme={theme}>
                {children}
              </div>
            </div>

            {/* Controls Panel */}
            <div 
              className="p-3 border-t"
              style={{
                backgroundColor: theme === 'dark' ? '#1c1c1e' : '#f8f9fa',
                borderColor: theme === 'dark' ? '#333333' : '#e5e5e7'
              }}
            >
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-4">
                  <span style={{ color: theme === 'dark' ? '#8e8e93' : '#6c757d' }}>
                    Тема: {theme === 'light' ? 'Светлая' : 'Темная'}
                  </span>
                  <span style={{ color: theme === 'dark' ? '#8e8e93' : '#6c757d' }}>
                    Эмулятор Telegram
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full bg-green-500"
                    title="Telegram Web App активен"
                  ></div>
                  <span style={{ color: theme === 'dark' ? '#34c759' : '#28a745' }}>
                    Активен
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Background Click to Close */}
        {!isFullscreen && (
          <div 
            className="absolute inset-0 -z-10"
            onClick={onToggle}
          />
        )}
      </motion.div>
    </AnimatePresence>
  )
}

// Hook для использования эмулятора
export function useTelegramEmulator() {
  const [isEmulatorActive, setIsEmulatorActive] = useState(false)

  const toggleEmulator = () => {
    setIsEmulatorActive(prev => !prev)
  }

  return {
    isEmulatorActive,
    toggleEmulator,
    TelegramEmulator: ({ children }: { children: React.ReactNode }) => (
      <TelegramPreviewEmulator
        isActive={isEmulatorActive}
        onToggle={toggleEmulator}
      >
        {children}
      </TelegramPreviewEmulator>
    )
  }
}

// CSS стили для эмулятора (должны быть в telegram-theme.css)
export const telegramEmulatorStyles = `
/* Эмулятор Telegram Web App */
.telegram-webapp-emulator {
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.telegram-webapp-emulator[data-tg-theme="dark"] {
  background-color: var(--tg-theme-bg-color, #000000);
  color: var(--tg-theme-text-color, #ffffff);
}

.telegram-webapp-emulator[data-tg-theme="light"] {
  background-color: var(--tg-theme-bg-color, #ffffff);
  color: var(--tg-theme-text-color, #000000);
}

/* Responsive adjustments for emulator */
.telegram-webapp-emulator .ts-text-lg {
  font-size: 1rem; /* Smaller on mobile */
}

.telegram-webapp-emulator .ts-spacing-4 {
  padding: 0.75rem; /* Tighter spacing on mobile */
}

/* Emulator-specific animations */
.telegram-webapp-emulator * {
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}
` 