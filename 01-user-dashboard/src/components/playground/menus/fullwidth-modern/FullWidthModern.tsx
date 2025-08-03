'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { OutlineIcons } from '../../icons';

interface FullWidthModernProps {
  className?: string;
}

const FullWidthModern: React.FC<FullWidthModernProps> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('catalog');

  const menuItems = [
    { 
      id: 'home', 
      label: 'Главная', 
      icon: OutlineIcons.Home,
      color: '#2563EB'
    },
    { 
      id: 'catalog', 
      label: 'Каталог', 
      icon: OutlineIcons.Folder,
      color: '#2563EB'
    },
    { 
      id: 'cart', 
      label: 'Корзина', 
      icon: OutlineIcons.ShoppingBag,
      color: '#2563EB'
    },
    { 
      id: 'profile', 
      label: 'Профиль', 
      icon: OutlineIcons.User,
      color: '#2563EB'
    }
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    webApp?.HapticFeedback?.impactOccurred('light');
  };

  return (
    <div style={{ 
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Full Width Modern Menu - Wave Menu пропорции */}
      <div style={{
        width: '100%',
        height: '70px',
        background: isDarkMode 
          ? themeColors.background
          : '#FFFFFF',
        borderTop: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.05)' : '#E5E7EB'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: '0 16px',
        position: 'relative',
        boxShadow: isDarkMode
          ? '0 -1px 3px rgba(0,0,0,0.3)'
          : '0 -1px 3px rgba(0,0,0,0.1)'
      }}>
        {/* Highlight bar для активного элемента */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: `${(menuItems.findIndex(item => item.id === activeItem) * 100) / menuItems.length}%`,
          width: `${100 / menuItems.length}%`,
          height: '3px',
          background: '#3B82F6',
          transition: 'all 0.3s ease',
          borderRadius: '0 0 2px 2px'
        }} />

        {menuItems.map((item, index) => {
          const isActive = activeItem === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              style={{
                padding: '12px',
                minWidth: '50px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                gap: '4px'
              }}
            >
              {/* Активный фон - как на скринах но с Wave Menu размерами */}
              {isActive && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '48px',
                  height: '28px',
                  borderRadius: '14px',
                  background: '#3B82F6',
                  zIndex: 1,
                  boxShadow: '0 2px 8px rgba(59,130,246,0.3)'
                }} />
              )}

              {/* Icon - Wave Menu стиль */}
              <div style={{ 
                position: 'relative', 
                zIndex: 2,
                fontSize: '24px',
                color: isActive ? '#FFFFFF' : (isDarkMode ? '#9CA3AF' : '#6B7280'),
                transition: 'all 0.3s ease'
              }}>
                <item.icon 
                  size={24} 
                  strokeWidth={isActive ? 2 : 1.5}
                />
              </div>
              
              {/* Label - Wave Menu стиль */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? '#FFFFFF' : (isDarkMode ? '#9CA3AF' : '#6B7280'),
                textAlign: 'center',
                position: 'relative',
                zIndex: 2,
                lineHeight: 1,
                transition: 'all 0.3s ease'
              }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FullWidthModern;