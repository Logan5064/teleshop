'use client'

import React, { useState } from 'react'
import { BlockData, BlockDataType } from '@/types/blocks'
import { GlobalBackgroundSettings } from '@/types/constructor'
import { AsymmetricalGridSettings } from '../settings/blocks/asymmetrical-grid'
import BannerCarouselSettings from '../settings/blocks/banner-carousel/BannerCarouselSettings'
import { AsymmetricalGridBlockData } from '../blocks/flutter-widgets/asymmetrical-grid/types'
import { BannerCarouselBlockData } from '../blocks/flutter-widgets/banner-carousel/types'
import { HeroBannerBlockData } from '../blocks/flutter-widgets/hero-banner/types'
import HeroBannerSettings from '../settings/blocks/hero-banner/HeroBannerSettings'
import SpringSaleSettings from '../settings/blocks/spring-sale/SpringSaleSettings'
import ContactsSettings from '../settings/blocks/basic-contacts/ContactsSettings'
import GlobalBackgroundSettingsComponent from '../settings/global/GlobalBackgroundSettings'
import MenuSettings from '../settings/blocks/MenuSettings' // 🍔 Новый импорт для настроек меню
// НОВАЯ СИСТЕМА UI ✅
import { ConstructorIcon } from '../icons'
import { Button, DangerButton, SecondaryButton } from '../ui/Button'
import { SettingsTabType } from './ActionPanel'

// Маппинг типов блоков к их компонентам настроек
const SETTINGS_COMPONENTS_MAP = {
  'asymmetrical-grid': AsymmetricalGridSettings,
  'banner-carousel': BannerCarouselSettings,
  'hero-banner': HeroBannerSettings,
  'spring-sale': SpringSaleSettings,
  'basic-contacts': ContactsSettings,
  // Здесь будут добавляться новые блоки:
  // 'product-carousel': ProductCarouselSettings,
  // 'shopping-cart': ShoppingCartSettings,
  // и т.д.
}

export interface SettingsPanelProps {
  selectedBlock: BlockData | null;
  onEditBlock: (id: string, newData: Partial<BlockDataType>) => void;
  onDeleteBlock: (blockId: string) => void;
  onDuplicateBlock: (blockId: string) => void;
  blocks: BlockData[];
  onBlockSelect: (blockId: string | null) => void;
  shopName: string;
  onShopNameChange: (name: string) => void;
  onBlockMove?: (fromIndex: number, toIndex: number) => void;
  globalBackground?: GlobalBackgroundSettings;
  onBackgroundChange?: (settings: GlobalBackgroundSettings) => void;
  activeTab?: SettingsTabType;
  onTabChange?: (tab: SettingsTabType) => void;
  // 🍔 НОВЫЕ: Поддержка bottomMenu
  bottomMenu?: BlockData | null;
  onBottomMenuUpdate?: (newData: any) => void;
  onBottomMenuDelete?: () => void;
}

export default function SettingsPanel({
  selectedBlock,
  onEditBlock,
  onDeleteBlock,
  onDuplicateBlock,
  blocks = [],
  onBlockSelect,
  shopName,
  onShopNameChange,
  onBlockMove,
  globalBackground,
  onBackgroundChange,
  activeTab = 'structure',
  onTabChange,
  bottomMenu, // 🍔 Новые параметры
  onBottomMenuUpdate,
  onBottomMenuDelete
}: SettingsPanelProps) {
  // Автопереключение на настройки при выборе блока
  React.useEffect(() => {
    if (selectedBlock && onTabChange) {
      onTabChange('settings')
    }
  }, [selectedBlock, onTabChange])

  // Функция для получения названия типа блока
  const getBlockTypeName = (type: string): string => {
    const names: Record<string, string> = {
      'asymmetrical-grid': 'Асимметричная сетка',
      'banner-carousel': 'Карусель баннеров',
      'hero-banner': 'Hero Баннеры',
      'spring-sale': 'Весенняя акция',
      'product-carousel': 'Карусель товаров',
      'banner': 'Баннер',
      'text': 'Текст',
      'button': 'Кнопка',
      'image': 'Изображение',
    }
    return names[type] || type
  }

  // Рендер настроек блока
  const renderBlockSettings = () => {
    if (!selectedBlock) {
      return (
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <ConstructorIcon name="settings" className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-700 mb-2">Блок не выбран</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Выберите блок из структуры<br/>для настройки параметров</p>
        </div>
      )
    }

    // 🌸 SPRING SALE блок
    if (selectedBlock.type === 'spring-sale') {
      const SettingsComponent = SETTINGS_COMPONENTS_MAP['spring-sale'] as React.ComponentType<any>
      const data = selectedBlock.data as any
      
      return (
        <div className="p-6 space-y-6">
          {/* ✨ СОВРЕМЕННАЯ ИНФОРМАЦИЯ О БЛОКЕ */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-md">
                  <ConstructorIcon name="spring-sale" className="text-white" size="sm" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">{getBlockTypeName(selectedBlock.type)}</h3>
                  <p className="text-xs text-gray-600 font-medium">Настройки блока</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDuplicateBlock(selectedBlock.id)}
                  className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all shadow-sm hover:shadow-md"
                  title="Дублировать блок"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
                <button
                  onClick={() => onDeleteBlock(selectedBlock.id)}
                  className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all shadow-sm hover:shadow-md"
                  title="Удалить блок"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          
          {/* ✨ КОМПОНЕНТ НАСТРОЕК В КАРТОЧКЕ */}
          <div className="bg-white rounded-xl border border-gray-200/50 shadow-sm">
            <SettingsComponent
              data={data}
              onUpdate={(updates: any) => {
                onEditBlock(selectedBlock.id, { ...data, ...updates })
              }}
              onDelete={() => onDeleteBlock(selectedBlock.id)}
            />
          </div>
        </div>
      )
    }

    // 📞 CONTACTS блок
    if (selectedBlock.type === 'basic-contacts') {
      const SettingsComponent = SETTINGS_COMPONENTS_MAP['basic-contacts'] as React.ComponentType<any>
      const data = selectedBlock.data as any
      
      return (
        <div className="p-6 space-y-6">
          {/* ✨ СОВРЕМЕННАЯ ИНФОРМАЦИЯ О БЛОКЕ */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
                  <ConstructorIcon name="settings" className="text-white" size="sm" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">{getBlockTypeName(selectedBlock.type)}</h3>
                  <p className="text-xs text-gray-600 font-medium">Настройки блока</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDuplicateBlock(selectedBlock.id)}
                  className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all shadow-sm hover:shadow-md"
                  title="Дублировать блок"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
                <button
                  onClick={() => onDeleteBlock(selectedBlock.id)}
                  className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all shadow-sm hover:shadow-md"
                  title="Удалить блок"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          
          {/* ✨ КОМПОНЕНТ НАСТРОЕК В КАРТОЧКЕ */}
          <div className="bg-white rounded-xl border border-gray-200/50 shadow-sm">
            <SettingsComponent
              data={data}
              onUpdate={(updates: any) => {
                onEditBlock(selectedBlock.id, { ...data, ...updates })
              }}
              onDelete={() => onDeleteBlock(selectedBlock.id)}
            />
          </div>
        </div>
      )
    }

    // Проверка что компонент настроек существует
    const hasSettings = SETTINGS_COMPONENTS_MAP[selectedBlock.type as keyof typeof SETTINGS_COMPONENTS_MAP]
    
    if (!hasSettings) {
      return (
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <div className="text-yellow-500 text-2xl">⚠️</div>
          </div>
          <h3 className="font-semibold text-gray-700 mb-2">Настройки недоступны</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Настройки для блока<br/>"{getBlockTypeName(selectedBlock.type)}" пока не реализованы
          </p>
        </div>
      )
    }

    // Здесь будут добавляться обработчики для других типов блоков
    return null
  }

  // Рендер настроек фона
  const renderGlobalBackground = () => {
    if (!globalBackground || !onBackgroundChange) {
      return (
        <div className="p-6 text-center">
          <div className="text-gray-400 text-lg mb-2">🎨</div>
          <h3 className="font-medium text-gray-700 mb-1">Фон недоступен</h3>
          <p className="text-sm text-gray-500">Настройки фона не переданы</p>
        </div>
      )
    }

    return (
      <div className="p-4">
        <GlobalBackgroundSettingsComponent
          globalBackground={globalBackground}
          onUpdate={onBackgroundChange}
        />
      </div>
    )
  }

  // Рендер настроек меню (bottomMenu)
  const renderMenuSettings = () => {
    if (!bottomMenu || !onBottomMenuUpdate) {
      return (
        <div className="p-6 text-center">
          <div className="text-gray-400 text-lg mb-2">🍔</div>
          <h3 className="font-medium text-gray-700 mb-1">Меню не выбрано</h3>
          <p className="text-sm text-gray-500">Добавьте меню в конструктор для настройки</p>
        </div>
      )
    }

    return (
      <div className="p-4">
        {/* Заголовок меню */}
        <div className="border-b border-gray-200 pb-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">{getBlockTypeName(bottomMenu.type)} (Bottom Navigation)</h3>
              <p className="text-sm text-gray-500">Фиксированное меню снизу экрана</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onBottomMenuDelete?.()}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                title="Удалить меню"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Компонент настроек меню */}
        <MenuSettings 
          menuData={bottomMenu.data || {}}
          onUpdateMenu={onBottomMenuUpdate}
        />
      </div>
    )
  }

  // Рендер структуры
  const renderStructure = () => {
    if (blocks.length === 0) {
      return (
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <ConstructorIcon name="no-blocks" className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-700 mb-2">Нет блоков</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Добавьте блоки из левой панели<br/>для создания дизайна</p>
        </div>
      )
    }

    return (
      <div className="p-6 space-y-3">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Структура дизайна</h3>
          <p className="text-xs text-gray-500">{blocks.length} блоков в дизайне</p>
        </div>
        
        {blocks.map((block, index) => (
          <div
            key={block.id}
            onClick={() => onBlockSelect(block.id)}
            className={`group p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
              selectedBlock?.id === block.id
                ? 'border-blue-500/50 bg-blue-50/50 shadow-md ring-2 ring-blue-500/10'
                : 'border-gray-200 hover:border-gray-300 hover:bg-white hover:shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm ${
                  selectedBlock?.id === block.id
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                    : 'bg-gradient-to-br from-gray-400 to-gray-500'
                }`}>
                  <span className="text-white text-xs font-bold">#{index + 1}</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">
                    {getBlockTypeName(block.type)}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    Позиция {index + 1} из {blocks.length}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {index > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onBlockMove?.(index, index - 1)
                    }}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="Переместить вверх"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                )}
                {index < blocks.length - 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onBlockMove?.(index, index + 1)
                    }}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="Переместить вниз"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Рендер инлайн настроек
  const renderInlineSettings = () => {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ConstructorIcon name="settings" className="w-8 h-8 text-indigo-500" />
        </div>
        <h3 className="font-semibold text-gray-700 mb-2">Инлайн настройки</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Настройки элементов<br/>прямо в превью</p>
      </div>
    )
  }

  // Рендер карточки товара
  const renderProductCard = () => {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ConstructorIcon name="product-card" className="w-8 h-8 text-purple-500" />
        </div>
        <h3 className="font-semibold text-gray-700 mb-2">Карточка товара</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Настройки отображения<br/>товаров в каталоге</p>
      </div>
    )
  }

  // Рендер корзины
  const renderCart = () => {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ConstructorIcon name="cart" className="w-8 h-8 text-orange-500" />
        </div>
        <h3 className="font-semibold text-gray-700 mb-2">Корзина</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Настройки корзины<br/>и процесса покупки</p>
      </div>
    )
  }

  // Рендер профиля
  const renderProfile = () => {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ConstructorIcon name="profile" className="w-8 h-8 text-pink-500" />
        </div>
        <h3 className="font-semibold text-gray-700 mb-2">Профиль</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Настройки профиля<br/>пользователя</p>
      </div>
    )
  }

  // Рендер оформления заказа
  const renderCheckout = () => {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ConstructorIcon name="checkout" className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="font-semibold text-gray-700 mb-2">Оформление заказа</h3>
        <p className="text-sm text-gray-500 leading-relaxed">Настройки процесса<br/>оформления заказа</p>
      </div>
    )
  }

  // Определяем что отображать
  const renderContent = () => {
    switch (activeTab) {
      case 'structure':
        return renderStructure()
      
      case 'settings':
        // Если есть выбранное меню - показываем его настройки
        if (bottomMenu) {
          return renderMenuSettings()
        }
        // Если есть выбранный обычный блок - показываем его настройки  
        return renderBlockSettings()
      
      case 'inline-settings':
        return renderInlineSettings()
      
      case 'product-card':
        return renderProductCard()
      
      case 'cart':
        return renderCart()
      
      case 'profile':
        return renderProfile()
      
      case 'checkout':
        return renderCheckout()
      
      default:
        return renderStructure()
    }
  }

  return (
    <div className="w-96 bg-gradient-to-b from-white to-gray-50/50 border-l border-gray-200/80 flex flex-col h-full shadow-xl">
      {/* ✨ СОВРЕМЕННЫЙ ЗАГОЛОВОК */}
      <div className="px-6 py-5 bg-white border-b border-gray-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-indigo-500/20">
            <ConstructorIcon name="settings" className="text-white" size="sm" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-0.5">Панель настроек</h2>
            <p className="text-xs text-gray-500 font-medium">Структура и настройки блоков</p>
          </div>
        </div>
      </div>

      {/* ✨ СОВРЕМЕННЫЕ ТАБЫ */}
      <div className="px-6 py-4 bg-white border-b border-gray-200/80">
        <div className="flex gap-1 p-1 bg-gray-100/80 rounded-xl">
          <button
            onClick={() => onTabChange?.('structure')}
            className={`flex-1 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'structure'
                ? 'bg-white text-blue-600 shadow-md ring-1 ring-blue-500/10'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${activeTab === 'structure' ? 'bg-blue-500' : 'bg-gray-400'}`}></div>
            Структура
            <span className={`px-1.5 py-0.5 text-xs font-bold rounded-full ${
              activeTab === 'structure' 
                ? 'bg-blue-100 text-blue-700' 
                : 'bg-gray-200 text-gray-600'
            }`}>
              {blocks.length}
            </span>
          </button>
          
          <button
            onClick={() => onTabChange?.('settings')}
            className={`flex-1 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'settings'
                ? 'bg-white text-green-600 shadow-md ring-1 ring-green-500/10'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${activeTab === 'settings' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
            Настройки
          </button>
        </div>
      </div>

      {/* ✨ СОДЕРЖИМОЕ С СОВРЕМЕННЫМ ДИЗАЙНОМ */}
      <div className="flex-1 overflow-y-auto bg-gray-50/30">
        {renderContent()}
      </div>
    </div>
  )
} 