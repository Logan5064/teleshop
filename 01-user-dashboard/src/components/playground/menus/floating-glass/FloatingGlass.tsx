'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { FoodIcons } from '../../icons';

interface FloatingGlassProps {
  className?: string;
}

const FloatingGlass: React.FC<FloatingGlassProps> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('pizza');

  const menuItems = [
    { 
      id: 'pizza', 
      label: 'Пицца', 
      icon: FoodIcons.Pizza,
      color: '#FF6B35'
    },
    { 
      id: 'burger', 
      label: 'Бургеры', 
      icon: FoodIcons.Burger,
      color: '#F7931E'
    },
    { 
      id: 'coffee', 
      label: 'Кофе', 
      icon: FoodIcons.Coffee,
      color: '#8B4513',
      badge: 2
    },
    { 
      id: 'dessert', 
      label: 'Десерты', 
      icon: FoodIcons.Cake,
      color: '#E91E63'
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
      {/* Floating Glass Menu - Wave Menu пропорции */}
      <div style={{
        height: '70px',
        maxWidth: '400px',
        width: '90%',
        background: isDarkMode 
          ? 'linear-gradient(135deg, rgba(15,23,42,0.8) 0%, rgba(30,41,59,0.9) 100%)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.45) 100%)',
        backdropFilter: 'blur(40px)',
        WebkitBackdropFilter: 'blur(40px)',
        borderRadius: '35px',
        padding: '0 16px',
        boxShadow: isDarkMode
          ? '0 8px 25px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)'
          : '0 8px 25px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.9)',
        border: isDarkMode 
          ? '1px solid rgba(255,255,255,0.2)' 
          : '1px solid rgba(255,255,255,0.5)',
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
                background: isActive
                  ? `linear-gradient(135deg, ${item.color}40, ${item.color}60)`
                  : 'rgba(255,255,255,0.1)',
                border: isActive 
                  ? `1px solid ${item.color}80`
                  : '1px solid rgba(255,255,255,0.2)',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                gap: '4px',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)'
              }}
            >
              {/* Icon - Wave Menu стиль */}
              <div style={{
                fontSize: '24px',
                color: isActive ? '#FFFFFF' : (isDarkMode ? 'rgba(255,255,255,0.6)' : item.color),
                transition: 'all 0.3s ease',
                filter: isActive ? `drop-shadow(0 2px 6px ${item.color}60)` : 'none'
              }}>
                <item.icon size={24} />
              </div>
              
              {/* Label - Wave Menu стиль */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? '#FFFFFF' : (isDarkMode ? 'rgba(255,255,255,0.6)' : '#374151'),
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

export default FloatingGlass;