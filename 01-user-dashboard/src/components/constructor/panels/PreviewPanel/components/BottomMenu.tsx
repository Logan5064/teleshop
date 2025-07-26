'use client';

import React from 'react';
// @ts-ignore - временно игнорируем ошибку типов
import { BlockData } from '@/types/blocks';
import { BottomMenuProps } from '../types';

// Импорты всех типов меню
import { 
  FloatingMenu, 
  WaveMenu, 
  SegmentedMenu, 
  AnimatedMenu, 
  ShadowMenu, 
  GlowMenu 
} from '@blocks/menus';

export default function BottomMenu({
  bottomMenu,
  onBottomMenuSet,
  onBottomMenuDelete,
  selectedMenuIndex,
  setSelectedMenuIndex
}: BottomMenuProps) {

  if (!bottomMenu) return null;

  // Функция для рендера bottom menu (фиксированного меню) ✅ ТОЧНАЯ КОПИЯ
  const renderBottomMenu = (menuBlock: BlockData) => {
    if (!menuBlock) return null;
    
    // Дефолтные данные для меню (НОВАЯ СТРУКТУРА ✅)
    const defaultMenuItems = [
      { id: 'home', title: 'Главная', icon: '🏠' },
      { id: 'search', title: 'Поиск', icon: '🔍' },
      { id: 'favorites', title: 'Избранное', icon: '❤️' },
      { id: 'cart', title: 'Корзина', icon: '🛒' },
      { id: 'profile', title: 'Профиль', icon: '👤' }
    ];

    const menuData = {
      items: menuBlock.data?.items || defaultMenuItems,
      selectedIndex: selectedMenuIndex,
      primaryColor: menuBlock.data?.primaryColor,
      backgroundColor: menuBlock.data?.backgroundColor,
      waveColor: menuBlock.data?.waveColor,
      glowColor: menuBlock.data?.glowColor,
      shadowColor: menuBlock.data?.shadowColor,
      animation: menuBlock.data?.animation
    };

    const commonStyle = {
      margin: 0,
      maxWidth: '100%',
      borderRadius: 0,
      boxShadow: '0 -2px 8px rgba(0,0,0,0.1)'
    };

    // Рендерим нужный тип меню с НОВОЙ СТРУКТУРОЙ
    switch (menuBlock.type) {
      case 'floating-menu':
        return (
          <FloatingMenu 
            data={menuData}
            style={commonStyle}
            className="bottom-navigation-menu"
            onItemSelected={(index) => setSelectedMenuIndex(index)}
          />
        );
      case 'wave-menu':
        return (
          <WaveMenu 
            data={menuData}
            style={commonStyle}
            className="bottom-navigation-menu"
            onItemSelected={(index) => setSelectedMenuIndex(index)}
          />
        );
      case 'segmented-menu':
        return (
          <SegmentedMenu 
            data={menuData}
            style={commonStyle}
            className="bottom-navigation-menu"
            onItemSelected={(index) => setSelectedMenuIndex(index)}
          />
        );
      case 'animated-menu':
        return (
          <AnimatedMenu 
            data={menuData}
            style={commonStyle}
            className="bottom-navigation-menu"
            onItemSelected={(index) => setSelectedMenuIndex(index)}
          />
        );
      case 'shadow-menu':
        return (
          <ShadowMenu 
            data={menuData}
            style={commonStyle}
            className="bottom-navigation-menu"
            onItemSelected={(index) => setSelectedMenuIndex(index)}
          />
        );
      case 'glow-menu':
        return (
          <GlowMenu 
            data={menuData}
            style={commonStyle}
            className="bottom-navigation-menu"
            onItemSelected={(index) => setSelectedMenuIndex(index)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div 
      className="absolute bottom-0 left-0 right-0 z-50 group cursor-pointer"
      style={{
        backgroundColor: 'var(--tg-theme-bg-color)',
        borderTop: '1px solid var(--tg-theme-section-separator-color)'
      }}
      onClick={() => {
        // При клике на меню - переключаемся на настройки и очищаем выбранный блок
        // onBlockSelect(-1); // Особый индекс для меню 
        // Можно добавить коллбек для переключения вкладки на настройки
      }}
    >
      {renderBottomMenu(bottomMenu)}
      
      {/* Кнопка удаления меню (показывается при hover) */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // Не вызываем клик на меню
          onBottomMenuDelete();
        }}
        className="absolute -top-8 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center text-xs hover:bg-red-600"
        title="Удалить меню"
      >
        ×
      </button>

      {/* Индикатор что меню кликабельно */}
      <div className="absolute -top-6 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs text-gray-500 bg-white px-2 py-1 rounded shadow">
        Кликните для настроек
      </div>
    </div>
  );
} 