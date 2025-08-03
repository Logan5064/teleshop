'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { OutlineIcons } from '../../icons';

interface FloatingNeonProps {
  className?: string;
}

const FloatingNeon: React.FC<FloatingNeonProps> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('dashboard');

  const menuItems = [
    { 
      id: 'dashboard', 
      label: 'Дашборд', 
      icon: OutlineIcons.Archive,
      color: '#00D4FF'
    },
    { 
      id: 'analytics', 
      label: 'Аналитика', 
      icon: OutlineIcons.Star,
      color: '#FF0080'
    },
    { 
      id: 'notifications', 
      label: 'Уведомления', 
      icon: OutlineIcons.Bell,
      color: '#FF4500',
      badge: 5
    },
    { 
      id: 'settings', 
      label: 'Настройки', 
      icon: OutlineIcons.Settings,
      color: '#00FF88'
    },
    { 
      id: 'help', 
      label: 'Помощь', 
      icon: OutlineIcons.Bookmark,
      color: '#FFD700'
    }
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    webApp?.HapticFeedback?.impactOccurred('heavy');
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
      {/* Floating Neon Menu - Wave Menu пропорции */}
      <div style={{
        height: '70px',
        maxWidth: '400px',
        width: '90%',
        background: 'linear-gradient(135deg, rgba(15,23,42,0.95) 0%, rgba(30,41,59,0.98) 100%)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        borderRadius: '35px',
        padding: '0 16px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,212,255,0.2)',
        border: '1px solid rgba(0,212,255,0.3)',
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
              {/* Icon - Wave Menu стиль с неоновым эффектом */}
              <div style={{
                fontSize: '24px',
                color: isActive ? item.color : 'rgba(156,163,175,0.8)',
                transition: 'all 0.3s ease',
                filter: isActive 
                  ? `drop-shadow(0 0 8px ${item.color}) drop-shadow(0 2px 6px ${item.color}60)`
                  : 'none'
              }}>
                <item.icon size={24} />
              </div>
              
              {/* Label - Wave Menu стиль с неоновым эффектом */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? item.color : 'rgba(156,163,175,0.8)',
                textAlign: 'center',
                lineHeight: 1,
                textShadow: isActive ? `0 0 8px ${item.color}80` : 'none',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                {item.label}
              </span>

              {/* Badge - Wave Menu стиль с неоновым эффектом */}
              {item.badge && (
                <div style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  background: 'linear-gradient(135deg, #FF4500, #FF0080)',
                  color: '#FFFFFF',
                  borderRadius: '8px',
                  minWidth: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: '600',
                  boxShadow: '0 0 12px #FF4500A0, 0 2px 4px rgba(0,0,0,0.4)'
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

export default FloatingNeon;