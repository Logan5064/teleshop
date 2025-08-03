'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { FilledIcons } from '../../icons';

interface FloatingCardsProps {
  className?: string;
}

const FloatingCards: React.FC<FloatingCardsProps> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('home');

  const menuItems = [
    { 
      id: 'home', 
      label: 'Главная', 
      icon: FilledIcons.Home,
      color: '#3B82F6',
      bgGradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)'
    },
    { 
      id: 'catalog', 
      label: 'Каталог', 
      icon: FilledIcons.Folder,
      color: '#8B5CF6',
      bgGradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)'
    },
    { 
      id: 'cart', 
      label: 'Корзина', 
      icon: FilledIcons.ShoppingBag,
      color: '#EF4444',
      bgGradient: 'linear-gradient(135deg, #EF4444, #DC2626)',
      badge: 4
    },
    { 
      id: 'profile', 
      label: 'Профиль', 
      icon: FilledIcons.User,
      color: '#10B981',
      bgGradient: 'linear-gradient(135deg, #10B981, #059669)'
    }
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    webApp?.HapticFeedback?.impactOccurred('medium');
  };

  return (
    <div style={{ 
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Floating Cards Menu - Wave Menu пропорции */}
      <div style={{
        height: '70px',
        maxWidth: '400px',
        width: '90%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        position: 'relative',
        margin: '0 auto',
        gap: '8px'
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
                background: isActive
                  ? item.bgGradient
                  : (isDarkMode 
                    ? 'linear-gradient(135deg, rgba(30,30,30,0.9) 0%, rgba(45,45,45,0.95) 100%)'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.95) 100%)'),
                border: isActive 
                  ? `2px solid ${item.color}40`
                  : `2px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`,
                borderRadius: '20px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                gap: '4px',
                boxShadow: isActive
                  ? `0 8px 25px ${item.color}30, inset 0 1px 0 rgba(255,255,255,0.2)`
                  : `0 4px 15px rgba(0,0,0,${isDarkMode ? '0.2' : '0.05'}), inset 0 1px 0 rgba(255,255,255,${isDarkMode ? '0.1' : '0.5'})`,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)'
              }}
            >
              {/* Icon - Wave Menu стиль */}
              <div style={{
                fontSize: '24px',
                color: isActive ? '#FFFFFF' : item.color,
                transition: 'all 0.3s ease',
                filter: isActive ? `drop-shadow(0 2px 6px ${item.color}40)` : 'none'
              }}>
                <item.icon size={24} />
              </div>
              
              {/* Label - Wave Menu стиль */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? '#FFFFFF' : (isDarkMode ? '#E5E7EB' : '#374151'),
                textAlign: 'center',
                lineHeight: 1,
                textShadow: isActive ? '0 1px 2px rgba(0,0,0,0.3)' : 'none',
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

export default FloatingCards;