'use client';

import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { PlusIcon } from '@heroicons/react/24/outline';

// Локальные компоненты
import PhoneFrame from './components/PhoneFrame';
import BlockRenderer from './components/BlockRenderer';
import PreviewModes from './components/PreviewModes';

// Импорты для нижнего меню
import { 
  FloatingMenu, 
  WaveMenu, 
  SegmentedMenu, 
  AnimatedMenu, 
  ShadowMenu, 
  GlowMenu 
} from '@blocks/menus';

// Хуки
import { useThemeToggle } from './hooks/useThemeToggle';
import { useDragDrop } from './hooks/useDragDrop';
import { usePreviewMode } from './hooks/usePreviewMode';

// Типы
import { PreviewPanelProps } from './types';

export default function PreviewPanel(props: PreviewPanelProps) {
  const [selectedMenuIndex, setSelectedMenuIndex] = useState(0);

  console.log('🎨 PreviewPanel получил designStyle:', props.designStyle);

  // Используем хуки
  const { currentTheme, forceRerender, toggleTheme } = useThemeToggle();

  // Функция renderBlock как в оригинале
  const renderBlock = (block: any, index: number) => {
    return (
      <BlockRenderer
        blocks={[block]}
        selectedBlockIndex={props.selectedBlockIndex === index ? 0 : null}
        onBlockSelect={() => props.onBlockSelect(index)}
        globalBackground={props.globalBackground}
        currentTheme={currentTheme}
      />
    );
  };

  // Функция для рендера bottom menu (фиксированного меню) ✅ ОБНОВЛЕНА
  const renderBottomMenu = (menuBlock: any) => {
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
  const { 
    isDragOver, 
    handleDragOver, 
    handleDragEnter, 
    handleDragLeave, 
    handleDrop 
  } = useDragDrop({
    onBlockDrop: props.onBlockDrop,
    onBottomMenuSet: props.onBottomMenuSet
  });
  const {
    isTelegramMode,
    isProductPageMode,
    isCartMode,
    isProfileMode,
    isCheckoutMode,
    isCategoriesMode
  } = usePreviewMode(props.activeTab);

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
      {/* 📱 УСЛОВНОЕ ОТОБРАЖЕНИЕ: TELEGRAM ПРЕВЬЮ, СТРАНИЦА ТОВАРА, КОРЗИНА, ПРОФИЛЬ, ОФОРМЛЕНИЕ ЗАКАЗА ИЛИ КАТЕГОРИИ */}
      {showSpecialPreview ? (
        <PreviewModes
          activeTab={props.activeTab}
          inlineMessageText={props.inlineMessageText}
          inlineButtons={props.inlineButtons}
          selectedBot={props.selectedBot}
          selectedProduct={props.selectedProduct}
          showGallery={props.showGallery}
          showDescription={props.showDescription}
          showCharacteristics={props.showCharacteristics}
          showReviews={props.showReviews}
          showRelated={props.showRelated}
          buttonText={props.buttonText}
          buttonStyle={props.buttonStyle}
          designStyle={props.designStyle}
          cartStyle={props.cartStyle}
          showQuantity={props.showQuantity}
          showTotalPrice={props.showTotalPrice}
          showContinueShopping={props.showContinueShopping}
          showEmptyCartMessage={props.showEmptyCartMessage}
          cartCurrency={props.cartCurrency}
          cartItems={props.cartItems}
          profileShowAvatar={props.profileShowAvatar}
          profileShowName={props.profileShowName}
          profileShowEmail={props.profileShowEmail}
          profileShowPhone={props.profileShowPhone}
          profileShowOrderHistory={props.profileShowOrderHistory}
          profileAllowEdit={props.profileAllowEdit}
          userProfile={props.userProfile}
          checkoutRequirePhone={props.checkoutRequirePhone}
          checkoutRequireEmail={props.checkoutRequireEmail}
          checkoutRequireAddress={props.checkoutRequireAddress}
          checkoutEnableDelivery={props.checkoutEnableDelivery}
          checkoutEnablePickup={props.checkoutEnablePickup}
          checkoutPaymentMethod={props.checkoutPaymentMethod}
          checkoutAutoConfirm={props.checkoutAutoConfirm}
          checkoutItems={props.checkoutItems}
          checkoutCurrency={props.checkoutCurrency}
          categoriesShowImages={props.categoriesShowImages}
          categoriesShowDescription={props.categoriesShowDescription}
          categoriesShowProductCount={props.categoriesShowProductCount}
          categoriesShowSubcategories={props.categoriesShowSubcategories}
          categoriesLayoutStyle={props.categoriesLayoutStyle}
          categoriesColumnsCount={props.categoriesColumnsCount}
          categoriesEnableSearch={props.categoriesEnableSearch}
          categoriesEnableFilters={props.categoriesEnableFilters}
          categoriesSortBy={props.categoriesSortBy}
          categories={props.categories}
          shopId={props.shopId}
        />
      ) : (
        <div className="relative h-full overflow-y-auto">
          {/* Существующий контент с блоками */}
          <div className="min-h-full relative">
            
            <div 
              className="h-12 border-b flex items-center justify-between px-6 text-sm font-medium transition-colors duration-300"
              style={{
                backgroundColor: 'var(--tg-theme-secondary-bg-color)',
                borderBottomColor: 'var(--tg-theme-section-separator-color)',
                color: 'var(--tg-theme-text-color)'
              }}
            >
              <span>9:41</span>
              <span>TeleShop Bot</span>
              <div className="flex items-center gap-1">
                <div 
                  className="w-4 h-2 rounded-sm"
                  style={{ backgroundColor: 'var(--tg-theme-hint-color)' }}
                />
                <div 
                  className="w-6 h-3 border rounded-sm"
                  style={{ borderColor: 'var(--tg-theme-hint-color)' }}
                >
                  <div className="w-4 h-1.5 bg-green-500 rounded-sm m-0.5" />
                </div>
              </div>
            </div>

            <div 
              className={`flex-1 ${props.globalBackground?.enabled ? 'transparent-blocks' : ''}`}
              style={{ 
                height: props.bottomMenu ? 'calc(100% - 48px - 70px)' : 'calc(100% - 48px)',
                paddingBottom: props.bottomMenu ? '0' : '0'
              }}
              onDragOver={handleDragOver}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <style jsx>{`
                .transparent-blocks :global(.bg-white) {
                  background-color: transparent !important;
                }
                .transparent-blocks :global([style*="backgroundColor"]) {
                  background-color: transparent !important;
                }
              `}</style>
              
              {props.blocks.length === 0 ? (
                <div 
                  className="h-full flex flex-col items-center justify-center text-center p-8"
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--tg-theme-text-color)' }}>
                    Начните создавать
                  </h3>
                  <p className="text-sm mb-6 leading-relaxed" style={{ color: 'var(--tg-theme-hint-color)' }}>
                    Перетащите блоки из левой панели<br />
                    или нажмите на них для добавления
                  </p>
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--tg-theme-hint-color)' }}>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                    <span>Готово к добавлению блоков</span>
                  </div>
                </div>
              ) : (
                <div 
                  className="h-full overflow-y-auto pb-6"
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Reorder.Group
                    axis="y"
                    values={props.blocks}
                    onReorder={props.onBlocksReorder}
                    className="min-h-full pb-4"
                    key={`blocks-${forceRerender}`}
                  >
                    {props.blocks.map((block, index) => (
                      <Reorder.Item
                        key={block.id}
                        value={block}
                        className="relative group"
                      >
                        <motion.div
                          layoutId={block.id}
                          className={`relative transition-all duration-200 ${
                            props.selectedBlockIndex === index 
                              ? 'ring-2 ring-blue-500 ring-inset' 
                              : 'hover:ring-1 hover:ring-gray-300 hover:ring-inset'
                          }`}
                        >
                          <div className={`absolute left-2 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gray-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity ${
                            props.selectedBlockIndex === index ? 'opacity-100 bg-blue-500' : ''
                          }`} />
                          
                                                     <div className="relative">
                             {renderBlock(block, index)}
                           </div>
                          
                          {props.selectedBlockIndex === index && (
                            <div className="absolute inset-0 ring-2 ring-blue-500 ring-inset rounded-lg pointer-events-none" />
                          )}
                        </motion.div>
                      </Reorder.Item>
                    ))}
                  </Reorder.Group>
                </div>
              )}
            </div>
            
                         {/* ФИКСИРОВАННОЕ МЕНЮ СНИЗУ (как в реальных приложениях) */}
             {props.bottomMenu && (
               <div 
                 className="absolute bottom-0 left-0 right-0 z-50 group cursor-pointer"
                 style={{
                   backgroundColor: 'var(--tg-theme-bg-color)',
                   borderTop: '1px solid var(--tg-theme-section-separator-color)'
                 }}
                 onClick={() => {
                   // При клике на меню - переключаемся на настройки и очищаем выбранный блок
                   props.onBlockSelect(-1); // Особый индекс для меню 
                   // Можно добавить коллбек для переключения вкладки на настройки
                 }}
               >
                 {renderBottomMenu(props.bottomMenu)}
                 
                 {/* Кнопка удаления меню (показывается при hover) */}
                 <button
                   onClick={(e) => {
                     e.stopPropagation(); // Не вызываем клик на меню
                     props.onBottomMenuDelete();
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
             )}
            
            {isDragOver && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-blue-500/10 border-2 border-dashed border-blue-400 rounded-[2.5rem] flex items-center justify-center"
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="text-blue-600 font-medium">Отпустите для добавления блока</div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </PhoneFrame>
  );
} 