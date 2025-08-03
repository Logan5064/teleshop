import React from 'react';
import { BaseBlockProps } from '../../../blocks/shared/types';
import { OutlineIcons } from '../../icons';

export interface MenuItem {
  id: string;
  title: string;
  icon: string | React.ReactNode;
  badge?: number;
}

export interface FloatingCenteredV1Data {
  items?: MenuItem[];
  selectedIndex?: number;
  primaryColor?: string;
  backgroundColor?: string;
}

export interface FloatingCenteredV1Props extends BaseBlockProps {
  data: FloatingCenteredV1Data;
  onItemSelected?: (index: number) => void;
}

export const FloatingCenteredV1: React.FC<FloatingCenteredV1Props> = ({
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
      {/* ВАРИАНТ 1: Центральная кнопка ВЫСТУПАЕТ ВВЕРХ (улучшено по React Native образцу) */}
      <div style={{
        position: 'absolute',
        top: '-18px', // компактный выступ
        left: '50%',
        transform: 'translateX(-50%)',
        width: '76px',
        height: '76px',
        backgroundColor: '#FFFFFF',
        borderRadius: '38px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `
          0 5px 8px ${primaryColor}30,
          0 2px 4px rgba(0, 0, 0, 0.1)
        `,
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
          <OutlineIcons.ShoppingBag size={22} color="#FFFFFF" />
        </div>
      </div>

      {/* ЕДИНАЯ белая панель с placeholder */}
      <div style={{
        display: 'flex',
        height: '50px',
        backgroundColor: '#FFFFFF',
        borderRadius: '25px',
        alignItems: 'center',
        justifyContent: 'space-around',
        boxShadow: `
          0 4px 10px rgba(0, 0, 0, 0.1),
          0 2px 4px rgba(0, 0, 0, 0.05)
        `,
        padding: '0 12px'
      }}>
        
        {/* Левые иконки */}
        {leftItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onItemSelected?.(index)}
            onMouseEnter={(e) => {
              if (index !== selectedIndex) {
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            style={{
              background: 'none',
              border: 'none',
              padding: '6px',
              minWidth: '36px',
              minHeight: '36px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.3s ease',
              flex: 1,
              borderRadius: '12px'
            }}
          >
            <div style={{
              fontSize: '20px',
              color: index === selectedIndex ? primaryColor : '#8E8E93',
              transition: 'all 0.3s ease'
            }}>
              {typeof item.icon === 'string' ? (
                item.icon
              ) : (
                React.cloneElement(item.icon as React.ReactElement, {
                  size: 20,
                  color: index === selectedIndex ? primaryColor : '#8E8E93'
                })
              )}
            </div>
            <span style={{
              fontSize: '9px',
              fontWeight: '500',
              color: index === selectedIndex ? primaryColor : '#8E8E93',
              transition: 'all 0.3s ease'
            }}>
              {item.title}
            </span>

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
              onMouseEnter={(e) => {
                if (actualIndex !== selectedIndex) {
                  e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: '6px',
              minWidth: '36px',
              minHeight: '36px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.3s ease',
                flex: 1,
                borderRadius: '12px'
              }}
            >
              <div style={{
                fontSize: '20px',
                color: actualIndex === selectedIndex ? primaryColor : '#8E8E93',
                transition: 'all 0.3s ease'
              }}>
                {typeof item.icon === 'string' ? (
                  item.icon
                ) : (
                  React.cloneElement(item.icon as React.ReactElement, {
                    size: 20,
                    color: actualIndex === selectedIndex ? primaryColor : '#8E8E93'
                  })
                )}
              </div>
              <span style={{
                fontSize: '9px',
                fontWeight: '500',
                color: actualIndex === selectedIndex ? primaryColor : '#8E8E93',
                transition: 'all 0.3s ease'
              }}>
                {item.title}
              </span>

            </button>
          );
        })}
      </div>
    </div>
  );
};