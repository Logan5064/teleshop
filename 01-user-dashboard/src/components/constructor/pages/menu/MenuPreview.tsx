import React, { useState } from 'react'
import TelegramHeader from '../../TelegramHeader'
import { MenuPreviewProps, AVAILABLE_MENU_ITEMS } from './types'

// Импорт компонентов меню из блоков (временно, пока не перенесем)
import { FloatingMenu } from '@blocks/menus/floating-menu'
import { WaveMenu } from '@blocks/menus/wave-menu'
import { SegmentedMenu } from '@blocks/menus/segmented-menu'
import { AnimatedMenu } from '@blocks/menus/animated-menu'
import { ShadowMenu } from '@blocks/menus/shadow-menu'
import { GlowMenu } from '@blocks/menus/glow-menu'

export default function MenuPreview({
  menuType = 'floating-menu',
  menuItems = AVAILABLE_MENU_ITEMS.slice(0, 4), // По умолчанию первые 4 пункта
  menuDesign = {},
  selectedIndex = 0,
  botName,
  className = '',
  onItemSelect
}: MenuPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(selectedIndex)

  const handleItemSelect = (index: number) => {
    setActiveIndex(index)
    onItemSelect?.(index)
  }

  // Подготавливаем данные для компонентов меню
  const menuData = {
    items: menuItems,
    selectedIndex: activeIndex,
    primaryColor: menuDesign.primaryColor || '#007bff',
    backgroundColor: menuDesign.backgroundColor || '#ffffff',
    waveColor: menuDesign.waveColor,
    glowColor: menuDesign.glowColor,
    shadowColor: menuDesign.shadowColor,
    animation: menuDesign.animation
  }

  // Рендер нужного типа меню
  const renderMenu = () => {
    const commonProps = {
      data: menuData,
      onItemSelected: handleItemSelect,
      style: {
        margin: 0,
        maxWidth: '100%',
        borderRadius: 0,
        boxShadow: '0 -2px 8px rgba(0,0,0,0.1)'
      }
    }

    switch (menuType) {
      case 'floating-menu':
        return <FloatingMenu {...commonProps} />
      
      case 'wave-menu':
        return <WaveMenu {...commonProps} />
      
      case 'segmented-menu':
        return <SegmentedMenu {...commonProps} />
      
      case 'animated-menu':
        return <AnimatedMenu {...commonProps} />
      
      case 'shadow-menu':
        return <ShadowMenu {...commonProps} />
      
      case 'glow-menu':
        return <GlowMenu {...commonProps} />
      
      default:
        return <FloatingMenu {...commonProps} />
    }
  }

  // Данные для демо страниц 
  const getDemoPageTitle = () => {
    if (activeIndex < menuItems.length) {
      return menuItems[activeIndex].title
    }
    return 'Главная'
  }

  return (
    <div className={`w-full h-full flex flex-col bg-white ${className}`}>
      {/* Telegram Header */}
      <TelegramHeader 
        botName={botName || 'TeleShop Bot'} 
        title="Меню навигации" 
      />
      
      {/* Основной контент с демо страницами */}
      <div className="flex-1 bg-gray-50 relative overflow-hidden">
        <div className="h-full pb-16 overflow-y-auto"> {/* pb-16 для места под меню */}
          
          {/* Демо контент в зависимости от выбранной страницы */}
          <div className="p-4 space-y-4">
            
            {/* Заголовок активной страницы */}
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                📍 {getDemoPageTitle()}
              </h2>
              <p className="text-sm text-gray-600">
                Вы находитесь на странице "{getDemoPageTitle()}". Меню внизу экрана позволяет переключаться между разделами.
              </p>
            </div>

            {/* Демо контент */}
            {activeIndex === 0 && ( // Главная
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <h3 className="font-medium text-gray-900 mb-2">🏠 Добро пожаловать!</h3>
                  <p className="text-sm text-gray-600">Это главная страница вашего магазина.</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <h3 className="font-medium text-gray-900 mb-2">📊 Статистика</h3>
                  <p className="text-sm text-gray-600">Здесь могут быть популярные товары, акции и новости.</p>
                </div>
              </div>
            )}

            {activeIndex === 1 && menuItems[1]?.id === 'catalog' && ( // Каталог
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <h3 className="font-medium text-gray-900 mb-2">📱 Каталог товаров</h3>
                  <p className="text-sm text-gray-600">Здесь отображается список всех ваших товаров и категорий.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 text-center">
                    <div className="text-2xl mb-1">📱</div>
                    <p className="text-xs text-gray-600">Категория 1</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 text-center">
                    <div className="text-2xl mb-1">💻</div>
                    <p className="text-xs text-gray-600">Категория 2</p>
                  </div>
                </div>
              </div>
            )}

            {menuItems.find(item => item.id === 'cart' && menuItems.indexOf(item) === activeIndex) && ( // Корзина
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <h3 className="font-medium text-gray-900 mb-2">🛒 Корзина</h3>
                  <p className="text-sm text-gray-600">Товары, добавленные в корзину.</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Товар 1</span>
                    <span className="text-sm font-medium">₽1,500</span>
                  </div>
                </div>
              </div>
            )}

            {menuItems.find(item => item.id === 'profile' && menuItems.indexOf(item) === activeIndex) && ( // Профиль
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <h3 className="font-medium text-gray-900 mb-2">👤 Профиль пользователя</h3>
                  <p className="text-sm text-gray-600">Личная информация и настройки аккаунта.</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <div className="text-sm text-gray-600">
                    <p>Имя: Покупатель</p>
                    <p>Email: user@example.com</p>
                    <p>Заказов: 5</p>
                  </div>
                </div>
              </div>
            )}

            {/* Универсальный контент для остальных страниц */}
            {!['home', 'catalog', 'cart', 'profile'].includes(menuItems[activeIndex]?.id || '') && (
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                <h3 className="font-medium text-gray-900 mb-2">
                  {menuItems[activeIndex]?.icon} {getDemoPageTitle()}
                </h3>
                <p className="text-sm text-gray-600">
                  Содержимое страницы "{getDemoPageTitle()}".
                </p>
              </div>
            )}

          </div>
        </div>

        {/* ЛИПКОЕ МЕНЮ ВНИЗУ */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          {renderMenu()}
        </div>
      </div>
    </div>
  )
}