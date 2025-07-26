'use client'

import { useEffect } from 'react'
import ConstructorApp from '@/components/ConstructorApp'
import '@/styles/constructor.css'

export default function ConstructorPage() {
  // Очищаем localStorage от старых автосохранений при загрузке
  useEffect(() => {
    const cleanupAutoSave = () => {
      try {
        console.log('🧹 Очищаем старые автосохранения...')
        const keys = Object.keys(localStorage)
        let cleaned = 0
        
        keys.forEach(key => {
          if (key.startsWith('teleshop_constructor_autosave_')) {
            localStorage.removeItem(key)
            cleaned++
          }
        })
        
        if (cleaned > 0) {
          console.log(`✅ Очищено ${cleaned} старых автосохранений`)
        }
      } catch (error) {
        console.warn('Не удалось очистить localStorage:', error)
      }
    }
    
    cleanupAutoSave()
  }, [])

  // Предотвращаем закрытие страницы при несохраненных изменениях
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const message = 'У вас есть несохраненные изменения. Вы уверены, что хотите покинуть страницу?'
      e.returnValue = message
      return message
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/20">
      <ConstructorApp />
    </div>
  )
} 
