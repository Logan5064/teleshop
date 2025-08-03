'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { FoodIcons } from '../../icons';

interface FullWidthSegmentedProps {
  className?: string;
}

const FullWidthSegmented: React.FC<FullWidthSegmentedProps> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('pizza');
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});
  const containerRef = useRef<HTMLDivElement>(null);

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
      label: 'Напитки', 
      icon: FoodIcons.Coffee,
      color: '#8B4513',
      badge: 7
    },
    { 
      id: 'dessert', 
      label: 'Десерты', 
      icon: FoodIcons.IceCream,
      color: '#E91E63'
    }
  ];

  // Вычисляем позицию индикатора
  useEffect(() => {
    if (!containerRef.current) return;

    const activeIndex = menuItems.findIndex(item => item.id === activeItem);
    const containerWidth = containerRef.current.offsetWidth;
    const itemWidth = containerWidth / menuItems.length;
    const leftPosition = activeIndex * itemWidth + 8; // +8 для отступа

    setIndicatorStyle({
      position: 'absolute',
      bottom: '8px',
      left: `${leftPosition}px`,
      width: `${itemWidth - 16}px`, // -16 для отступов с двух сторон
      height: '4px',
      background: `linear-gradient(90deg, ${menuItems[activeIndex]?.color}, ${menuItems[activeIndex]?.color}CC)`,
      borderRadius: '2px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: `0 2px 8px ${menuItems[activeIndex]?.color}60`,
      zIndex: 2
    });
  }, [activeItem, menuItems]);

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
      {/* Full Width Segmented Menu - Wave Menu пропорции */}
      <div 
        ref={containerRef}
        style={{
          width: '100%',
          height: '70px',
          background: isDarkMode 
            ? 'linear-gradient(180deg, #2D3748 0%, #1A202C 100%)'
            : 'linear-gradient(180deg, #F7FAFC 0%, #EDF2F7 100%)',
          borderTop: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          padding: '0 16px',
          position: 'relative',
          boxShadow: isDarkMode
            ? '0 -4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
            : '0 -4px 20px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.8)'
        }}
      >
        {/* Animated indicator */}
        <div style={indicatorStyle} />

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
                gap: '4px',
                zIndex: 3
              }}
            >
              {/* Icon - Wave Menu стиль */}
              <div style={{
                fontSize: '24px',
                color: isActive ? item.color : themeColors.hint,
                transition: 'all 0.3s ease',
                filter: isActive ? `drop-shadow(0 2px 6px ${item.color}40)` : 'none'
              }}>
                <item.icon size={24} />
              </div>
              
              {/* Label - Wave Menu стиль */}
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? item.color : themeColors.hint,
                textAlign: 'center',
                lineHeight: 1,
                transition: 'all 0.3s ease',
                textShadow: isActive ? `0 1px 2px ${item.color}40` : 'none'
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

              {/* Icon container */}
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                background: isActive 
                  ? `linear-gradient(135deg, ${item.color}, ${item.color}CC)`
                  : (isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '8px',
                border: isActive 
                  ? `2px solid ${item.color}60`
                  : `2px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                boxShadow: isActive 
                  ? `0 4px 15px ${item.color}40, inset 0 1px 0 rgba(255,255,255,0.2)`
                  : `0 2px 8px rgba(0,0,0,${isDarkMode ? '0.2' : '0.05'})`,
                transition: 'all 0.3s ease',
                position: 'relative',
                zIndex: 2
              }}>
                <item.icon 
                  size={20} 
                  color={isActive ? '#FFFFFF' : item.color} 
                />

                {/* Icon shine effect */}
                {isActive && (
                  <div style={{
                    position: 'absolute',
                    top: '2px',
                    left: '2px',
                    right: '2px',
                    bottom: '2px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.3), transparent 50%)',
                    pointerEvents: 'none'
                  }} />
                )}
              </div>
              
              {/* Label */}
              <span style={{
                fontSize: '11px',
                fontWeight: isActive ? '700' : '600',
                color: isActive ? item.color : (isDarkMode ? '#CBD5E0' : '#4A5568'),
                textAlign: 'center',
                position: 'relative',
                zIndex: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.3px',
                transition: 'all 0.3s ease'
              }}>
                {item.label}
              </span>

              {/* Badge */}
              {item.badge && (
                <div style={{
                  position: 'absolute',
                  top: '2px',
                  right: '50%',
                  transform: 'translateX(50%)',
                  background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                  color: '#FFFFFF',
                  borderRadius: '12px',
                  padding: '3px 7px',
                  fontSize: '9px',
                  fontWeight: '700',
                  minWidth: '18px',
                  textAlign: 'center',
                  boxShadow: '0 4px 12px rgba(239,68,68,0.4), inset 0 1px 0 rgba(255,255,255,0.3)',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  zIndex: 4,
                  animation: 'segmentedBadgePulse 2s ease-in-out infinite'
                }}>
                  {item.badge > 99 ? '99+' : item.badge}
                </div>
              )}

              {/* Connecting line to indicator */}
              {isActive && (
                <div style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '2px',
                  height: '8px',
                  background: `linear-gradient(180deg, ${item.color}80, ${item.color})`,
                  borderRadius: '1px',
                  zIndex: 2
                }} />
              )}

              {/* Segment divider */}
              {index < menuItems.length - 1 && (
                <div style={{
                  position: 'absolute',
                  right: '0',
                  top: '20%',
                  bottom: '20%',
                  width: '1px',
                  background: `linear-gradient(180deg, transparent, ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}, transparent)`,
                  opacity: isActive || menuItems[index + 1]?.id === activeItem ? 0 : 1,
                  transition: 'opacity 0.3s ease'
                }} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FullWidthSegmented;