'use client'

import React from 'react'

interface BottomMenuContainerProps {
  children: React.ReactNode
  enabled?: boolean
}

/**
 * Постоянный контейнер для нижнего меню в превью
 * Решает проблему с белой прокладкой и динамическим рендерингом
 */
export default function BottomMenuContainer({ 
  children, 
  enabled = true 
}: BottomMenuContainerProps) {
  
  // Если меню отключено, не рендерим контейнер
  if (!enabled) return null

  return (
    <div 
      className="bottom-menu-container"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        
        // 🎯 ГЛАВНОЕ - ПРОЗРАЧНЫЙ ФОН!
        backgroundColor: 'transparent',
        background: 'transparent',
        
        // Не мешаем взаимодействию с контентом
        pointerEvents: 'none',
        
        // Высота контейнера (строго под меню)
        height: '70px', // ТОЛЬКО высота меню, БЕЗ margin
        
        // Для отладки (можно убрать)
        // border: '1px solid red'
      }}
    >
      {/* Контент (меню) внутри контейнера */}
      <div 
        style={{
          width: '100%',
          height: '100%',
          
          // Включаем взаимодействие для самого меню
          pointerEvents: 'auto',
          
          // Центрируем содержимое и убираем отступы
          display: 'flex',
          alignItems: 'center', // ЦЕНТРИРУЕМ вертикально
          justifyContent: 'center',
          padding: '0',
          margin: '0'
        }}
      >
        {children}
      </div>
    </div>
  )
}