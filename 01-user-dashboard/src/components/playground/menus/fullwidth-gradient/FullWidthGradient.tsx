'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { InterfaceIcons } from '../../icons';

interface FullWidthGradientProps {
  className?: string;
}

const FullWidthGradient: React.FC<FullWidthGradientProps> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('catalog');

  const menuItems = [
    { 
      id: 'home', 
      label: 'Главная', 
      icon: InterfaceIcons.Home,
      color: '#FF6B6B'
    },
    { 
      id: 'catalog', 
      label: 'Каталог', 
      icon: InterfaceIcons.ViewAll,
      color: '#4ECDC4'
    },
    { 
      id: 'cart', 
      label: 'Корзина', 
      icon: InterfaceIcons.Basket,
      color: '#45B7D1',
      badge: 2
    },
    { 
      id: 'profile', 
      label: 'Профиль', 
      icon: InterfaceIcons.User,
      color: '#F7DC6F'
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
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Full Width Gradient Menu - Wave Menu пропорции */}
      <div style={{
        width: '100%',
        height: '70px',
        background: isDarkMode 
          ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: '0 16px',
        position: 'relative',
        overflow: 'hidden'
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
                  ? 'rgba(255,255,255,0.2)'
                  : 'transparent',
                border: isActive 
                  ? '1px solid rgba(255,255,255,0.3)'
                  : '1px solid transparent',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                gap: '4px',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)'
              }}
            >
              {/* Icon - Wave Menu стиль */}
              <div style={{
                fontSize: '24px',
                color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.8)',
                transition: 'all 0.3s ease',
                filter: isActive 
                  ? 'drop-shadow(0 2px 6px rgba(255,255,255,0.3))'
                  : 'none'
              }}>
                <item.icon size={24} />
              </div>
              
              {/* Label - Wave Menu стиль */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.9)',
                textAlign: 'center',
                lineHeight: 1,
                textShadow: isActive 
                  ? '0 1px 2px rgba(0,0,0,0.3)' 
                  : 'none',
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
                  background: '#FF4757',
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

export default FullWidthGradient;