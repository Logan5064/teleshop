import React from 'react';
import { BaseBlockProps } from '../../../blocks/shared/types';
import { OutlineIcons } from '../../icons';

export interface MenuItem {
  id: string;
  title: string;
  icon: string | React.ReactNode;
  badge?: number;
}

export interface FloatingCenteredV3Data {
  items?: MenuItem[];
  selectedIndex?: number;
  primaryColor?: string;
  backgroundColor?: string;
}

export interface FloatingCenteredV3Props extends BaseBlockProps {
  data: FloatingCenteredV3Data;
  onItemSelected?: (index: number) => void;
}

export const FloatingCenteredV3: React.FC<FloatingCenteredV3Props> = ({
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
        margin: '0 auto 20px auto', // центрируем
        alignItems: 'center',
        width: '260px', // компактная ширина для телефона
        ...style
      }}
    >
      {/* ВАРИАНТ 3: Панель с НАСТОЯЩИМ вырезом через CSS */}
      
      {/* Основная панель */}
      <div style={{
        position: 'relative',
        height: '75px',
        backgroundColor: '#FFFFFF',
        borderRadius: '40px',
        boxShadow: '0 6px 25px rgba(0, 0, 0, 0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        // Создаем НАСТОЯЩИЙ вырез через радиальный градиент
        background: `
          radial-gradient(circle at 50% -10px, transparent 40px, ${backgroundColor} 41px),
          ${backgroundColor}
        `,
        overflow: 'visible'
      }}>
        
        {/* Левые иконки */}
        <div style={{
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          flex: 1
        }}>
          {leftItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => onItemSelected?.(index)}
              style={{
                background: 'none',
                border: 'none',
                padding: '10px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.3s ease',
                borderRadius: '12px'
              }}
              onMouseEnter={(e) => {
                if (index === selectedIndex) {
                  e.currentTarget.style.backgroundColor = `${primaryColor}15`;
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <div style={{
                fontSize: '22px',
                color: index === selectedIndex ? primaryColor : '#6B7280',
                transition: 'all 0.3s ease'
              }}>
                {typeof item.icon === 'string' ? (
                  item.icon
                ) : (
                  React.cloneElement(item.icon as React.ReactElement, {
                    size: 20,
                    color: index === selectedIndex ? primaryColor : '#6B7280'
                  })
                )}
              </div>
              <span style={{
                fontSize: '9px',
                fontWeight: '600',
                color: index === selectedIndex ? primaryColor : '#6B7280',
                transition: 'all 0.3s ease'
              }}>
                {item.title}
              </span>
            </button>
          ))}
        </div>

        {/* Центральное пространство - скрыто вырезом */}
        <div style={{ width: '80px' }} />

        {/* Правые иконки */}
        <div style={{
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          flex: 1,
          justifyContent: 'flex-end'
        }}>
          {rightItems.map((item, index) => {
            const actualIndex = index + 2;
            return (
              <button
                key={item.id}
                onClick={() => onItemSelected?.(actualIndex)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'all 0.3s ease',
                  borderRadius: '12px'
                }}
                onMouseEnter={(e) => {
                  if (actualIndex === selectedIndex) {
                    e.currentTarget.style.backgroundColor = `${primaryColor}15`;
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{
                  fontSize: '22px',
                  color: actualIndex === selectedIndex ? primaryColor : '#6B7280',
                  transition: 'all 0.3s ease'
                }}>
                  {typeof item.icon === 'string' ? (
                    item.icon
                  ) : (
                    React.cloneElement(item.icon as React.ReactElement, {
                      size: 20,
                      color: actualIndex === selectedIndex ? primaryColor : '#6B7280'
                    })
                  )}
                </div>
                <span style={{
                  fontSize: '9px',
                  fontWeight: '600',
                  color: actualIndex === selectedIndex ? primaryColor : '#6B7280',
                  transition: 'all 0.3s ease'
                }}>
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Центральная кнопка - КВАДРАТНАЯ с закруглениями */}
      <div style={{
        position: 'absolute',
        top: '-18px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '50px',
        height: '50px',
        backgroundColor: primaryColor,
        borderRadius: '20px', // Квадрат с закруглениями
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `
          0 8px 25px ${primaryColor}35,
          0 3px 10px ${primaryColor}25
        `,
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        border: '2px solid #FFFFFF',
        zIndex: 3
      }}
      onClick={() => onItemSelected?.(-1)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateX(-50%) scale(1.08) rotate(5deg)';
        e.currentTarget.style.boxShadow = `
          0 12px 35px ${primaryColor}45,
          0 5px 15px ${primaryColor}35
        `;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateX(-50%) scale(1) rotate(0deg)';
        e.currentTarget.style.boxShadow = `
          0 8px 25px ${primaryColor}35,
          0 3px 10px ${primaryColor}25
        `;
      }}
      >
        <div style={{
          fontSize: '28px',
          color: '#FFFFFF',
          transition: 'transform 0.3s ease'
        }}>
          <OutlineIcons.ShoppingBag size={22} color="#FFFFFF" />
        </div>
      </div>
    </div>
  );
};