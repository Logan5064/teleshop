'use client';

import React from 'react';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';
// @ts-ignore - временно игнорируем ошибку типов
import { GlobalBackgroundSettings } from '@/types/constructor';
import { PhoneFrameProps } from '../types';

export default function PhoneFrame({
  children,
  currentTheme,
  onThemeToggle,
  globalBackground,
  isDragOver,
  onDragOver,
  onDragEnter,
  onDragLeave,
  onDrop
}: PhoneFrameProps) {



  const getPhoneBackgroundStyle = () => {
    if (!globalBackground?.enabled) {
      return {
        backgroundColor: 'var(--tg-theme-bg-color)',
        color: 'var(--tg-theme-text-color)'
      }
    }

    const baseStyle: React.CSSProperties = {
      color: 'var(--tg-theme-text-color)',
      transition: 'all 0.3s ease'
    }

    switch (globalBackground.backgroundType) {
      case 'solid':
        return {
          ...baseStyle,
          backgroundColor: globalBackground.backgroundColor || '#000000',
          opacity: (globalBackground.backgroundOpacity || 100) / 100
        }
      
      case 'gradient':
        const direction = globalBackground.gradientDirection || 'diagonal'
        const colors = globalBackground.gradientColors || ['#6366f1', '#8b5cf6']
        const gradientMap = {
          horizontal: 'to right',
          vertical: 'to bottom', 
          diagonal: 'to bottom right',
          radial: 'radial-gradient(circle'
        }
        
        const gradientStyle = direction === 'radial' 
          ? `radial-gradient(circle, ${colors.join(', ')})`
          : `linear-gradient(${gradientMap[direction]}, ${colors.join(', ')})`
        
        return {
          ...baseStyle,
          background: gradientStyle,
          opacity: (globalBackground.gradientOpacity || 100) / 100
        }
      
      default:
        return baseStyle
    }
  }

  return (
    <div className="flex-1 relative h-full">
      {!globalBackground?.enabled && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/20" />
      )}
      
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={onThemeToggle}
          className="theme-toggle-button flex items-center gap-2 px-3 py-2 rounded-xl font-medium"
          title={`Переключить на ${currentTheme === 'light' ? 'темную' : 'светлую'} тему`}
        >
          {currentTheme === 'light' ? (
            <MoonIcon className="w-4 h-4" style={{ color: '#374151' }} />
          ) : (
            <SunIcon className="w-4 h-4" style={{ color: '#374151' }} />
          )}
                     <span className="text-sm" style={{ color: '#374151' }}>
             {currentTheme === 'light' ? 'Темная' : 'Светлая'}
           </span>
        </button>
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-8 py-4">
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 bg-black/10 blur-xl transform translate-y-8 translate-x-4 rounded-[3rem]" />
          
          <div className="relative bg-slate-900 rounded-[3rem] p-3 shadow-2xl border border-slate-700">
            <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ width: '338px', height: '731px', position: 'relative', isolation: 'isolate' }}>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-29 h-5 bg-slate-900 rounded-b-2xl z-10" />
              
                            {/* 🎨 ФОН СТРАНИЦЫ - ОТДЕЛЬНЫЙ СЛОЙ */}
              <div 
                className="absolute inset-0 rounded-[2.5rem]"
                style={getPhoneBackgroundStyle()}
              />

              {/* 📱 КОНТЕНТ БЕЗ ФОНА - ИЗОЛИРОВАН ОТ PHONEFRAME */}
              <div
                className={`telegram-screen relative w-full h-full rounded-[2.5rem] overflow-hidden transition-all duration-300 ${
                  isDragOver ? 'ring-4 ring-blue-400 ring-opacity-50' : ''
                } ${currentTheme === 'dark' ? 'tg-theme-dark' : ''} ${
                  globalBackground?.enabled ? 'has-global-background' : ''
                }`}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  contain: 'layout style paint',
                  isolation: 'isolate',
                  backgroundColor: 'transparent' // ← БЛОКИ ПОЛУЧАЮТ ПРОЗРАЧНЫЙ ФОН!
                }}
                onDragOver={onDragOver}
                onDragEnter={onDragEnter}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
              >
                {/* 🎯 МАСШТАБИРОВАНИЕ: Контент рассчитывается для 390px, отображается в 338px */}
                <div
                  style={{
                    width: '390px',           // ← Логическая ширина (как в реальном Telegram)
                    height: '843px',         // ← Пропорциональная высота (731 * 390/338)
                    transform: 'scale(0.8667)', // ← Масштаб 338/390 = 0.8667
                    transformOrigin: 'top left',
                    position: 'relative'
                  }}
                >
                  {children}
                </div>
              </div>
              
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-28 h-1 bg-gray-300 rounded-full" />
            </div>
            
            <div className="absolute left-0 top-24 w-1 h-12 bg-slate-600 rounded-l-sm" />
            <div className="absolute left-0 top-40 w-1 h-8 bg-slate-600 rounded-l-sm" />
            <div className="absolute left-0 top-52 w-1 h-8 bg-slate-600 rounded-l-sm" />
            <div className="absolute right-0 top-36 w-1 h-16 bg-slate-600 rounded-r-sm" />
          </div>
        </div>
      </div>
    </div>
  );
} 