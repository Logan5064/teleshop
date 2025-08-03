import React from 'react';
import { BaseBlockProps } from '../../shared/types';

export interface MenuItem {
  id: string;
  title: string;
  icon: string;
  badge?: number;
}

export interface FloatingCenteredData {
  items?: MenuItem[];
  selectedIndex?: number;
  primaryColor?: string;
  backgroundColor?: string;
}

export interface FloatingCenteredProps extends BaseBlockProps {
  data: FloatingCenteredData;
  onItemSelected?: (index: number) => void;
}

export const FloatingCentered: React.FC<FloatingCenteredProps> = ({
  data,
  onItemSelected,
  className,
  style
}) => {
  const {
    items = [],
    selectedIndex = 0,
    primaryColor = '#10B981',
    backgroundColor = '#FFFFFF'
  } = data;

  // Разделяем элементы на левую и правую части (по 2 элемента)
  const leftItems = items.slice(0, 2);
  const rightItems = items.slice(2, 4);

  return (
    <div 
      className={className}
      style={{
        position: 'relative',
        margin: '16px',
        alignItems: 'center',
        ...style
      }}
    >
      {/* Центральная кнопка - ВЫСТУПАЕТ ВВЕРХ (как в React Native) */}
      <div style={{
        position: 'absolute',
        top: '-25px', // ОТРИЦАТЕЛЬНОЕ значение - ВЫСТУПАЕТ!
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60px',
        height: '60px',
        backgroundColor: primaryColor,
        borderRadius: '30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `0 5px 15px ${primaryColor}50`,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        zIndex: 1 // Поверх панели
      }}
      onClick={() => onItemSelected?.(-1)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateX(-50%) scale(1.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateX(-50%) scale(1)';
      }}
      >
        <div style={{
          fontSize: '24px',
          color: '#FFFFFF'
        }}>
          🛍️
        </div>
      </div>

      {/* ЕДИНАЯ белая панель с placeholder */}
      <div style={{
        display: 'flex',
        height: '65px',
        backgroundColor: '#FFFFFF',
        borderRadius: '35px', // Как в React Native
        alignItems: 'center',
        justifyContent: 'space-around',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
        padding: '0 20px'
      }}>
        
        {/* Левые иконки */}
        {leftItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onItemSelected?.(index)}
            style={{
              background: 'none',
              border: 'none',
              padding: '8px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.3s ease',
              flex: 1
            }}
          >
            <div style={{
              fontSize: '20px',
              color: index === selectedIndex ? primaryColor : '#8E8E93'
            }}>
              {item.icon}
            </div>
            <span style={{
              fontSize: '10px',
              fontWeight: '500',
              color: index === selectedIndex ? primaryColor : '#8E8E93'
            }}>
              {item.title}
            </span>
            {index === selectedIndex && (
              <div style={{
                width: '5px',
                height: '5px',
                borderRadius: '2.5px',
                backgroundColor: primaryColor,
                marginTop: '4px'
              }} />
            )}
          </button>
        ))}

        {/* PLACEHOLDER - пустое место для центральной кнопки */}
        <div style={{ flex: 1 }} />

        {/* Правые иконки */}
        {rightItems.map((item, index) => {
          const actualIndex = index + 2;
          return (
            <button
              key={item.id}
              onClick={() => onItemSelected?.(actualIndex)}
              style={{
                background: 'none',
                border: 'none',
                padding: '8px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.3s ease',
                flex: 1
              }}
            >
              <div style={{
                fontSize: '20px',
                color: actualIndex === selectedIndex ? primaryColor : '#8E8E93'
              }}>
                {item.icon}
              </div>
              <span style={{
                fontSize: '10px',
                fontWeight: '500',
                color: actualIndex === selectedIndex ? primaryColor : '#8E8E93'
              }}>
                {item.title}
              </span>
              {actualIndex === selectedIndex && (
                <div style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '2.5px',
                  backgroundColor: primaryColor,
                  marginTop: '4px'
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* Анимация пульсации для центральной кнопки */}
      <style>
        {`
          @keyframes pulse {
            0% {
              box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4);
            }
            50% {
              box-shadow: 0 8px 24px rgba(16, 185, 129, 0.6);
            }
            100% {
              box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4);
            }
          }
        `}
      </style>
    </div>
  );
};