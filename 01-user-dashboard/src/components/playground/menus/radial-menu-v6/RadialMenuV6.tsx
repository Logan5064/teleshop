'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../../icons';

interface RadialMenuV6Props {
  className?: string;
}

const RadialMenuV6: React.FC<RadialMenuV6Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('home');
  const [isExpanded, setIsExpanded] = useState(true);

  const menuItems = [
    { 
      id: 'categories', 
      label: 'Каталог', 
      icon: FoodIcons.Pizza,
      color: '#FF6B6B',
      angle: 0 // top
    },
    { 
      id: 'search', 
      label: 'Поиск', 
      icon: InterfaceIcons.Search,
      color: '#4ECDC4',
      angle: 72 // 72 degrees clockwise
    },
    { 
      id: 'favorites', 
      label: 'Избранное', 
      icon: InterfaceIcons.Star,
      color: '#FFE66D',
      angle: 144 // 144 degrees clockwise
    },
    { 
      id: 'cart', 
      label: 'Корзина', 
      icon: InterfaceIcons.Basket,
      color: '#FF9F43',
      angle: 216 // 216 degrees clockwise
    },
    { 
      id: 'profile', 
      label: 'Профиль', 
      icon: InterfaceIcons.User,
      color: '#A8E6CF',
      angle: 288 // 288 degrees clockwise
    }
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    webApp?.HapticFeedback?.impactOccurred('medium');
  };

  const handleCenterClick = () => {
    setIsExpanded(!isExpanded);
    webApp?.HapticFeedback?.impactOccurred('heavy');
  };

  const getItemPosition = (angle: number, radius: number) => {
    const radian = (angle - 90) * (Math.PI / 180); // -90 to start from top
    const x = Math.cos(radian) * radius;
    const y = Math.sin(radian) * radius;
    return { x, y };
  };

  return (
    <div style={{ 
      width: '100%',
      maxWidth: '390px',
      margin: '0 auto',
      height: '280px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif',
      position: 'relative'
    }}>
      {/* Background Circle */}
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: isDarkMode 
          ? 'radial-gradient(circle, rgba(45,45,45,0.3) 0%, rgba(25,25,25,0.1) 70%, transparent 100%)'
          : 'radial-gradient(circle, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.02) 70%, transparent 100%)',
        border: `1px dashed ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
        opacity: isExpanded ? 1 : 0,
        transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isExpanded ? 'scale(1)' : 'scale(0.3)'
      }} />

      {/* Menu Items */}
      {menuItems.map((item, index) => {
        const isActive = activeItem === item.id;
        const position = getItemPosition(item.angle, isExpanded ? 85 : 0);
        
        return (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            style={{
              position: 'absolute',
              background: isActive
                ? `linear-gradient(135deg, ${item.color}, ${item.color}CC)`
                : `linear-gradient(135deg, ${isDarkMode ? 'rgba(45,45,45,0.9)' : 'rgba(255,255,255,0.9)'}, ${isDarkMode ? 'rgba(25,25,25,0.95)' : 'rgba(248,250,252,0.95)'})`,
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: `2px solid ${isActive ? item.color : (isDarkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)')}`,
              borderRadius: '50%',
              width: '64px',
              height: '64px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: `translate(${position.x}px, ${position.y}px) ${isActive ? 'scale(1.1)' : 'scale(1)'}`,
              opacity: isExpanded ? 1 : 0,
              visibility: isExpanded ? 'visible' : 'hidden',
              boxShadow: isActive
                ? `0 8px 32px ${item.color}40, 0 4px 16px ${item.color}30, inset 0 1px 0 rgba(255,255,255,0.2)`
                : `0 4px 20px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,${isDarkMode ? '0.1' : '0.3'})`,
              zIndex: isActive ? 10 : 5
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = `translate(${position.x}px, ${position.y}px) scale(${isActive ? 1.15 : 1.05})`;
              e.currentTarget.style.boxShadow = `0 8px 32px ${item.color}30, 0 4px 16px ${item.color}20`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = `translate(${position.x}px, ${position.y}px) scale(${isActive ? 1.1 : 1})`;
              e.currentTarget.style.boxShadow = isActive
                ? `0 8px 32px ${item.color}40, 0 4px 16px ${item.color}30, inset 0 1px 0 rgba(255,255,255,0.2)`
                : `0 4px 20px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,${isDarkMode ? '0.1' : '0.3'})`;
            }}
          >
            <item.icon 
              size={24} 
              color={isActive ? '#FFFFFF' : item.color} 
            />
            <span style={{
              fontSize: '8px',
              fontWeight: '600',
              color: isActive ? '#FFFFFF' : themeColors.text,
              marginTop: '2px',
              textAlign: 'center'
            }}>
              {item.label}
            </span>

            {/* Active pulse effect */}
            {isActive && (
              <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${item.color}40, transparent 70%)`,
                animation: 'radialPulse 2s infinite',
                zIndex: -1
              }} />
            )}
          </button>
        );
      })}

      {/* Center Button */}
      <button
        onClick={handleCenterClick}
        style={{
          position: 'absolute',
          background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
          border: `3px solid ${isDarkMode ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.8)'}`,
          borderRadius: '50%',
          width: '80px',
          height: '80px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: `0 12px 40px ${themeColors.primary}40, 0 6px 20px ${themeColors.primary}30, inset 0 2px 4px rgba(255,255,255,0.3)`,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 20
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = `0 16px 48px ${themeColors.primary}50, 0 8px 24px ${themeColors.primary}40`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = `0 12px 40px ${themeColors.primary}40, 0 6px 20px ${themeColors.primary}30, inset 0 2px 4px rgba(255,255,255,0.3)`;
        }}
      >
        <InterfaceIcons.Home size={32} color="#FFFFFF" />
        <span style={{
          fontSize: '10px',
          fontWeight: '700',
          color: '#FFFFFF',
          marginTop: '2px',
          textAlign: 'center'
        }}>
          {isExpanded ? 'Главная' : 'МЕНЮ'}
        </span>

        {/* Center button glow */}
        <div style={{
          position: 'absolute',
          width: '120%',
          height: '120%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${themeColors.primary}30, transparent 60%)`,
          animation: 'centerGlow 3s infinite',
          zIndex: -1
        }} />
      </button>

      {/* Connection Lines */}
      {isExpanded && menuItems.map((item, index) => {
        const position = getItemPosition(item.angle, 42);
        const endPosition = getItemPosition(item.angle, 85);
        
        return (
          <div
            key={`line-${item.id}`}
            style={{
              position: 'absolute',
              width: '2px',
              height: '43px',
              background: `linear-gradient(to bottom, ${themeColors.primary}60, ${item.color}40, transparent)`,
              borderRadius: '1px',
              transform: `translate(${position.x - 1}px, ${position.y}px) rotate(${item.angle}deg)`,
              transformOrigin: 'center top',
              opacity: 0.6,
              transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
              zIndex: 1
            }}
          />
        );
      })}

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes radialPulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        
        @keyframes centerGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default RadialMenuV6;