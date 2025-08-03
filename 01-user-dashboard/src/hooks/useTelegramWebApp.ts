'use client';

import { useEffect, useState } from 'react';

// Telegram WebApp типы
interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    user?: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
      language_code?: string;
    };
  };
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  themeParams: {
    bg_color?: string;
    text_color?: string;
    hint_color?: string;
    link_color?: string;
    button_color?: string;
    button_text_color?: string;
    secondary_bg_color?: string;
  };
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  MainButton: {
    text: string;
    color: string;
    textColor: string;
    isVisible: boolean;
    isProgressVisible: boolean;
    isActive: boolean;
    setText(text: string): void;
    onClick(callback: () => void): void;
    offClick(callback: () => void): void;
    show(): void;
    hide(): void;
    enable(): void;
    disable(): void;
    showProgress(leaveActive?: boolean): void;
    hideProgress(): void;
  };
  BackButton: {
    isVisible: boolean;
    onClick(callback: () => void): void;
    offClick(callback: () => void): void;
    show(): void;
    hide(): void;
  };
  HapticFeedback: {
    impactOccurred(style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'): void;
    notificationOccurred(type: 'error' | 'success' | 'warning'): void;
    selectionChanged(): void;
  };
  showPopup(params: {
    title?: string;
    message: string;
    buttons?: Array<{
      id?: string;
      type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';
      text: string;
    }>;
  }, callback?: (buttonId: string) => void): void;
  showAlert(message: string, callback?: () => void): void;
  showConfirm(message: string, callback?: (confirmed: boolean) => void): void;
  ready(): void;
  expand(): void;
  close(): void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

export const useTelegramWebApp = () => {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Проверяем доступность Telegram WebApp
    if (typeof window !== 'undefined') {
      if (window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp;
        setWebApp(tg);
        setUser(tg.initDataUnsafe.user || null);
        
        // Инициализируем WebApp
        tg.ready();
        tg.expand();
        
        console.log('Telegram WebApp initialized:', {
          version: tg.version,
          platform: tg.platform,
          colorScheme: tg.colorScheme,
          viewportHeight: tg.viewportHeight,
          themeParams: tg.themeParams
        });
      } else {
        console.warn('Telegram WebApp not available, using fallback values');
        
        // Fallback для разработки вне Telegram
        const mockWebApp: TelegramWebApp = {
          initData: '',
          initDataUnsafe: {},
          version: '6.0',
          platform: 'web',
          colorScheme: 'light',
          themeParams: {
            bg_color: '#ffffff',
            text_color: '#000000',
            hint_color: '#7d849a',
            link_color: '#10b981',
            button_color: '#00824b',
            button_text_color: '#ffffff',
            secondary_bg_color: '#f8f9fa'
          },
          isExpanded: true,
          viewportHeight: 600,
          viewportStableHeight: 600,
          MainButton: {
            text: '',
            color: '#00824b',
            textColor: '#ffffff',
            isVisible: false,
            isProgressVisible: false,
            isActive: true,
            setText: (text: string) => console.log('MainButton.setText:', text),
            onClick: (callback: () => void) => console.log('MainButton.onClick:', callback),
            offClick: (callback: () => void) => console.log('MainButton.offClick:', callback),
            show: () => console.log('MainButton.show'),
            hide: () => console.log('MainButton.hide'),
            enable: () => console.log('MainButton.enable'),
            disable: () => console.log('MainButton.disable'),
            showProgress: (leaveActive?: boolean) => console.log('MainButton.showProgress:', leaveActive),
            hideProgress: () => console.log('MainButton.hideProgress')
          },
          BackButton: {
            isVisible: false,
            onClick: (callback: () => void) => console.log('BackButton.onClick:', callback),
            offClick: (callback: () => void) => console.log('BackButton.offClick:', callback),
            show: () => console.log('BackButton.show'),
            hide: () => console.log('BackButton.hide')
          },
          HapticFeedback: {
            impactOccurred: (style: string) => console.log('HapticFeedback.impactOccurred:', style),
            notificationOccurred: (type: string) => console.log('HapticFeedback.notificationOccurred:', type),
            selectionChanged: () => console.log('HapticFeedback.selectionChanged')
          },
          showPopup: (params: any, callback?: any) => {
            console.log('showPopup:', params);
            if (callback) callback('ok');
          },
          showAlert: (message: string, callback?: () => void) => {
            console.log('showAlert:', message);
            if (callback) callback();
          },
          showConfirm: (message: string, callback?: any) => {
            console.log('showConfirm:', message);
            if (callback) callback(true);
          },
          ready: () => console.log('WebApp.ready()'),
          expand: () => console.log('WebApp.expand()'),
          close: () => console.log('WebApp.close()')
        };
        
        setWebApp(mockWebApp);
      }
      
      setIsLoading(false);
    }
  }, []);

  // Хелперы для работы с темой
  const getThemeColors = () => {
    if (!webApp) return {};
    
    return {
      primary: webApp.themeParams.button_color || '#00824B',
      primaryText: webApp.themeParams.button_text_color || '#FFFFFF',
      background: webApp.themeParams.bg_color || '#FFFFFF',
      secondaryBackground: webApp.themeParams.secondary_bg_color || '#F8F9FA',
      text: webApp.themeParams.text_color || '#000000',
      hint: webApp.themeParams.hint_color || '#7D849A',
      link: webApp.themeParams.link_color || '#10B981'
    };
  };

  const isDarkMode = webApp?.colorScheme === 'dark';
  
  const safeViewportHeight = webApp ? webApp.viewportHeight - 80 : 520; // Reserve space for MainButton

  return {
    webApp,
    user,
    isLoading,
    isDarkMode,
    themeColors: getThemeColors(),
    viewportHeight: webApp?.viewportHeight || 600,
    safeViewportHeight,
    isAvailable: !!webApp
  };
};

export default useTelegramWebApp;