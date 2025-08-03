'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../../icons';

interface DockStyleV5Props {
  className?: string;
}

const DockStyleV5: React.FC<DockStyleV5Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('home');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const menuItems = [
    { 
      id: 'categories', 
      label: 'Каталог', 
      icon: FoodIcons.Pizza,
      color: '#FF6B6B'
    },
    { 
      id: 'search', 
      label: 'Поиск', 
      icon: InterfaceIcons.Search,
      color: '#4ECDC4'
    },
    { 
      id: 'home', 
      label: 'Главная', 
      icon: InterfaceIcons.Home,
      color: themeColors.primary,
      isMain: true
    },
    { 
      id: 'favorites', 
      label: 'Избранное', 
      icon: InterfaceIcons.Star,
      color: '#FFE66D'
    },
    { 
      id: 'profile', 
      label: 'Профиль', 
      icon: InterfaceIcons.User,
      color: '#A8E6CF'
    }
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    webApp?.HapticFeedback?.impactOccurred('medium');
  };

  return (
    <div style={{ 
      width: '100%',
      maxWidth: '390px',
      margin: '0 auto',
      height: '140px',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Dock Container */}
      <div style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, rgba(45,45,45,0.95) 0%, rgba(25,25,25,0.98) 100%)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.98) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '28px',
        padding: '12px 20px',
        boxShadow: isDarkMode
          ? '0 20px 60px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 20px 60px rgba(0,0,0,0.15), 0 8px 24px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.8)',
        border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`,
        display: 'flex',
        alignItems: 'flex-end',
        gap: '8px',
        position: 'relative'
      }}>
        {/* Background glow effect */}
        <div style={{
          position: 'absolute',
          bottom: '-10px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60%',
          height: '20px',
          background: `linear-gradient(90deg, transparent, ${themeColors.primary}20, transparent)`,
          borderRadius: '50%',
          filter: 'blur(8px)'
        }} />

        {menuItems.map((item, index) => {
          const isActive = activeItem === item.id;
          const isHovered = hoveredItem === item.id;
          const isMainButton = item.isMain;
          
          // Calculate scale based on hover and active state
          let scale = 1;
          let translateY = 0;
          
          if (isMainButton) {
            scale = 1.2;
            translateY = -8;
          }
          
          if (isHovered) {
            scale = isMainButton ? 1.35 : 1.15;
            translateY = isMainButton ? -12 : -6;
          }
          
          if (isActive && !isMainButton) {
            scale = 1.1;
            translateY = -4;
          }

          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${item.color}, ${item.color}CC)`
                  : (isHovered 
                    ? `linear-gradient(135deg, ${item.color}30, ${item.color}20)`
                    : 'transparent'),
                border: 'none',
                borderRadius: '20px',
                width: isMainButton ? '64px' : '52px',
                height: isMainButton ? '64px' : '52px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: `scale(${scale}) translateY(${translateY}px)`,
                boxShadow: isActive
                  ? `0 8px 24px ${item.color}40, 0 4px 8px ${item.color}20`
                  : (isHovered 
                    ? `0 6px 20px ${item.color}30, 0 2px 8px ${item.color}15`
                    : '0 2px 8px rgba(0,0,0,0.1)'),
                position: 'relative',
                zIndex: isHovered ? 10 : 1
              }}
            >
              {/* Icon */}
              <item.icon 
                size={isMainButton ? 28 : 24} 
                color={isActive ? '#FFFFFF' : (isHovered ? item.color : themeColors.text)} 
              />
              
              {/* Label */}
              <span style={{
                fontSize: isMainButton ? '10px' : '9px',
                fontWeight: '600',
                color: isActive ? '#FFFFFF' : (isHovered ? item.color : themeColors.hint),
                marginTop: '2px',
                textAlign: 'center',
                opacity: isMainButton ? 1 : 0.9,
                transition: 'all 0.3s ease'
              }}>
                {item.label}
              </span>

              {/* Active indicator */}
              {isActive && !isMainButton && (
                <div style={{
                  position: 'absolute',
                  bottom: '-6px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  backgroundColor: item.color,
                  boxShadow: `0 0 8px ${item.color}80`
                }} />
              )}

              {/* Hover glow effect */}
              {isHovered && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '100%',
                  height: '100%',
                  background: `radial-gradient(circle, ${item.color}20, transparent 70%)`,
                  borderRadius: '50%',
                  animation: 'pulse 2s infinite',
                  zIndex: -1
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default DockStyleV5;