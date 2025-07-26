/**
 * 🎭 TELESHOP SSR CLIENT - React Hydration Entry Point
 * 
 * Этот файл запускается в браузере пользователя и "оживляет" статичные HTML блоки,
 * превращая их в полноценные интерактивные React компоненты с анимациями
 */

import React from 'react';
import { createRoot } from 'react-dom/client';

// 📦 Импортируем клиентские версии блоков с анимациями
const SpringSaleClient = require('@blocks/discounts/SpringSale.js');

/**
 * 🎯 Главная функция hydration
 * Автоматически находит все статичные блоки и заменяет их на живые React компоненты
 */
function hydrateBlocks() {
  console.log('🎭 TeleShop Hydration: Starting...');
  
  // 📋 Получаем данные блоков от сервера
  const blocksData = window.__BLOCKS_DATA__ || {};
  console.log('📊 Blocks data received:', blocksData);

  let hydratedCount = 0;

  // 🔍 Hydration для SpringSale блоков
  hydrateSpringSaleBlocks(blocksData, () => hydratedCount++);

  // 📈 Статистика hydration
  console.log(`✅ TeleShop Hydration complete: ${hydratedCount} blocks hydrated`);
  
  // 🎉 Уведомляем Telegram что приложение готово
  if (window.Telegram?.WebApp) {
    window.Telegram.WebApp.ready();
    console.log('📱 Telegram WebApp ready');
  }
}

/**
 * 🌸 Hydration для SpringSale блоков
 */
function hydrateSpringSaleBlocks(blocksData, onHydrated) {
  const springSaleElements = document.querySelectorAll('[data-hydrate="spring-sale"]');
  
  springSaleElements.forEach((element, index) => {
    try {
      // 📊 Извлекаем данные блока
      const blockData = JSON.parse(element.dataset.props || '{}');
      
      console.log(`🌸 Hydrating SpringSale #${index}:`, blockData);

      // 🎭 Создаем React root и рендерим интерактивный компонент
      const root = createRoot(element);
      root.render(React.createElement(SpringSaleClient, {
        data: blockData,
        key: `spring-sale-${index}`
      }));

      // 📊 Счетчик успешных hydration
      onHydrated();
      
      console.log(`✅ SpringSale #${index} hydrated successfully`);

    } catch (error) {
      console.error(`❌ Failed to hydrate SpringSale #${index}:`, error);
      
      // 🛟 Graceful degradation - оставляем статичный HTML
      element.style.opacity = '0.8';
      element.title = 'Статичная версия (ошибка загрузки анимаций)';
    }
  });
}

/**
 * 🔧 Utility функции
 */

// 📱 Детекция Telegram WebApp
function isTelegramWebApp() {
  return window.Telegram && window.Telegram.WebApp;
}

// 📊 Performance мониторинг
function measureHydrationTime() {
  const start = performance.now();
  
  return {
    end: () => {
      const duration = performance.now() - start;
      console.log(`⚡ Hydration completed in ${duration.toFixed(2)}ms`);
      return duration;
    }
  };
}

// 🎨 Telegram theme integration
function applyTelegramTheme() {
  if (isTelegramWebApp()) {
    const tg = window.Telegram.WebApp;
    
    // Применяем цветовую схему Telegram
    document.documentElement.setAttribute('data-tg-theme', tg.colorScheme || 'light');
    
    // Устанавливаем CSS переменные из Telegram
    if (tg.themeParams) {
      const root = document.documentElement;
      const params = tg.themeParams;
      
      if (params.bg_color) root.style.setProperty('--tg-theme-bg-color', params.bg_color);
      if (params.text_color) root.style.setProperty('--tg-theme-text-color', params.text_color);
      if (params.button_color) root.style.setProperty('--tg-theme-button-color', params.button_color);
      
      console.log('🎨 Telegram theme applied:', params);
    }
  }
}

/**
 * 🚀 Инициализация
 * Запускается автоматически когда DOM готов
 */
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎬 TeleShop Client starting...');
  
  // 📊 Замеряем время hydration
  const timer = measureHydrationTime();
  
  try {
    // 🎨 Применяем Telegram тему
    applyTelegramTheme();
    
    // 🎭 Запускаем hydration всех блоков
    hydrateBlocks();
    
    // ⚡ Логируем время выполнения
    timer.end();
    
    console.log('🎉 TeleShop Client initialized successfully!');
    
  } catch (error) {
    console.error('💥 TeleShop Client initialization failed:', error);
    
    // 🛟 Graceful fallback - показываем хотя бы статичную версию
    document.body.style.opacity = '1';
    document.body.classList.add('hydration-failed');
  }
});

// 🔄 Hot reload поддержка для development
if (process.env.NODE_ENV === 'development') {
  if (module.hot) {
    module.hot.accept();
    console.log('🔄 Hot reload enabled');
  }
}

export default hydrateBlocks; 