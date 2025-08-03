'use client';

import React, { useState } from 'react';
import { useTelegram } from '../../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../../icons';

interface CardsGridV7Props {
  className?: string;
}

const CardsGridV7: React.FC<CardsGridV7Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, webApp } = useTelegram();
  const [activeItem, setActiveItem] = useState('home');

  const menuItems = [
    { 
      id: 'categories', 
      label: 'Каталог', 
      subtitle: 'Все блюда',
      icon: FoodIcons.Pizza,
      color: '#FF6B6B',
      gradient: 'linear-gradient(135deg, #FF6B6B, #FF8E85)',
      size: 'large'
    },
    { 
      id: 'search', 
      label: 'Поиск', 
      subtitle: 'Найти блюдо',
      icon: InterfaceIcons.Search,
      color: '#4ECDC4',
      gradient: 'linear-gradient(135deg, #4ECDC4, #44A08D)',
      size: 'medium'
    },
    { 
      id: 'home', 
      label: 'Главная', 
      subtitle: 'Домой',
      icon: InterfaceIcons.Home,
      color: themeColors.primary,
      gradient: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
      size: 'large'
    },
    { 
      id: 'favorites', 
      label: 'Избранное', 
      subtitle: 'Мои блюда',
      icon: InterfaceIcons.Star,
      color: '#FFE66D',
      gradient: 'linear-gradient(135deg, #FFE66D, #FFD93D)',
      size: 'medium'
    },
    { 
      id: 'offers', 
      label: 'Акции', 
      subtitle: 'Скидки',
      icon: InterfaceIcons.Gift,
      color: '#FF9F43',
      gradient: 'linear-gradient(135deg, #FF9F43, #FF7F50)',
      size: 'small'
    },
    { 
      id: 'cart', 
      label: 'Корзина', 
      subtitle: '3 товара',
      icon: InterfaceIcons.Basket,
      color: '#A8E6CF',
      gradient: 'linear-gradient(135deg, #A8E6CF, #88D8A3)',
      size: 'medium',
      badge: '3'
    },
    { 
      id: 'orders', 
      label: 'Заказы', 
      subtitle: 'История',
      icon: InterfaceIcons.Clock,
      color: '#FFB6C1',
      gradient: 'linear-gradient(135deg, #FFB6C1, #FFA0B4)',
      size: 'small'
    },
    { 
      id: 'profile', 
      label: 'Профиль', 
      subtitle: 'Настройки',
      icon: InterfaceIcons.User,
      color: '#DDA0DD',
      gradient: 'linear-gradient(135deg, #DDA0DD, #D8BFD8)',
      size: 'medium'
    }
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    webApp?.HapticFeedback?.impactOccurred('medium');
  };

  const getCardSize = (size: string) => {
    switch (size) {
      case 'large':
        return { width: '140px', height: '140px', iconSize: 40, fontSize: '16px', subtitleSize: '12px' };
      case 'medium':
        return { width: '100px', height: '100px', iconSize: 28, fontSize: '14px', subtitleSize: '10px' };
      case 'small':
        return { width: '80px', height: '80px', iconSize: 24, fontSize: '12px', subtitleSize: '9px' };
      default:
        return { width: '100px', height: '100px', iconSize: 28, fontSize: '14px', subtitleSize: '10px' };
    }
  };

  return (
    <div style={{ 
      width: '100%',
      maxWidth: '390px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Header */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '24px' 
      }}>
        <h3 style={{
          margin: '0 0 8px 0',
          fontSize: '20px',
          fontWeight: '700',
          background: `linear-gradient(135deg, ${themeColors.text}, ${themeColors.primary})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Меню ресторана
        </h3>
        <p style={{
          margin: 0,
          fontSize: '14px',
          color: themeColors.hint,
          fontWeight: '400'
        }}>
          Выберите категорию
        </p>
      </div>

      {/* Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
        gap: '16px',
        justifyItems: 'center',
        alignItems: 'start'
      }}>
        {menuItems.map((item, index) => {
          const isActive = activeItem === item.id;
          const cardSize = getCardSize(item.size);
          
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              style={{
                background: isActive
                  ? item.gradient
                  : (isDarkMode 
                    ? 'linear-gradient(135deg, rgba(45,45,45,0.9) 0%, rgba(25,25,25,0.95) 100%)'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.95) 100%)'),
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: `2px solid ${isActive ? 'rgba(255,255,255,0.3)' : (isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)')}`,
                borderRadius: '20px',
                width: cardSize.width,
                height: cardSize.height,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: isActive ? 'scale(1.05) translateY(-2px)' : 'scale(1)',
                boxShadow: isActive
                  ? `0 12px 40px ${item.color}30, 0 6px 20px ${item.color}20, inset 0 1px 0 rgba(255,255,255,0.3)`
                  : `0 4px 20px rgba(0,0,0,${isDarkMode ? '0.3' : '0.08'}), inset 0 1px 0 rgba(255,255,255,${isDarkMode ? '0.1' : '0.6'})`,
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.transform = 'scale(1.03) translateY(-1px)';
                  e.currentTarget.style.background = `linear-gradient(135deg, ${item.color}20, ${item.color}10)`;
                  e.currentTarget.style.borderColor = `${item.color}40`;
                  e.currentTarget.style.boxShadow = `0 8px 32px ${item.color}20, 0 4px 16px ${item.color}15`;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.background = isDarkMode 
                    ? 'linear-gradient(135deg, rgba(45,45,45,0.9) 0%, rgba(25,25,25,0.95) 100%)'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.95) 100%)';
                  e.currentTarget.style.borderColor = isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)';
                  e.currentTarget.style.boxShadow = `0 4px 20px rgba(0,0,0,${isDarkMode ? '0.3' : '0.08'}), inset 0 1px 0 rgba(255,255,255,${isDarkMode ? '0.1' : '0.6'})`;
                }
              }}
            >
              {/* Background pattern */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '100%',
                height: '100%',
                background: `radial-gradient(circle, ${isActive ? 'rgba(255,255,255,0.1)' : item.color + '15'}, transparent 70%)`,
                borderRadius: '50%',
                transition: 'all 0.3s ease'
              }} />

              {/* Icon */}
              <div style={{ position: 'relative', zIndex: 2 }}>
                <item.icon 
                  size={cardSize.iconSize} 
                  color={isActive ? '#FFFFFF' : item.color} 
                />
              </div>
              
              {/* Badge */}
              {item.badge && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  background: '#EF4444',
                  color: '#FFFFFF',
                  borderRadius: '10px',
                  padding: '2px 6px',
                  fontSize: '10px',
                  fontWeight: '700',
                  minWidth: '16px',
                  textAlign: 'center',
                  boxShadow: '0 2px 8px rgba(239,68,68,0.4)',
                  zIndex: 3
                }}>
                  {item.badge}
                </div>
              )}
              
              {/* Label */}
              <span style={{
                fontSize: cardSize.fontSize,
                fontWeight: '600',
                color: isActive ? '#FFFFFF' : themeColors.text,
                marginTop: '8px',
                textAlign: 'center',
                position: 'relative',
                zIndex: 2
              }}>
                {item.label}
              </span>

              {/* Subtitle */}
              <span style={{
                fontSize: cardSize.subtitleSize,
                fontWeight: '400',
                color: isActive ? 'rgba(255,255,255,0.8)' : themeColors.hint,
                marginTop: '2px',
                textAlign: 'center',
                position: 'relative',
                zIndex: 2
              }}>
                {item.subtitle}
              </span>

              {/* Active glow effect */}
              {isActive && (
                <div style={{
                  position: 'absolute',
                  width: '120%',
                  height: '120%',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${item.color}30, transparent 60%)`,
                  animation: 'cardGlow 2s infinite',
                  zIndex: 1
                }} />
              )}

              {/* Ripple effect on click */}
              <div 
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  borderRadius: '20px',
                  background: 'transparent',
                  zIndex: 1
                }}
                onClick={(e) => {
                  // Create ripple effect
                  const ripple = document.createElement('div');
                  const rect = e.currentTarget.getBoundingClientRect();
                  const size = Math.max(rect.width, rect.height);
                  const x = e.clientX - rect.left - size / 2;
                  const y = e.clientY - rect.top - size / 2;
                  
                  ripple.style.width = ripple.style.height = size + 'px';
                  ripple.style.left = x + 'px';
                  ripple.style.top = y + 'px';
                  ripple.style.position = 'absolute';
                  ripple.style.borderRadius = '50%';
                  ripple.style.background = `${item.color}40`;
                  ripple.style.transform = 'scale(0)';
                  ripple.style.animation = 'ripple 0.6s linear';
                  ripple.style.pointerEvents = 'none';
                  
                  e.currentTarget.appendChild(ripple);
                  
                  setTimeout(() => {
                    ripple.remove();
                  }, 600);
                }}
              />
            </button>
          );
        })}
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes cardGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        
        @keyframes ripple {
          to {
            transform: scale(2);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default CardsGridV7;