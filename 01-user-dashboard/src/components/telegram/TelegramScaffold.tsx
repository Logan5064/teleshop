'use client'

/**
 * 🏗️ TELEGRAM WEB APP SCAFFOLD
 * Основной контейнер для всех экранов Telegram Web App
 */

import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  TelegramColors,
  FontSizes,
  Widths,
  Spacing,
  FontFamilies,
  createTelegramTheme,
  type TelegramTheme
} from '../../lib/teleshop-design-system'

// ============ ТИПЫ ============

interface TelegramWebApp {
  ready(): void
  expand(): void
  close(): void
  MainButton: {
    text: string
    color: string
    textColor: string
    isVisible: boolean
    isActive: boolean
    setText(text: string): void
    onClick(callback: () => void): void
    show(): void
    hide(): void
  }
  themeParams: {
    bg_color?: string
    text_color?: string
    hint_color?: string
    link_color?: string
    button_color?: string
    button_text_color?: string
    secondary_bg_color?: string
  }
  colorScheme: 'light' | 'dark'
  user?: {
    id: number
    first_name: string
    last_name?: string
    username?: string
    photo_url?: string
  }
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp
    }
  }
}

interface TelegramContext {
  webApp: TelegramWebApp | null
  theme: TelegramTheme
  user: TelegramWebApp['user'] | null
  isReady: boolean
}

interface TelegramWebAppScaffoldProps {
  children: React.ReactNode
  useSafeArea?: boolean
  enableScrolling?: boolean
  padding?: string
  maxWidth?: string
}

// ============ КОНТЕКСТ ============

const TelegramContext = createContext<TelegramContext>({
  webApp: null,
  theme: 'light',
  user: null,
  isReady: false
})

export const useTelegramWebApp = () => {
  const context = useContext(TelegramContext)
  if (!context) {
    throw new Error('useTelegramWebApp must be used within TelegramWebAppScaffold')
  }
  return context
}

// ============ ПРОВАЙДЕР ТЕМЫ ============

interface TelegramThemeProviderProps {
  children: React.ReactNode
  theme: TelegramTheme
}

export const TelegramThemeProvider: React.FC<TelegramThemeProviderProps> = ({ 
  children, 
  theme 
}) => {
  const telegramTheme = createTelegramTheme(theme)

  useEffect(() => {
    // Применяем CSS переменные темы
    const root = document.documentElement
    
    root.style.setProperty('--tg-bg-color', telegramTheme.colors.background)
    root.style.setProperty('--tg-text-color', telegramTheme.colors.text)
    root.style.setProperty('--tg-secondary-bg', telegramTheme.colors.secondary)
    root.style.setProperty('--tg-primary-color', telegramTheme.colors.primary)
    root.style.setProperty('--tg-destructive-color', telegramTheme.colors.destructive)
    
  }, [telegramTheme])

  return <>{children}</>
}

// ============ ОСНОВНОЙ КОМПОНЕНТ ============

export const TelegramWebAppScaffold: React.FC<TelegramWebAppScaffoldProps> = ({
  children,
  useSafeArea = true,
  enableScrolling = true,
  padding,
  maxWidth = Widths.maxContent
}) => {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null)
  const [theme, setTheme] = useState<TelegramTheme>('light')
  const [isReady, setIsReady] = useState(false)
  const [screenWidth, setScreenWidth] = useState(() => 
    typeof window !== 'undefined' ? window.innerWidth : 1024
  )

  // Инициализация Telegram Web App
  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)

    // Инициализируем Telegram Web App
    const tg = window.Telegram?.WebApp
    if (tg) {
      tg.ready()
      tg.expand()
      
      setWebApp(tg)
      setTheme(tg.colorScheme || 'light')
      setIsReady(true)

      // Применяем тему от Telegram
      if (tg.themeParams) {
        applyTelegramTheme(tg.themeParams)
      }
    } else {
      // Эмуляция для разработки
      console.log('🚀 Telegram Web App initialized in demo mode')
      setIsReady(true)
    }

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const applyTelegramTheme = (themeParams: TelegramWebApp['themeParams']) => {
    const root = document.documentElement
    
    if (themeParams.bg_color) {
      root.style.setProperty('--tg-bg-color', themeParams.bg_color)
    }
    if (themeParams.text_color) {
      root.style.setProperty('--tg-text-color', themeParams.text_color)
    }
    if (themeParams.secondary_bg_color) {
      root.style.setProperty('--tg-secondary-bg', themeParams.secondary_bg_color)
    }
    if (themeParams.button_color) {
      root.style.setProperty('--tg-primary-color', themeParams.button_color)
    }
  }

  const getScaffoldStyle = (): React.CSSProperties => ({
    minHeight: '100vh',
    backgroundColor: 'var(--tg-bg-color, ' + TelegramColors.background + ')',
    color: 'var(--tg-text-color, ' + TelegramColors.text + ')',
    fontFamily: FontFamilies.telegram,
    fontSize: FontSizes.telegram.body,
    lineHeight: 1.4,
    ...(useSafeArea && {
      paddingTop: 'env(safe-area-inset-top, 0)',
      paddingBottom: 'env(safe-area-inset-bottom, 0)',
      paddingLeft: 'env(safe-area-inset-left, 0)', 
      paddingRight: 'env(safe-area-inset-right, 0)'
    })
  })

  const getBodyStyle = (): React.CSSProperties => {
    let bodyStyle: React.CSSProperties = {
      width: '100%',
      ...(padding && { padding }),
      ...(enableScrolling && {
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch'
      })
    }

    // Ограничиваем максимальную ширину и центрируем на больших экранах
    if (screenWidth > parseFloat(maxWidth)) {
      bodyStyle = {
        ...bodyStyle,
        maxWidth,
        margin: '0 auto',
        padding: padding || `0 ${Spacing.lg}`
      }
    }

    return bodyStyle
  }

  const contextValue: TelegramContext = {
    webApp,
    theme,
    user: webApp?.user || null,
    isReady
  }

  if (!isReady) {
    // Показываем загрузочный экран пока не инициализировался
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: TelegramColors.background,
        color: TelegramColors.text
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: Spacing.md
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid ' + TelegramColors.button,
            borderTop: '4px solid transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <div style={{
            fontSize: FontSizes.sm,
            color: TelegramColors.hint
          }}>
            Загрузка Telegram Web App...
          </div>
        </div>
      </div>
    )
  }

  return (
    <TelegramContext.Provider value={contextValue}>
      <TelegramThemeProvider theme={theme}>
        <div style={getScaffoldStyle()}>
          <div style={getBodyStyle()}>
            {children}
          </div>
        </div>
      </TelegramThemeProvider>
    </TelegramContext.Provider>
  )
}

// ============ ВСПОМОГАТЕЛЬНЫЕ ХУКИ ============

/**
 * Хук для работы с главной кнопкой Telegram
 */
export const useTelegramMainButton = () => {
  const { webApp } = useTelegramWebApp()
  
  return {
    setText: (text: string) => webApp?.MainButton.setText(text),
    onClick: (callback: () => void) => webApp?.MainButton.onClick(callback),
    show: () => webApp?.MainButton.show(),
    hide: () => webApp?.MainButton.hide(),
    isVisible: webApp?.MainButton.isVisible || false,
    isActive: webApp?.MainButton.isActive || false
  }
}

/**
 * Хук для получения информации о пользователе
 */
export const useTelegramUser = () => {
  const { user } = useTelegramWebApp()
  return user
}

/**
 * Хук для управления приложением
 */
export const useTelegramApp = () => {
  const { webApp } = useTelegramWebApp()
  
  return {
    close: () => webApp?.close(),
    expand: () => webApp?.expand(),
    ready: () => webApp?.ready()
  }
} 