'use client';

import React, { useState } from 'react';
import Script from 'next/script';
import { TelegramProvider, useTelegram } from '../../components/playground/TelegramProvider';

// Импорт новых меню
import { 
  FloatingModern,
  FloatingGlass,
  FloatingNeon,
  FloatingCards,
  FullWidthMinimal,
  FullWidthGradient,
  FullWidthSegmented,
  FullWidthModern
} from '../../components/playground/menus';

// Импорт иконок
import { 
  OutlineIcons, 
  OutlineIconsList,
  FilledIcons, 
  FilledIconsList,
  DuotoneIcons, 
  DuotoneIconsList,
  FoodIcons,
  FoodIconsList,
  InterfaceIcons,
  InterfaceIconsList
} from '../../components/playground/icons';

// Импорт кнопок и полей ввода из RN шаблона
import { RNButton, TelegramButton } from '../../components/playground/buttons';
import { RNInputField } from '../../components/playground/inputs';
import { RNHorizontalCategories } from '../../components/playground/categories';
import { RNBannerSlider } from '../../components/playground/banners';
import { RNProductCard, RNProductGrid } from '../../components/playground/products';
import { RNProfileHeader, RNPersonInfo, RNProfileMenu, ProfileV2, ProfileV3 } from '../../components/playground/profile';
import { RNEmptyCart, RNCheckoutCategory, RNOrderSummary, CartV1, CartV2, CartV3 } from '../../components/playground/cart';
import { OrderV1, OrderV2, OrderV3 } from '../../components/playground/order';
import { CategoryV1, CategoryV2, CategoryV3 } from '../../components/playground/categories-page';
import { ProductV1, ProductV2, ProductV3 } from '../../components/playground/product-page';

// Тестовый компонент для проверки размеров
import TestScreenSize from '../../components/playground/TestScreenSize';

// Типы вкладок
type TabType = 
  | 'blocks' 
  | 'menus'
  | 'icons'
  | 'profile'
  | 'test' 
  | 'cart' 
  | 'product-page' 
  | 'order-page' 
  | 'categories'
  | 'categories-page';

type BlockSubTabType = 
  | 'sliders' 
  | 'discounts' 
  | 'contacts' 
  | 'categories' 
  | 'headers'
  | 'buttons'
  | 'inputs';

// Основной компонент с логикой
function PlaygroundContent() {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  const [activeTab, setActiveTab] = useState<TabType>('test');
  const [activeBlockSubTab, setActiveBlockSubTab] = useState<BlockSubTabType>('sliders');
  const [activeProfileDesign, setActiveProfileDesign] = useState<'v1' | 'v2' | 'v3'>('v1');

  // Конфигурация главных вкладок
  const mainTabs = [
    { id: 'test' as TabType, label: '🧪 Тест размеров', icon: '🧪' },
    { id: 'blocks' as TabType, label: '🧩 Блоки', icon: '🧩' },
    { id: 'menus' as TabType, label: '📱 Меню', icon: '📱' },
    { id: 'icons' as TabType, label: '🎨 Иконки', icon: '🎨' },
    { id: 'profile' as TabType, label: '👤 Профиль', icon: '👤' },
    { id: 'cart' as TabType, label: '🛒 Корзина', icon: '🛒' },
    { id: 'product-page' as TabType, label: '📦 Страница товара', icon: '📦' },
    { id: 'order-page' as TabType, label: '📋 Страница заказа', icon: '📋' },
    { id: 'categories' as TabType, label: '📂 Категории', icon: '📂' },
    { id: 'categories-page' as TabType, label: '🍽️ Страница категорий', icon: '🍽️' }
  ];

  // Подвкладки для блоков
  const blockSubTabs = [
    { id: 'sliders' as BlockSubTabType, label: '🎠 Слайдеры' },
    { id: 'discounts' as BlockSubTabType, label: '🏷️ Акции' },
    { id: 'contacts' as BlockSubTabType, label: '📞 Контакты' },
    { id: 'categories' as BlockSubTabType, label: '📂 Категории' },
    { id: 'headers' as BlockSubTabType, label: '🎯 Шапки' },
    { id: 'buttons' as BlockSubTabType, label: '🔥 Кнопки' },
    { id: 'inputs' as BlockSubTabType, label: '📝 Поля ввода' }
  ];

  // Рендер содержимого вкладки
  const renderTabContent = () => {
    switch (activeTab) {
      case 'test':
        return (
          <div className="p-6">
            <TestScreenSize />
          </div>
        );

      case 'blocks':
        return (
          <div>
            {/* Подвкладки для блоков */}
            <div className="flex space-x-2 mb-6 border-b border-gray-200">
              {blockSubTabs.map(subTab => (
                <button
                  key={subTab.id}
                  onClick={() => setActiveBlockSubTab(subTab.id)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeBlockSubTab === subTab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {subTab.label}
                </button>
              ))}
            </div>

            {/* Содержимое подвкладки блоков */}
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">
                {blockSubTabs.find(t => t.id === activeBlockSubTab)?.label}
              </h3>
              
              {/* Рендер компонентов в зависимости от подвкладки */}
              {activeBlockSubTab === 'buttons' && (
                <div className="space-y-8">
                  <div 
                    style={{
                      backgroundColor: themeColors.background,
                      padding: '24px',
                      borderRadius: '12px',
                      border: `1px solid ${isDarkMode ? '#333' : '#E5E7EB'}`,
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    <h4 style={{ 
                      fontWeight: '600', 
                      color: themeColors.text,
                      marginBottom: '16px',
                      fontSize: '16px'
                    }}>
                      🚀 Telegram WebApp Кнопки (Адаптированные)
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                      {/* Telegram кнопки */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <h5 style={{ fontSize: '14px', fontWeight: '500', color: themeColors.hint }}>
                          Telegram Theme Colors
                        </h5>
                        <TelegramButton 
                          title="Primary Button" 
                          size="small"
                          onPress={() => console.log('Telegram Primary Small')}
                          hapticFeedback="light"
                        />
                        <TelegramButton 
                          title="Medium Telegram" 
                          size="medium"
                          onPress={() => console.log('Telegram Primary Medium')}
                          hapticFeedback="medium"
                        />
                        <TelegramButton 
                          title="Large with Haptic" 
                          size="large"
                          onPress={() => console.log('Telegram Primary Large')}
                          hapticFeedback="heavy"
                        />
                      </div>
                      
                      {/* Разные варианты */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <h5 style={{ fontSize: '14px', fontWeight: '500', color: themeColors.hint }}>
                          Telegram Variants
                        </h5>
                        <TelegramButton 
                          title="Secondary" 
                          variant="secondary"
                          onPress={() => console.log('Telegram Secondary')}
                        />
                        <TelegramButton 
                          title="Outline Style" 
                          variant="outline"
                          onPress={() => console.log('Telegram Outline')}
                        />
                        <TelegramButton 
                          title="Link Button" 
                          variant="text"
                          onPress={() => console.log('Telegram Text')}
                        />
                        <TelegramButton 
                          title="Disabled State" 
                          disabled={true}
                          onPress={() => console.log('Telegram Disabled')}
                        />
                      </div>

                      {/* MainButton Example */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <h5 style={{ fontSize: '14px', fontWeight: '500', color: themeColors.hint }}>
                          Telegram MainButton
                        </h5>
                        <div style={{ 
                          padding: '16px', 
                          backgroundColor: `${themeColors.primary}10`,
                          borderRadius: '8px',
                          border: `1px solid ${themeColors.primary}30`
                        }}>
                          <p style={{ 
                            fontSize: '12px', 
                            color: themeColors.hint,
                            margin: '0 0 12px 0'
                          }}>
                            Эта кнопка использует нативный Telegram MainButton внизу экрана:
                          </p>
                          <TelegramButton 
                            title="Activate MainButton" 
                            useMainButton={true}
                            onPress={() => {
                              webApp?.showAlert('MainButton clicked! This is native Telegram UI.');
                            }}
                            hapticFeedback="heavy"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div 
                    style={{
                      backgroundColor: themeColors.secondaryBackground,
                      padding: '24px',
                      borderRadius: '12px',
                      border: `1px solid ${isDarkMode ? '#444' : '#D1D5DB'}`,
                    }}
                  >
                    <h4 style={{ 
                      fontWeight: '600', 
                      color: themeColors.text,
                      marginBottom: '16px',
                      fontSize: '16px'
                    }}>
                      📱 React Native Кнопки (Оригинальные)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Primary кнопки */}
                      <div className="space-y-4">
                        <h5 className="text-sm font-medium text-gray-600">Primary кнопки</h5>
                        <RNButton 
                          title="Primary Small" 
                          size="small"
                          onPress={() => console.log('Primary Small')}
                        />
                        <RNButton 
                          title="Primary Medium" 
                          size="medium"
                          onPress={() => console.log('Primary Medium')}
                        />
                        <RNButton 
                          title="Primary Large" 
                          size="large"
                          onPress={() => console.log('Primary Large')}
                        />
                      </div>
                      
                      {/* Другие варианты */}
                      <div className="space-y-4">
                        <h5 className="text-sm font-medium text-gray-600">Варианты стилей</h5>
                        <RNButton 
                          title="Secondary" 
                          variant="secondary"
                          onPress={() => console.log('Secondary')}
                        />
                        <RNButton 
                          title="Outline" 
                          variant="outline"
                          onPress={() => console.log('Outline')}
                        />
                        <RNButton 
                          title="Text Button" 
                          variant="text"
                          onPress={() => console.log('Text')}
                        />
                        <RNButton 
                          title="Disabled" 
                          disabled={true}
                          onPress={() => console.log('Disabled')}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeBlockSubTab === 'inputs' && (
                <div className="space-y-8">
                  <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-4">
                      📝 Поля ввода из React Native шаблона
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-6">
                        <RNInputField 
                          title="Email"
                          placeholder="Enter your email"
                          type="email"
                        />
                        <RNInputField 
                          title="Password"
                          placeholder="Enter password"
                          type="password"
                        />
                        <RNInputField 
                          title="Phone Number"
                          placeholder="+1 (555) 123-4567"
                          type="tel"
                        />
                      </div>
                      <div className="space-y-6">
                        <RNInputField 
                          title="Name"
                          placeholder="John Doe"
                          icon={<OutlineIcons.User size={20} color="#7D849A" />}
                        />
                        <RNInputField 
                          title="Search"
                          placeholder="Search products..."
                          icon={<OutlineIcons.Search size={20} color="#7D849A" />}
                        />
                        <RNInputField 
                          title="Error State"
                          placeholder="This has an error"
                          error="This field is required"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeBlockSubTab === 'categories' && (
                <div className="space-y-8">
                  <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-4">
                      📂 Горизонтальные категории из React Native шаблона
                    </h4>
                    <div className="space-y-6">
                      {/* Вариант 1: Food категории */}
                      <div>
                        <h5 className="text-sm font-medium text-gray-600 mb-3">Food Categories</h5>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <RNHorizontalCategories
                            categories={[
                              {
                                id: 'burger',
                                title: 'Burger',
                                icon: <FoodIcons.Burger />
                              },
                              {
                                id: 'pizza',
                                title: 'Pizza',
                                icon: <FoodIcons.Pizza />
                              },
                              {
                                id: 'sushi',
                                title: 'Sushi',
                                icon: <FoodIcons.Sushi />
                              },
                              {
                                id: 'doughnut',
                                title: 'Dessert',
                                icon: <FoodIcons.Doughnut />
                              },
                              {
                                id: 'coffee',
                                title: 'Drinks',
                                icon: <FoodIcons.Coffee />
                              },
                              {
                                id: 'healthy',
                                title: 'Healthy',
                                icon: <FoodIcons.Apple />
                              }
                            ]}
                            onCategorySelect={(id) => console.log('Selected category:', id)}
                          />
                        </div>
                      </div>

                      {/* Вариант 2: Interface категории */}
                      <div>
                        <h5 className="text-sm font-medium text-gray-600 mb-3">Interface Categories</h5>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <RNHorizontalCategories
                            categories={[
                              {
                                id: 'shopping',
                                title: 'Shopping',
                                icon: <InterfaceIcons.Basket />
                              },
                              {
                                id: 'delivery',
                                title: 'Delivery',
                                icon: <InterfaceIcons.Truck />
                              },
                              {
                                id: 'location',
                                title: 'Location',
                                icon: <InterfaceIcons.MapPin />
                              },
                              {
                                id: 'contact',
                                title: 'Contact',
                                icon: <InterfaceIcons.Phone />
                              },
                              {
                                id: 'info',
                                title: 'Info',
                                icon: <InterfaceIcons.Info />
                              }
                            ]}
                            primaryColor="#10B981"
                            onCategorySelect={(id) => console.log('Selected interface category:', id)}
                          />
                        </div>
                      </div>

                      {/* Вариант 3: Custom стили */}
                      <div>
                        <h5 className="text-sm font-medium text-gray-600 mb-3">Custom Colors</h5>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <RNHorizontalCategories
                            categories={[
                              {
                                id: 'star',
                                title: 'Rating',
                                icon: <InterfaceIcons.Star />
                              },
                              {
                                id: 'gift',
                                title: 'Gifts',
                                icon: <InterfaceIcons.Gift />
                              },
                              {
                                id: 'camera',
                                title: 'Media',
                                icon: <InterfaceIcons.Camera />
                              },
                              {
                                id: 'search',
                                title: 'Search',
                                icon: <InterfaceIcons.Search />
                              }
                            ]}
                            primaryColor="#8B5CF6"
                            onCategorySelect={(id) => console.log('Selected custom category:', id)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeBlockSubTab === 'discounts' && (
                <div className="space-y-8">
                  <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-4">
                      🏷️ Баннеры акций из React Native шаблона
                    </h4>
                    <div className="space-y-6">
                      {/* Вариант 1: Градиентные баннеры */}
                      <div>
                        <h5 className="text-sm font-medium text-gray-600 mb-3">Gradient Banners</h5>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <RNBannerSlider
                            title="Hot Offers"
                            banners={[
                              {
                                id: 'pizza-deal',
                                title: 'Pizza Deal',
                                subtitle: 'Buy 2 Get 1 Free',
                                backgroundColor: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
                                textColor: '#FFFFFF',
                                discount: '-50%',
                                buttonText: 'Order Now'
                              },
                              {
                                id: 'burger-special',
                                title: 'Burger Special',
                                subtitle: 'Double Cheese Burger',
                                backgroundColor: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
                                textColor: '#FFFFFF',
                                discount: '-30%',
                                buttonText: 'Try Now'
                              },
                              {
                                id: 'sushi-combo',
                                title: 'Sushi Combo',
                                subtitle: 'Fresh & Delicious',
                                backgroundColor: 'linear-gradient(135deg, #A8E6CF 0%, #88D8A3 100%)',
                                textColor: '#2C3E50',
                                discount: '-25%',
                                buttonText: 'Get It'
                              },
                              {
                                id: 'dessert-time',
                                title: 'Dessert Time',
                                subtitle: 'Sweet & Tasty',
                                backgroundColor: 'linear-gradient(135deg, #FFB6C1 0%, #FF69B4 100%)',
                                textColor: '#FFFFFF',
                                discount: '-40%',
                                buttonText: 'Sweet Deal'
                              }
                            ]}
                            onBannerClick={(id) => console.log('Clicked banner:', id)}
                          />
                        </div>
                      </div>

                      {/* Вариант 2: Solid Color баннеры */}
                      <div>
                        <h5 className="text-sm font-medium text-gray-600 mb-3">Solid Color Banners</h5>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <RNBannerSlider
                            title="Daily Specials"
                            banners={[
                              {
                                id: 'breakfast',
                                title: 'Breakfast Menu',
                                subtitle: 'Start Your Day Right',
                                backgroundColor: '#FAA01E',
                                textColor: '#FFFFFF',
                                discount: '-20%',
                                buttonText: 'Breakfast'
                              },
                              {
                                id: 'lunch',
                                title: 'Lunch Special',
                                subtitle: 'Healthy & Fresh',
                                backgroundColor: '#2ED573',
                                textColor: '#FFFFFF',
                                discount: '-15%',
                                buttonText: 'Lunch Deal'
                              },
                              {
                                id: 'dinner',
                                title: 'Dinner Time',
                                subtitle: 'Perfect Evening',
                                backgroundColor: '#8B5CF6',
                                textColor: '#FFFFFF',
                                discount: '-35%',
                                buttonText: 'Dinner'
                              }
                            ]}
                            onBannerClick={(id) => console.log('Clicked daily special:', id)}
                          />
                        </div>
                      </div>

                      {/* Вариант 3: Минималистичные баннеры */}
                      <div>
                        <h5 className="text-sm font-medium text-gray-600 mb-3">Minimal Style</h5>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <RNBannerSlider
                            title="Weekend Deals"
                            banners={[
                              {
                                id: 'weekend1',
                                title: 'Free Delivery',
                                subtitle: 'Orders above $50',
                                backgroundColor: '#F8F9FA',
                                textColor: '#2C3E50',
                                buttonText: 'Get Free Delivery'
                              },
                              {
                                id: 'weekend2',
                                title: 'Happy Hour',
                                subtitle: '3-6 PM Daily',
                                backgroundColor: '#FFF5F5',
                                textColor: '#E53E3E',
                                discount: 'HAPPY',
                                buttonText: 'Join Now'
                              }
                            ]}
                            onBannerClick={(id) => console.log('Clicked weekend deal:', id)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeBlockSubTab !== 'buttons' && activeBlockSubTab !== 'inputs' && activeBlockSubTab !== 'categories' && activeBlockSubTab !== 'discounts' && (
                <div className="text-gray-600">
                  Здесь будут тестовые компоненты для: <strong>{activeBlockSubTab}</strong>
                  
                  {/* Placeholder для будущих компонентов */}
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300">
                      <div className="text-center text-gray-500">
                        Компонент 1<br/>
                        <small>Будет добавлен</small>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300">
                      <div className="text-center text-gray-500">
                        Компонент 2<br/>
                        <small>Будет добавлен</small>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300">
                      <div className="text-center text-gray-500">
                        Компонент 3<br/>
                        <small>Будет добавлен</small>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'menus':
        return (
          <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">🎈📱 Коллекция Меню</h3>
            <div className="text-gray-600 mb-6">
              8 профессиональных меню: 4 парящих с отступами + 4 полноширинных прижатых к краям
            </div>
            
            <div className="space-y-8">
              {/* ПАРЯЩИЕ МЕНЮ */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200">
                <h4 className="font-semibold text-gray-800 mb-4 text-center">
                  🎈 ПАРЯЩИЕ МЕНЮ (с отступами)
                </h4>
                <p className="text-gray-600 text-center mb-6">
                  Элегантные меню с отступами от краев экрана
                </p>
              </div>

              {/* FloatingModern - InterfaceIcons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    ✨ FloatingModern
                  </h4>
                  <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                    InterfaceIcons + Градиенты
                  </span>
                </div>
                <div className="bg-gray-100 rounded-lg p-8 flex justify-center">
                  <FloatingModern />
                </div>
              </div>

              {/* FloatingGlass - FoodIcons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    🔮 FloatingGlass
                  </h4>
                  <span className="text-xs bg-cyan-100 text-cyan-600 px-2 py-1 rounded">
                    FoodIcons + Glassmorphism
                  </span>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-8 flex justify-center">
                  <FloatingGlass />
                </div>
              </div>

              {/* FloatingNeon - OutlineIcons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    ⚡ FloatingNeon
                  </h4>
                  <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">
                    OutlineIcons + Неоновое свечение
                  </span>
                </div>
                <div className="bg-gray-900 rounded-lg p-8 flex justify-center">
                  <FloatingNeon />
                </div>
              </div>

              {/* FloatingCards - FilledIcons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    🎴 FloatingCards
                  </h4>
                  <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-1 rounded">
                    FilledIcons + Карточный стиль
                  </span>
                </div>
                <div className="bg-gray-50 rounded-lg p-8 flex justify-center">
                  <FloatingCards />
                </div>
              </div>

              {/* ПОЛНОШИРИННЫЕ МЕНЮ */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border-2 border-orange-200">
                <h4 className="font-semibold text-gray-800 mb-4 text-center">
                  📱 ПОЛНОШИРИННЫЕ МЕНЮ (прижатые к краям)
                </h4>
                <p className="text-gray-600 text-center mb-6">
                  Меню во всю ширину экрана как на твоих скринах
                </p>
              </div>

              {/* FullWidthMinimal - DuotoneIcons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    🔳 FullWidthMinimal
                  </h4>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    DuotoneIcons + Минимализм
                  </span>
                </div>
                <div className="bg-gray-100 rounded-lg overflow-hidden">
                  <FullWidthMinimal />
                </div>
              </div>

              {/* FullWidthGradient - InterfaceIcons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    🌈 FullWidthGradient
                  </h4>
                  <span className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-600 px-2 py-1 rounded">
                    InterfaceIcons + Градиентный фон
                  </span>
                </div>
                <div className="rounded-lg overflow-hidden">
                  <FullWidthGradient />
                </div>
              </div>

              {/* FullWidthSegmented - FoodIcons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    📊 FullWidthSegmented
                  </h4>
                  <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded">
                    FoodIcons + Сегментированный индикатор
                  </span>
                </div>
                <div className="bg-gray-100 rounded-lg overflow-hidden">
                  <FullWidthSegmented />
                </div>
              </div>

              {/* FullWidthModern - OutlineIcons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    📱 FullWidthModern
                  </h4>
                  <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                    OutlineIcons + Точно как на твоих скринах
                  </span>
                </div>
                <div className="bg-gray-100 rounded-lg overflow-hidden">
                  <FullWidthModern />
                </div>
              </div>

              {/* Сравнительная таблица */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <h4 className="font-semibold text-gray-800 mb-4">📊 Сравнение всех 8 меню</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-2 font-medium">Меню</th>
                        <th className="text-center py-2 font-medium">Тип</th>
                        <th className="text-center py-2 font-medium">Иконки</th>
                        <th className="text-center py-2 font-medium">Особенности</th>
                        <th className="text-center py-2 font-medium">Стиль</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-600">
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-medium">FloatingModern</td>
                        <td className="text-center py-2">🎈 Парящее</td>
                        <td className="text-center py-2">Interface</td>
                        <td className="text-center py-2">Градиенты + Blur</td>
                        <td className="text-center py-2">⭐⭐⭐⭐⭐</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-medium">FloatingGlass</td>
                        <td className="text-center py-2">🎈 Парящее</td>
                        <td className="text-center py-2">Food</td>
                        <td className="text-center py-2">Glassmorphism</td>
                        <td className="text-center py-2">⭐⭐⭐⭐⭐</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-medium">FloatingNeon</td>
                        <td className="text-center py-2">🎈 Парящее</td>
                        <td className="text-center py-2">Outline</td>
                        <td className="text-center py-2">Неоновое свечение</td>
                        <td className="text-center py-2">⭐⭐⭐⭐⭐</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-medium">FloatingCards</td>
                        <td className="text-center py-2">🎈 Парящее</td>
                        <td className="text-center py-2">Filled</td>
                        <td className="text-center py-2">Карточки + Анимации</td>
                        <td className="text-center py-2">⭐⭐⭐⭐⭐</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-medium">FullWidthMinimal</td>
                        <td className="text-center py-2">📱 Полная ширина</td>
                        <td className="text-center py-2">Duotone</td>
                        <td className="text-center py-2">Минимализм</td>
                        <td className="text-center py-2">⭐⭐⭐⭐</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-medium">FullWidthGradient</td>
                        <td className="text-center py-2">📱 Полная ширина</td>
                        <td className="text-center py-2">Interface</td>
                        <td className="text-center py-2">Градиентный фон</td>
                        <td className="text-center py-2">⭐⭐⭐⭐⭐</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-medium">FullWidthSegmented</td>
                        <td className="text-center py-2">📱 Полная ширина</td>
                        <td className="text-center py-2">Food</td>
                        <td className="text-center py-2">Анимированный индикатор</td>
                        <td className="text-center py-2">⭐⭐⭐⭐⭐</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-medium">FullWidthModern</td>
                        <td className="text-center py-2">📱 Полная ширина</td>
                        <td className="text-center py-2">Outline</td>
                        <td className="text-center py-2">Как на твоих скринах</td>
                        <td className="text-center py-2">⭐⭐⭐⭐⭐</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );

      case 'icons':
        return (
          <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">🎨 Наборы Иконок</h3>
            <div className="text-gray-600 mb-6">
              5 наборов иконок: 3 базовых набора + {FoodIconsList.length} иконок еды + {InterfaceIconsList.length} UI иконок из React Native шаблона
            </div>
            
            <div className="space-y-8">
              {/* Outline Icons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    📝 Outline Icons - Контурные
                  </h4>
                  <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                    {OutlineIconsList.length} иконок
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-4">
                  {OutlineIconsList.map((iconName) => {
                    const IconComponent = OutlineIcons[iconName];
                    return (
                      <div 
                        key={iconName}
                        className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                        onClick={() => navigator.clipboard.writeText(iconName)}
                        title={`Click to copy: ${iconName}`}
                      >
                        <IconComponent size={24} color="#374151" />
                        <span className="text-xs text-gray-600 mt-2 text-center group-hover:text-gray-800">
                          {iconName}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Filled Icons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    ⚫ Filled Icons - Заливные
                  </h4>
                  <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                    {FilledIconsList.length} иконок
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-4">
                  {FilledIconsList.map((iconName) => {
                    const IconComponent = FilledIcons[iconName];
                    return (
                      <div 
                        key={iconName}
                        className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                        onClick={() => navigator.clipboard.writeText(iconName)}
                        title={`Click to copy: ${iconName}`}
                      >
                        <IconComponent size={24} color="#374151" />
                        <span className="text-xs text-gray-600 mt-2 text-center group-hover:text-gray-800">
                          {iconName}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Duotone Icons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    🎨 Duotone Icons - Двухцветные
                  </h4>
                  <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">
                    {DuotoneIconsList.length} иконок
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-4">
                  {DuotoneIconsList.map((iconName) => {
                    const IconComponent = DuotoneIcons[iconName];
                    return (
                      <div 
                        key={iconName}
                        className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                        onClick={() => navigator.clipboard.writeText(iconName)}
                        title={`Click to copy: ${iconName}`}
                      >
                        <IconComponent 
                          size={24} 
                          primaryColor="#374151" 
                          secondaryColor="#10B981" 
                        />
                        <span className="text-xs text-gray-600 mt-2 text-center group-hover:text-gray-800">
                          {iconName}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Food Icons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    🍔 Food Icons - Иконки еды из RN шаблона
                  </h4>
                  <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">
                    {FoodIconsList.length} иконок
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-4">
                  {FoodIconsList.map((iconData) => {
                    const IconComponent = iconData.component;
                    return (
                      <div 
                        key={iconData.name}
                        className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                        onClick={() => navigator.clipboard.writeText(`FoodIcons.${iconData.name}`)}
                        title={`Click to copy: FoodIcons.${iconData.name} | Category: ${iconData.category}`}
                      >
                        <IconComponent size={24} />
                        <span className="text-xs text-gray-600 mt-2 text-center group-hover:text-gray-800">
                          {iconData.name}
                        </span>
                        <span className="text-xs text-gray-400 text-center">
                          {iconData.category}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interface Icons */}
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    ⚙️ Interface Icons - UI иконки из RN шаблона
                  </h4>
                  <span className="text-xs bg-teal-100 text-teal-600 px-2 py-1 rounded">
                    {InterfaceIconsList.length} иконок
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-4">
                  {InterfaceIconsList.map((iconData) => {
                    const IconComponent = iconData.component;
                    return (
                      <div 
                        key={iconData.name}
                        className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                        onClick={() => navigator.clipboard.writeText(`InterfaceIcons.${iconData.name}`)}
                        title={`Click to copy: InterfaceIcons.${iconData.name} | Category: ${iconData.category}`}
                      >
                        <IconComponent size={24} color="#374151" />
                        <span className="text-xs text-gray-600 mt-2 text-center group-hover:text-gray-800">
                          {iconData.name}
                        </span>
                        <span className="text-xs text-gray-400 text-center">
                          {iconData.category}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Инструкция по использованию */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h4 className="font-semibold text-blue-800 mb-3">
                  💡 Как использовать иконки
                </h4>
                <div className="space-y-3 text-sm text-blue-700">
                  <div>
                    <strong>1. Импорт:</strong>
                    <pre className="bg-blue-100 p-2 rounded mt-1 text-xs overflow-x-auto">
{`import { OutlineIcons } from '@/components/playground/icons';`}
                    </pre>
                  </div>
                  <div>
                    <strong>2. Использование:</strong>
                    <pre className="bg-blue-100 p-2 rounded mt-1 text-xs overflow-x-auto">
{`<OutlineIcons.Home size={24} color="#374151" />`}
                    </pre>
                  </div>
                  <div>
                    <strong>3. Duotone иконки:</strong>
                    <pre className="bg-blue-100 p-2 rounded mt-1 text-xs overflow-x-auto">
{`<DuotoneIcons.Heart 
  size={24} 
  primaryColor="#374151" 
  secondaryColor="#10B981" 
/>`}
                    </pre>
                  </div>
                  <div className="text-xs text-blue-600">
                    💾 <strong>Клик по иконке</strong> копирует её название в буфер обмена
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'product-page':
        return (
          <div>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: themeColors.text,
              marginBottom: '24px'
            }}>
              📦 Страница товара - 3 варианта дизайна
            </h3>
            
            {/* Design Selector */}
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '24px',
              padding: '0 8px'
            }}>
              {[
                { id: 'v1', label: '📱 Telegram Native', desc: 'Классическая карточка' },
                { id: 'v2', label: '💎 Premium Cards', desc: 'Премиум товары' },
                { id: 'v3', label: '⚡ Minimal Elite', desc: 'Элитный минимализм' }
              ].map((design, index) => (
                <div
                  key={design.id}
                  style={{
                    flex: 1,
                    padding: '12px 8px',
                    backgroundColor: themeColors.primary + '20',
                    color: themeColors.text,
                    border: `1px solid ${themeColors.primary}30`,
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'center',
                    lineHeight: '1.3'
                  }}
                >
                  <div style={{ marginBottom: '2px' }}>{design.label}</div>
                  <div style={{ 
                    fontSize: '10px',
                    opacity: 0.8
                  }}>
                    {design.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Product Page Variants */}
            <div style={{
              display: 'grid',
              gap: '32px'
            }}>
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  📱 ProductV1 - Telegram Native
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <ProductV1 />
                </div>
              </div>
              
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  💎 ProductV2 - Premium Cards
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <ProductV2 />
                </div>
              </div>
              
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  ⚡ ProductV3 - Minimal Elite
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <ProductV3 />
                </div>
              </div>
            </div>
            
            {/* Original RN Components */}
            <div style={{ marginTop: '48px' }}>
              <h4 style={{ 
                color: themeColors.text, 
                marginBottom: '16px',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                📦 Карточки из RN Template
              </h4>
              <div style={{
                display: 'grid',
                gap: '24px'
              }}>
                <div>
                  <h5 style={{ color: themeColors.hint, marginBottom: '12px', fontSize: '14px' }}>Одиночная карточка</h5>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <RNProductCard
                      product={{
                        id: '1',
                        name: 'Карамельный торт с ягодами',
                        price: '450',
                        weight: '350',
                        addedToCart: false,
                        rating: '4.8',
                        discount: '-20%'
                      }}
                      onProductClick={(id) => webApp?.showAlert(`Клик по товару: ${id}`)}
                      onAddToCart={(id) => webApp?.showAlert(`Добавлено в корзину: ${id}`)}
                    />
                  </div>
                </div>
                
                <div>
                  <h5 style={{ color: themeColors.hint, marginBottom: '12px', fontSize: '14px' }}>Сетка товаров</h5>
                  <RNProductGrid
                    products={[
                      {
                        id: '1',
                        name: 'Торт с карамелью',
                        price: '450',
                        weight: '350',
                        addedToCart: false,
                        rating: '4.8',
                        discount: '-20%'
                      },
                      {
                        id: '2',
                        name: 'Чизкейк с шоколадом',
                        price: '550',
                        weight: '350',
                        addedToCart: true,
                        rating: '4.9'
                      },
                      {
                        id: '3',
                        name: 'Шоколадный торт',
                        price: '650',
                        weight: '350',
                        addedToCart: false,
                        originalPrice: '800',
                        discount: '-22%'
                      },
                      {
                        id: '4',
                        name: 'Мороженое с карамелью',
                        price: '320',
                        weight: '250',
                        addedToCart: false,
                        rating: '4.7'
                      }
                    ]}
                    containerWidth={350}
                    columns={2}
                    gap={16}
                    onProductClick={(id) => webApp?.showAlert(`Клик по товару: ${id}`)}
                    onAddToCart={(id) => webApp?.showAlert(`Добавлено: ${id}`)}
                    onRemoveFromCart={(id) => webApp?.showAlert(`Удалено: ${id}`)}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div>
            {/* Design Selector */}
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '16px',
              padding: '0 8px'
            }}>
              {[
                { id: 'v1' as const, label: '📱 Telegram Native', desc: 'Стандартный вид' },
                { id: 'v2' as const, label: '🎨 Premium Cards', desc: 'С карточками' },
                { id: 'v3' as const, label: '✨ Minimal Elite', desc: 'Минимализм' }
              ].map((design) => (
                <button
                  key={design.id}
                  onClick={() => {
                    setActiveProfileDesign(design.id);
                    webApp?.HapticFeedback?.selectionChanged();
                  }}
                  style={{
                    flex: 1,
                    padding: '12px 8px',
                    backgroundColor: activeProfileDesign === design.id 
                      ? themeColors.primary 
                      : 'transparent',
                    color: activeProfileDesign === design.id 
                      ? themeColors.primaryText 
                      : themeColors.text,
                    border: `1px solid ${activeProfileDesign === design.id 
                      ? themeColors.primary 
                      : (isDarkMode ? '#3A3A3A' : '#E5E7EB')}`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'center',
                    lineHeight: '1.3'
                  }}
                >
                  <div style={{ marginBottom: '2px' }}>{design.label}</div>
                  <div style={{ 
                    fontSize: '10px',
                    opacity: 0.8
                  }}>
                    {design.desc}
                  </div>
                </button>
              ))}
            </div>

            {/* Profile Designs */}
            {activeProfileDesign === 'v1' && (
              <div style={{ 
                width: '100%',
                maxWidth: '390px',
                margin: '0 auto',
                backgroundColor: themeColors.background,
                minHeight: `${safeViewportHeight}px`,
                fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
              }}>
                {/* Telegram WebApp Header */}
                <div style={{
                  padding: '12px 16px',
                  backgroundColor: themeColors.background,
                  borderBottom: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  position: 'sticky',
                  top: 0,
                  zIndex: 10
                }}>
                  <h1 style={{
                    margin: 0,
                    fontSize: '20px',
                    fontWeight: '600',
                    color: themeColors.text,
                    textAlign: 'center'
                  }}>
                    Профиль
                  </h1>
                </div>

                {/* Profile Content */}
                <div style={{ padding: '0 16px 16px 16px' }}>
                  {/* User Info Section */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '20px 0',
                    borderBottom: `1px solid ${isDarkMode ? '#2B2B2B' : '#F3F4F6'}`
                  }}>
                    <div style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: themeColors.primary,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: '16px',
                      fontSize: '28px',
                      color: themeColors.primaryText
                    }}>
                      {user?.first_name?.charAt(0) || '👤'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h2 style={{
                        margin: '0 0 4px 0',
                        fontSize: '18px',
                        fontWeight: '600',
                        color: themeColors.text
                      }}>
                        {user ? `${user.first_name}${user.last_name ? ' ' + user.last_name : ''}` : 'Иван Иванов'}
                      </h2>
                      <p style={{
                        margin: 0,
                        fontSize: '15px',
                        color: themeColors.hint
                      }}>
                        {user?.username ? `@${user.username}` : '@username'}
                      </p>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div style={{ paddingTop: '8px' }}>
                    {[
                      { icon: <InterfaceIcons.Clipboard size={20} color={themeColors.primary} />, title: 'Мои заказы', subtitle: '3 активных заказа' },
                      { icon: <InterfaceIcons.Camera size={20} color={themeColors.primary} />, title: 'Способы оплаты', subtitle: 'Банковская карта' },
                      { icon: <InterfaceIcons.MapPin size={20} color={themeColors.primary} />, title: 'Адреса доставки', subtitle: '2 сохраненных адреса' },
                      { icon: <InterfaceIcons.Gift size={20} color={themeColors.primary} />, title: 'Промокоды', subtitle: '1 доступный' },
                      { icon: <InterfaceIcons.Check size={20} color={themeColors.primary} />, title: 'Уведомления', subtitle: 'Включены' },
                      { icon: <InterfaceIcons.Info size={20} color={themeColors.primary} />, title: 'Поддержка', subtitle: 'Помощь и FAQ' },
                    ].map((item, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          webApp?.HapticFeedback?.selectionChanged();
                          webApp?.showAlert(`Открыт раздел: ${item.title}`);
                        }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          padding: '16px 0',
                          border: 'none',
                          backgroundColor: 'transparent',
                          cursor: 'pointer',
                          borderBottom: index < 5 ? `1px solid ${isDarkMode ? '#2B2B2B' : '#F3F4F6'}` : 'none'
                        }}
                      >
                        <div style={{
                          marginRight: '16px',
                          width: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {item.icon}
                        </div>
                        <div style={{ flex: 1, textAlign: 'left' }}>
                          <div style={{
                            fontSize: '16px',
                            fontWeight: '500',
                            color: themeColors.text,
                            marginBottom: '2px'
                          }}>
                            {item.title}
                          </div>
                          <div style={{
                            fontSize: '14px',
                            color: themeColors.hint
                          }}>
                            {item.subtitle}
                          </div>
                        </div>
                        <div style={{
                          fontSize: '16px',
                          color: themeColors.hint
                        }}>
                          →
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Logout Button */}
                  <button
                    onClick={() => {
                      webApp?.HapticFeedback?.impactOccurred('medium');
                      webApp?.showConfirm('Вы действительно хотите выйти?', (confirmed: boolean) => {
                        if (confirmed) {
                          webApp?.close();
                        }
                      });
                    }}
                    style={{
                      width: '100%',
                      padding: '16px',
                      marginTop: '24px',
                      backgroundColor: 'transparent',
                      border: `1px solid ${themeColors.hint}40`,
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#EF4444',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    <InterfaceIcons.Cross size={16} color="#EF4444" />
                    Выйти из аккаунта
                  </button>

                  {/* Version Info */}
                  <div style={{
                    textAlign: 'center',
                    padding: '24px 0 80px 0',
                    fontSize: '12px',
                    color: themeColors.hint
                  }}>
                    Версия 1.0.0 • Telegram WebApp
                  </div>
                </div>
              </div>
            )}

            {activeProfileDesign === 'v2' && <ProfileV2 />}
            {activeProfileDesign === 'v3' && <ProfileV3 />}
          </div>
        );

      case 'cart':
        return (
          <div>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: themeColors.text,
              marginBottom: '24px'
            }}>
              🛒 Корзина - 3 варианта дизайна
            </h3>
            
            {/* Design Selector */}
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '24px',
              padding: '0 8px'
            }}>
              {[
                { id: 'v1', label: '📱 Telegram Native', desc: 'Стандартная корзина' },
                { id: 'v2', label: '💎 Premium Cards', desc: 'С градиентами' },
                { id: 'v3', label: '⚡ Minimal Elite', desc: 'Минимализм' }
              ].map((design, index) => (
                <div
                  key={design.id}
                  style={{
                    flex: 1,
                    padding: '12px 8px',
                    backgroundColor: themeColors.primary + '20',
                    color: themeColors.text,
                    border: `1px solid ${themeColors.primary}30`,
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'center',
                    lineHeight: '1.3'
                  }}
                >
                  <div style={{ marginBottom: '2px' }}>{design.label}</div>
                  <div style={{ 
                    fontSize: '10px',
                    opacity: 0.8
                  }}>
                    {design.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Variants */}
            <div style={{
              display: 'grid',
              gap: '32px'
            }}>
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  📱 CartV1 - Telegram Native
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <CartV1 />
                </div>
              </div>
              
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  💎 CartV2 - Premium Cards
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <CartV2 />
                </div>
              </div>
              
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  ⚡ CartV3 - Minimal Elite
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <CartV3 />
                </div>
              </div>
            </div>
            
            {/* Original Empty States */}
            <div style={{ marginTop: '48px' }}>
              <h4 style={{ 
                color: themeColors.text, 
                marginBottom: '16px',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                📭 Пустые состояния (из RN Template)
              </h4>
              <div style={{
                display: 'grid',
                gap: '24px'
              }}>
                <div>
                  <h5 style={{ color: themeColors.hint, marginBottom: '12px', fontSize: '14px' }}>Пустая корзина</h5>
                  <RNEmptyCart 
                    title="Корзина пуста"
                    subtitle="Добавьте товары из каталога"
                    actionText="К покупкам"
                    onActionPress={() => webApp?.showAlert('Переход к каталогу')}
                  />
                </div>
                
                <div>
                  <h5 style={{ color: themeColors.hint, marginBottom: '12px', fontSize: '14px' }}>Пустое избранное</h5>
                  <RNEmptyCart 
                    title="Нет избранных товаров"
                    subtitle="Сохраняйте понравившиеся товары"
                    actionText="Смотреть товары"
                    onActionPress={() => webApp?.showAlert('Переход к товарам')}
                  />
                </div>
                
                <div>
                  <h5 style={{ color: themeColors.hint, marginBottom: '12px', fontSize: '14px' }}>Нет заказов</h5>
                  <RNEmptyCart 
                    title="Заказов пока нет"
                    subtitle="Здесь появится история ваших заказов"
                    actionText="Сделать заказ"
                    onActionPress={() => webApp?.showAlert('Переход к меню')}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'order-page':
        return (
          <div>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: themeColors.text,
              marginBottom: '24px'
            }}>
              📋 Оформление заказа - 3 варианта дизайна
            </h3>
            
            {/* Design Selector */}
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '24px',
              padding: '0 8px'
            }}>
              {[
                { id: 'v1', label: '📱 Telegram Native', desc: 'Классический стиль' },
                { id: 'v2', label: '💎 Premium Cards', desc: 'Премиум дизайн' },
                { id: 'v3', label: '⚡ Minimal Elite', desc: 'Минимализм' }
              ].map((design, index) => (
                <div
                  key={design.id}
                  style={{
                    flex: 1,
                    padding: '12px 8px',
                    backgroundColor: themeColors.primary + '20',
                    color: themeColors.text,
                    border: `1px solid ${themeColors.primary}30`,
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'center',
                    lineHeight: '1.3'
                  }}
                >
                  <div style={{ marginBottom: '2px' }}>{design.label}</div>
                  <div style={{ 
                    fontSize: '10px',
                    opacity: 0.8
                  }}>
                    {design.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Variants */}
            <div style={{
              display: 'grid',
              gap: '32px'
            }}>
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  📱 OrderV1 - Telegram Native
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <OrderV1 />
                </div>
              </div>
              
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  💎 OrderV2 - Premium Cards
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <OrderV2 />
                </div>
              </div>
              
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  ⚡ OrderV3 - Minimal Elite
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <OrderV3 />
                </div>
              </div>
            </div>
            
            {/* Original RN Components */}
            <div style={{ marginTop: '48px' }}>
              <h4 style={{ 
                color: themeColors.text, 
                marginBottom: '16px',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                📦 Компоненты из RN Template
              </h4>
              <div style={{
                display: 'grid',
                gap: '24px'
              }}>
                <div>
                  <h5 style={{ color: themeColors.hint, marginBottom: '12px', fontSize: '14px' }}>Категории заказа</h5>
                  <RNCheckoutCategory
                    icon={<InterfaceIcons.Clipboard size={20} color={themeColors.primary} />}
                    title="Мой заказ"
                    description="3 товара на сумму 970 ₽"
                    mapPinIcon={<InterfaceIcons.MapPin size={16} color={themeColors.hint} />}
                    price="970 ₽"
                    onPress={() => webApp?.showAlert('Просмотр заказа')}
                  />
                  <RNCheckoutCategory
                    icon={<InterfaceIcons.MapPin size={20} color={themeColors.primary} />}
                    title="Адрес доставки"
                    description="ул. Пушкина, д. 10, кв. 15"
                    onPress={() => webApp?.showAlert('Изменить адрес')}
                  />
                  <RNCheckoutCategory
                    icon={<InterfaceIcons.Camera size={20} color={themeColors.primary} />}
                    title="Способ оплаты"
                    description="Банковская карта"
                    onPress={() => webApp?.showAlert('Изменить способ оплаты')}
                  />
                </div>
                
                <div>
                  <h5 style={{ color: themeColors.hint, marginBottom: '12px', fontSize: '14px' }}>Сводка по заказу</h5>
                  <RNOrderSummary
                    items={[
                      { label: 'Товары', value: '920 ₽' },
                      { label: 'Доставка', value: '99 ₽' },
                      { label: 'Сервис', value: '29 ₽' },
                      { label: 'Итого', value: '1048 ₽', isTotal: true }
                    ]}
                    marginTop={0}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'categories-page':
        return (
          <div>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: themeColors.text,
              marginBottom: '24px'
            }}>
              🍽️ Страница категорий - 3 варианта дизайна
            </h3>
            
            {/* Design Selector */}
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '24px',
              padding: '0 8px'
            }}>
              {[
                { id: 'v1', label: '📱 Telegram Native', desc: 'Стандартный каталог' },
                { id: 'v2', label: '💎 Premium Cards', desc: 'Элитная гастрономия' },
                { id: 'v3', label: '⚡ Minimal Elite', desc: 'Минималистичное меню' }
              ].map((design, index) => (
                <div
                  key={design.id}
                  style={{
                    flex: 1,
                    padding: '12px 8px',
                    backgroundColor: themeColors.primary + '20',
                    color: themeColors.text,
                    border: `1px solid ${themeColors.primary}30`,
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'center',
                    lineHeight: '1.3'
                  }}
                >
                  <div style={{ marginBottom: '2px' }}>{design.label}</div>
                  <div style={{ 
                    fontSize: '10px',
                    opacity: 0.8
                  }}>
                    {design.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Category Variants */}
            <div style={{
              display: 'grid',
              gap: '32px'
            }}>
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  📱 CategoryV1 - Telegram Native
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <CategoryV1 />
                </div>
              </div>
              
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  💎 CategoryV2 - Premium Cards
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <CategoryV2 />
                </div>
              </div>
              
              <div>
                <h4 style={{ 
                  color: themeColors.text, 
                  marginBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  ⚡ CategoryV3 - Minimal Elite
                </h4>
                <div style={{
                  border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}>
                  <CategoryV3 />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">
              {mainTabs.find(t => t.id === activeTab)?.label}
            </h3>
            <div className="text-gray-600">
              Тестовая область для: <strong>{activeTab}</strong>
            </div>
            
            {/* Placeholder */}
            <div className="mt-4 bg-white p-8 rounded-lg border-2 border-dashed border-gray-300">
              <div className="text-center text-gray-500">
                <div className="text-4xl mb-2">🚧</div>
                <div>Компоненты будут добавлены</div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div 
      style={{ 
        minHeight: `${viewportHeight}px`,
        backgroundColor: themeColors.background,
        color: themeColors.text,
        fontFamily: '"Roboto", system-ui, sans-serif'
      }}
    >
      {/* Заголовок */}
      <div 
        style={{
          background: `linear-gradient(135deg, ${themeColors.primary}CC, ${themeColors.link}CC)`,
          color: themeColors.primaryText
        }}
      >
        <div style={{ padding: '20px 16px' }}>
          <h1 style={{ 
            fontSize: '28px', 
            fontWeight: '700', 
            margin: '0 0 8px 0',
            color: themeColors.primaryText
          }}>
            🧪 Telegram WebApp Playground
          </h1>
          <p style={{ 
            fontSize: '14px',
            opacity: 0.8,
            margin: 0,
            color: themeColors.primaryText
          }}>
            Тестовая площадка для Telegram WebApp компонентов
          </p>
        </div>
      </div>

      {/* Навигация по вкладкам */}
      <div 
        style={{
          backgroundColor: themeColors.background,
          borderBottom: `1px solid ${isDarkMode ? '#333' : '#E5E7EB'}`,
          position: 'sticky' as const,
          top: 0,
          zIndex: 10
        }}
      >
        <div style={{ padding: '0 16px' }}>
          <div style={{ 
            display: 'flex', 
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch'
          }}>
            {mainTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  webApp?.HapticFeedback?.selectionChanged();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  fontSize: '14px',
                  fontWeight: '500',
                  borderBottom: activeTab === tab.id 
                    ? `2px solid ${themeColors.primary}` 
                    : '2px solid transparent',
                  backgroundColor: activeTab === tab.id 
                    ? `${themeColors.primary}10` 
                    : 'transparent',
                  color: activeTab === tab.id 
                    ? themeColors.primary 
                    : themeColors.hint,
                  border: 'none',
                  outline: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap' as const,
                  minWidth: 'fit-content'
                }}
              >
                <span style={{ fontSize: '16px' }}>{tab.icon}</span>
                <span>{tab.label.replace(/^🧩 |📱 |👤 |🛒 |📦 |📋 |📂 |🎨 /, '')}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Содержимое */}
      <div style={{ 
        padding: '16px',
        maxHeight: `${safeViewportHeight}px`,
        overflowY: 'auto' as const
      }}>
        {renderTabContent()}
      </div>

      {/* Telegram WebApp информация */}
      <div 
        style={{
          position: 'fixed' as const,
          bottom: '16px',
          right: '16px',
          backgroundColor: isDarkMode ? '#333' : themeColors.secondaryBackground,
          color: themeColors.text,
          padding: '8px 12px',
          borderRadius: '8px',
          fontSize: '10px',
          border: `1px solid ${isDarkMode ? '#555' : '#E5E7EB'}`,
          zIndex: 1000
        }}
      >
        <div><strong>Theme:</strong> {isDarkMode ? 'Dark' : 'Light'}</div>
        <div><strong>Tab:</strong> {activeTab}</div>
        <div><strong>Height:</strong> {viewportHeight}px</div>
        {activeTab === 'blocks' && (
          <div><strong>SubTab:</strong> {activeBlockSubTab}</div>
        )}
      </div>
    </div>
  );
}

// Основной экспорт с Telegram WebApp интеграцией
export default function PlaygroundPage() {
  return (
    <>
      {/* Telegram WebApp Script */}
      <Script
        src="https://telegram.org/js/telegram-web-app.js"
        strategy="beforeInteractive"
      />
      
      {/* Telegram Provider Wrapper */}
      <TelegramProvider>
        <PlaygroundContent />
      </TelegramProvider>
    </>
  );
}