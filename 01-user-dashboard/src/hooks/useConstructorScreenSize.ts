import { useState, useEffect } from 'react';

interface ScreenSize {
  screenWidth: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  breakpoint: 'mobile' | 'tablet' | 'desktop';
}

/**
 * 🎯 Hook для правильных размеров экрана в конструкторе
 * 
 * ПРОБЛЕМА: useScreenSize возвращает window.innerWidth (1920px на десктопе)
 * РЕШЕНИЕ: Возвращаем 390px (стандарт Telegram WebApp) для конструктора
 * 
 * Использование:
 * - В конструкторе: всегда 390px (как в реальном Telegram)
 * - Вне конструктора: обычная логика (window.innerWidth)
 */
export const useConstructorScreenSize = (): ScreenSize => {
  const [screenWidth, setScreenWidth] = useState<number>(() => {
    if (typeof window === 'undefined') return 390;
    
    // 🔍 Проверяем, находимся ли мы в конструкторе
    const isInConstructor = window.location.pathname.includes('/constructor') || 
                           window.location.pathname.includes('/playground');
    
    if (isInConstructor) {
      // 📱 В конструкторе: используем стандарт Telegram WebApp
      return 390;
    } else {
      // 🖥️ Вне конструктора: обычная логика
      return window.innerWidth;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isInConstructor = window.location.pathname.includes('/constructor') || 
                           window.location.pathname.includes('/playground');

    if (isInConstructor) {
      // В конструкторе размер фиксированный
      setScreenWidth(390);
      return;
    }

    // Вне конструктора - обычная логика с resize
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 📊 Расчет breakpoints на основе screenWidth
  const isMobile = screenWidth < 768;
  const isTablet = screenWidth >= 768 && screenWidth < 1024;
  const isDesktop = screenWidth >= 1024;

  const breakpoint: 'mobile' | 'tablet' | 'desktop' = 
    isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop';

  return {
    screenWidth,
    isMobile,
    isTablet,
    isDesktop,
    breakpoint
  };
};

export default useConstructorScreenSize;