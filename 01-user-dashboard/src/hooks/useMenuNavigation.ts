'use client'

import { useCallback } from 'react'

export interface NavigationItem {
  id: string
  path?: string
  action?: 'cart' | 'profile' | 'favorites' | 'search' | 'home' | 'categories'
}

export function useMenuNavigation(shopId: number) {
  const handleMenuClick = useCallback((item: NavigationItem) => {
    // Проверяем что мы в Telegram WebApp
    if (typeof window === 'undefined' || !window.Telegram?.WebApp) {
      console.warn('Not in Telegram WebApp environment')
      return
    }

    // Получаем telegram_user_id
    const telegramUserId = window.Telegram.WebApp.initDataUnsafe?.user?.id
    if (!telegramUserId) {
      console.error('No Telegram user ID found')
      window.Telegram.WebApp.showAlert('Ошибка: не удалось определить пользователя')
      return
    }

    // Базовый URL для WebApp
    const baseUrl = `https://agorum.ru/webapp/${shopId}`
    
    // Определяем URL в зависимости от действия
    let targetUrl = ''
    
    switch (item.action) {
      case 'home':
        targetUrl = baseUrl
        break
      case 'categories':
        targetUrl = `${baseUrl}/categories`
        break
      case 'cart':
        targetUrl = `${baseUrl}/cart?telegram_user_id=${telegramUserId}`
        break
      case 'profile':
        targetUrl = `${baseUrl}/profile?telegram_user_id=${telegramUserId}`
        break
      case 'favorites':
        targetUrl = `${baseUrl}/favorites?telegram_user_id=${telegramUserId}`
        break
      case 'search':
        targetUrl = `${baseUrl}/search`
        break
      default:
        if (item.path) {
          targetUrl = `${baseUrl}${item.path}`
        }
    }

    if (targetUrl) {
      // Используем Telegram WebApp API для навигации
      window.Telegram.WebApp.openLink(targetUrl)
    }
  }, [shopId])

  return { handleMenuClick }
}