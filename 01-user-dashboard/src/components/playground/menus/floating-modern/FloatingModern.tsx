'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { InterfaceIcons } from '../../icons';

interface FloatingModernProps {
  className?: string;
}

const FloatingModern: React.FC<FloatingModernProps> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('home');

  const menuItems = [
    { 
      id: 'home', 
      label: 'Главная', 
      icon: InterfaceIcons.Home,
      color: '#6366F1'
    },
    { 
      id: 'search', 
      label: 'Поиск', 
      icon: InterfaceIcons.Search,
      color: '#8B5CF6'
    },
    { 
      id: 'cart', 
      label: 'Корзина', 
      icon: InterfaceIcons.Basket,
      color: '#EC4899',
      badge: 3
    },
    { 
      id: 'favorites', 
      label: 'Избранное', 
      icon: InterfaceIcons.Star,
      color: '#F59E0B'
    },
    { 
      id: 'profile', 
      label: 'Профиль', 
      icon: InterfaceIcons.User,
      color: '#10B981'
    }
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    webApp?.HapticFeedback?.impactOccurred('medium');
  };

  return (
    <div style={{ 
      position: 'relative',
      width: '100%',
      height: '70px', // ФИКСИРОВАННАЯ ВЫСОТА БЕЗ ОТСТУПОВ
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0',  // ПОЛНОСТЬЮ УБИРАЕМ PADDING
      margin: '0',   // ПОЛНОСТЬЮ УБИРАЕМ MARGIN
      background: 'transparent', // ПРОЗРАЧНЫЙ ФОН
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Floating Modern Menu - Wave Menu пропорции */}
      <div style={{
        height: '70px',
        maxWidth: '400px',
        width: '90%',
        background: isDarkMode 
          ? 'linear-gradient(135deg, rgba(30,30,30,0.95) 0%, rgba(45,45,45,0.98) 100%)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.98) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '35px',
        padding: '0 16px',
        boxShadow: isDarkMode
          ? '0 8px 25px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 8px 25px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8)',
        border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        position: 'relative',
        margin: '0 auto'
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
                color: isActive ? item.color : (isDarkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'),
                transition: 'all 0.3s ease',
                filter: isActive ? `drop-shadow(0 2px 6px ${item.color}40)` : 'none'
              }}>
                <item.icon size={24} />
              </div>
              
              {/* Label - Wave Menu стиль */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? item.color : (isDarkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'),
                textAlign: 'center',
                lineHeight: 1,
                textShadow: isActive ? `0 1px 2px ${item.color}40` : 'none',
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

export default FloatingModern;