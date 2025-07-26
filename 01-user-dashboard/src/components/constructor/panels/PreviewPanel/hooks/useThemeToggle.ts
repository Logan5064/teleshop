import { useState, useEffect } from 'react';

export const useThemeToggle = () => {
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('light');
  const [forceRerender, setForceRerender] = useState(0);

  // Инициализация темы при монтировании (как в оригинале)
  useEffect(() => {
    document.documentElement.setAttribute('data-tg-theme', 'light');
    const root = document.documentElement;
    root.style.setProperty('--tg-theme-bg-color', '#ffffff');
    root.style.setProperty('--tg-theme-text-color', '#000000');
    root.style.setProperty('--tg-theme-hint-color', '#999999');
    root.style.setProperty('--tg-theme-secondary-bg-color', '#f4f4f5');
    root.style.setProperty('--tg-theme-section-bg-color', '#ffffff');
    root.style.setProperty('--tg-theme-section-separator-color', '#e2e8f0');
  }, []);

  const toggleTheme = () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setCurrentTheme(newTheme);
    
    document.documentElement.setAttribute('data-tg-theme', newTheme);
    
    const phoneScreen = document.querySelector('.telegram-screen');
    if (phoneScreen) {
      if (newTheme === 'dark') {
        phoneScreen.classList.add('tg-theme-dark');
      } else {
        phoneScreen.classList.remove('tg-theme-dark');
      }
    }
    
    const root = document.documentElement;
    if (newTheme === 'dark') {
      root.style.setProperty('--tg-theme-bg-color', '#1a1a1a');
      root.style.setProperty('--tg-theme-text-color', '#ffffff');
      root.style.setProperty('--tg-theme-hint-color', '#a1a1aa');
      root.style.setProperty('--tg-theme-secondary-bg-color', '#2d2d2d');
      root.style.setProperty('--tg-theme-section-bg-color', '#262626');
      root.style.setProperty('--tg-theme-section-separator-color', '#404040');
    } else {
      root.style.setProperty('--tg-theme-bg-color', '#ffffff');
      root.style.setProperty('--tg-theme-text-color', '#000000');
      root.style.setProperty('--tg-theme-hint-color', '#999999');
      root.style.setProperty('--tg-theme-secondary-bg-color', '#f4f4f5');
      root.style.setProperty('--tg-theme-section-bg-color', '#ffffff');
      root.style.setProperty('--tg-theme-section-separator-color', '#e2e8f0');
    }

    setForceRerender(prev => prev + 1);
    console.log(`🎨 Тема переключена на: ${newTheme}`);
  };

  return {
    currentTheme,
    forceRerender,
    toggleTheme
  };
}; 