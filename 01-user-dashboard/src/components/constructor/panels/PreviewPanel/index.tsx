'use client';

import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { PlusIcon } from '@heroicons/react/24/outline';

// Локальные компоненты
import PhoneFrame from './components/PhoneFrame';
import PreviewModes from './components/PreviewModes';
import BottomMenuContainer from './components/BottomMenuContainer';

// Импорты для нижнего меню
import FloatingModern from '../../../playground/menus/floating-modern/FloatingModern';
import { FullwidthWave } from '../../../../blocks/menus/fullwidth-wave/FullwidthWave';

// Хуки
import { useThemeToggle } from './hooks/useThemeToggle';
import { useDragDrop } from './hooks/useDragDrop';
import { usePreviewMode } from './hooks/usePreviewMode';

// Типы
import { PreviewPanelProps } from './types';
import { SettingsTabType } from '../ActionPanel';

export default function PreviewPanel(props: PreviewPanelProps) {
  const [selectedMenuIndex, setSelectedMenuIndex] = useState(0);

  // Используем хуки (ВСЕ хуки должны быть в начале)
  const { currentTheme, forceRerender, toggleTheme } = useThemeToggle();
  
  const { 
    isDragOver, 
    handleDragOver, 
    handleDragEnter, 
    handleDragLeave, 
    handleDrop 
  } = useDragDrop({
    onBlockDrop: props.onBlockDrop
  });
  
  const {
    isTelegramMode,
    isProductPageMode,
    isCartMode,
    isProfileMode,
    isCheckoutMode,
    isCategoriesMode
  } = usePreviewMode(props.activeTab);

  // 🎯 МАППИНГ ПУНКТОВ МЕНЮ НА ВКЛАДКИ НАСТРОЕК
  const getTabFromMenuItem = (itemId: string): SettingsTabType => {
    const mapping: Record<string, SettingsTabType> = {
      'home': 'structure',
      'catalog': 'categories', 
      'cart': 'cart',
      'profile': 'profile',
      'search': 'structure',
      'favorites': 'structure'
    };
    return mapping[itemId] || 'structure';
  };

  // 🎯 ОБРАБОТЧИК КЛИКА НА ПУНКТ МЕНЮ
  const handleMenuItemClick = (itemIndex: number, itemId: string) => {
    console.log('🎯 Клик по пункту меню:', { itemIndex, itemId });
    setSelectedMenuIndex(itemIndex);
    
    // Определяем вкладку для открытия
    const targetTab = getTabFromMenuItem(itemId);
    console.log('📱 Переключаем на вкладку:', targetTab);
    
    // Вызываем обработчик смены вкладки из props
    if (props.onTabChange) {
      props.onTabChange(targetTab);
    }
  };

  // Функция renderBlock (упрощенная версия)
  const renderBlock = (block: any, index: number) => {
    const isSelected = props.selectedBlockIndex === index;
    
    return (
      <Reorder.Item
        key={block.id}
        value={block}
        className="mb-4"
        whileDrag={{ scale: 1.05 }}
        dragConstraints={{ left: 0, right: 0 }}
      >
        <div 
          className={`p-4 border rounded-lg cursor-pointer ${
            isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
          }`}
          onClick={() => props.onBlockSelect(index)}
        >
          <div className="text-sm text-gray-600 mb-2">
            {block.type} - #{index + 1}
          </div>
          <div className="text-xs text-gray-400">
            {block.name || 'Блок без названия'}
          </div>
        </div>
      </Reorder.Item>
    );
  };

  // Функция для рендера bottom menu (фиксированного меню) ✅ ОБНОВЛЕНА
  const renderBottomMenu = (menuSettings: any) => {
    if (!menuSettings?.enabled || !menuSettings?.items) {
      return null;
    }

    console.log('🎯 Рендер меню:', menuSettings);

    const menuProps = {
      items: menuSettings.items,
      selectedIndex: selectedMenuIndex,
      onItemClick: handleMenuItemClick,
      primaryColor: menuSettings.primaryColor,
      backgroundColor: menuSettings.backgroundColor,
      waveColor: menuSettings.waveColor,
      glowColor: menuSettings.glowColor,
      shadowColor: menuSettings.shadowColor,
      animation: menuSettings.animation,
      data: menuSettings // Добавляем data для FullwidthWave
    };

    let MenuComponent = null;
    switch (menuSettings.type) {
      case 'floating-modern':
        MenuComponent = FloatingModern;
        break;
      case 'fullwidth-wave':
        MenuComponent = FullwidthWave;
        break;
      default:
        return null;
    }

    return (
      <BottomMenuContainer enabled={true}>
        <MenuComponent {...menuProps} />
      </BottomMenuContainer>
    );
  };

  // Проверяем, нужно ли показать специальный режим превью
  const showSpecialPreview = isTelegramMode || isProductPageMode || isCartMode || isProfileMode || isCheckoutMode || isCategoriesMode;

  return (
    <PhoneFrame
      currentTheme={currentTheme}
      onThemeToggle={toggleTheme}
      globalBackground={props.globalBackground}
      isDragOver={isDragOver}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {showSpecialPreview ? (
        <PreviewModes
          activeTab={props.activeTab}
        />
      ) : (
        <>
          {/* Контент с блоками */}
          <div
            className="p-4 pb-0" // БЕЗ НИЖНЕГО ОТСТУПА
            style={{
              minHeight: '200px',
              paddingBottom: props.pageSettings?.menu?.enabled ? '70px' : '16px', // Отступ только для меню
            }}
          >
            {props.blocks && props.blocks.length > 0 ? (
              <Reorder.Group
                axis="y"
                values={props.blocks}
                onReorder={props.onBlocksReorder || (() => {})}
                className="space-y-4"
              >
                {props.blocks.map((block, index) => renderBlock(block, index))}
              </Reorder.Group>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center opacity-60">
                <PlusIcon className="w-12 h-12 mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">
                  Добавьте первый блок
                </h3>
                <p className="text-sm text-gray-500">
                  Перетащите блок из левой панели или нажмите на него
                </p>
              </div>
            )}
          </div>

          {/* Рендерим меню */}
          {props.pageSettings?.menu && renderBottomMenu(props.pageSettings.menu)}
        </>
      )}
    </PhoneFrame>
  );
}