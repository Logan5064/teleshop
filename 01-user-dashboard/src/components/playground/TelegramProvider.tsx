'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useTelegramWebApp } from '../../hooks/useTelegramWebApp';

interface TelegramContextType {
  webApp: any;
  user: any;
  isLoading: boolean;
  isDarkMode: boolean;
  themeColors: {
    primary: string;
    primaryText: string;
    background: string;
    secondaryBackground: string;
    text: string;
    hint: string;
    link: string;
  };
  viewportHeight: number;
  safeViewportHeight: number;
  isAvailable: boolean;
}

const TelegramContext = createContext<TelegramContextType | null>(null);

export const useTelegram = () => {
  const context = useContext(TelegramContext);
  if (!context) {
    throw new Error('useTelegram must be used within TelegramProvider');
  }
  return context;
};

interface TelegramProviderProps {
  children: ReactNode;
}

export const TelegramProvider: React.FC<TelegramProviderProps> = ({ children }) => {
  const telegramData = useTelegramWebApp();

  // Loading state
  if (telegramData.isLoading) {
    return (
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          backgroundColor: telegramData.themeColors.background,
          color: telegramData.themeColors.text,
          fontFamily: '"Lato", system-ui, sans-serif'
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div 
            style={{
              width: '40px',
              height: '40px',
              border: `3px solid ${telegramData.themeColors.hint}`,
              borderTop: `3px solid ${telegramData.themeColors.primary}`,
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 16px'
            }}
          />
          <div style={{ color: telegramData.themeColors.hint }}>
            Initializing Telegram WebApp...
          </div>
        </div>
        
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <TelegramContext.Provider value={telegramData}>
      <div
        style={{
          backgroundColor: telegramData.themeColors.background,
          color: telegramData.themeColors.text,
          minHeight: `${telegramData.viewportHeight}px`,
          fontFamily: '"Roboto", system-ui, sans-serif' // Telegram uses Roboto
        }}
      >
        {children}
      </div>
    </TelegramContext.Provider>
  );
};

export default TelegramProvider;