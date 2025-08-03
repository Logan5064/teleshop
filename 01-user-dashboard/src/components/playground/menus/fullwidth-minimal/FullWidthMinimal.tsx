'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { DuotoneIcons } from '../../icons';

interface FullWidthMinimalProps {
  className?: string;
}

const FullWidthMinimal: React.FC<FullWidthMinimalProps> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('home');

  const menuItems = [
    { 
      id: 'home', 
      label: 'Главная', 
      icon: DuotoneIcons.Home,
      color: themeColors.primary
    },
    { 
      id: 'catalog', 
      label: 'Каталог', 
      icon: DuotoneIcons.Folder,
      color: themeColors.primary
    },
    { 
      id: 'search', 
      label: 'Поиск', 
      icon: DuotoneIcons.Search,
      color: themeColors.primary
    },
    { 
      id: 'favorites', 
      label: 'Избранное', 
      icon: DuotoneIcons.Heart,
      color: themeColors.primary,
      badge: 12
    },
    { 
      id: 'profile', 
      label: 'Профиль', 
      icon: DuotoneIcons.User,
      color: themeColors.primary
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
      {/* Full Width Minimal Menu - Wave Menu пропорции */}
      <div style={{
        width: '100%',
        height: '70px',
        background: isDarkMode 
          ? themeColors.background
          : 'rgba(255,255,255,0.98)',
        borderTop: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: '0 16px',
        position: 'relative',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)'
      }}>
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
              {/* Icon - Wave Menu стиль */}
              <div style={{
                fontSize: '24px',
                color: isActive ? themeColors.primary : themeColors.hint,
                transition: 'all 0.3s ease',
                filter: isActive ? `drop-shadow(0 2px 6px ${themeColors.primary}40)` : 'none'
              }}>
                <item.icon 
                  size={24} 
                  primaryColor={isActive ? themeColors.primary : themeColors.hint}
                  secondaryColor={isActive ? `${themeColors.primary}40` : `${themeColors.hint}30`}
                />
              </div>
              
              {/* Label - Wave Menu стиль */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? themeColors.primary : themeColors.hint,
                textAlign: 'center',
                lineHeight: 1,
                transition: 'all 0.3s ease'
              }}>
                {item.label}
              </span>

              {/* Badge - Wave Menu стиль */}
              {item.badge && (
                <div style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  background: '#EF4444',
                  color: '#FFFFFF',
                  borderRadius: '8px',
                  minWidth: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: '600',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                  {item.badge > 9 ? '9+' : item.badge}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FullWidthMinimal;