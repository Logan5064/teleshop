import React from 'react';
import { BaseBlockProps } from '../../../blocks/shared/types';
import { OutlineIcons } from '../../icons';

export interface MenuItem {
  id: string;
  title: string;
  icon: string | React.ReactNode;
  badge?: number;
}

export interface FloatingCenteredV2Data {
  items?: MenuItem[];
  selectedIndex?: number;
  primaryColor?: string;
  backgroundColor?: string;
}

export interface FloatingCenteredV2Props extends BaseBlockProps {
  data: FloatingCenteredV2Data;
  onItemSelected?: (index: number) => void;
}

export const FloatingCenteredV2: React.FC<FloatingCenteredV2Props> = ({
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
      {/* ВАРИАНТ 2: ДВЕ ПОЛОВИНКИ панели с БОЛЬШИМ вырезом */}
      
      {/* Левая половина с закругленным вырезом */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: '20px',
        width: '42%',
        height: '70px',
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: '30px',
        borderBottomLeftRadius: '30px',
        borderTopRightRadius: '35px', // Вырез
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: '16px'
      }}>
        <div style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'center'
        }}>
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
                gap: '3px',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                fontSize: '18px',
                color: index === selectedIndex ? primaryColor : '#6B7280'
              }}>
                {typeof item.icon === 'string' ? (
                  item.icon
                ) : (
                  React.cloneElement(item.icon as React.ReactElement, {
                    size: 18,
                    color: index === selectedIndex ? primaryColor : '#6B7280'
                  })
                )}
              </div>
              <span style={{
                fontSize: '9px',
                fontWeight: '500',
                color: index === selectedIndex ? primaryColor : '#6B7280'
              }}>
                {item.title}
              </span>
              {index === selectedIndex && (
                <div style={{
                  width: '4px',
                  height: '4px',
                  borderRadius: '2px',
                  backgroundColor: primaryColor,
                  marginTop: '2px'
                }} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Правая половина с закругленным вырезом */}
      <div style={{
        position: 'absolute',
        right: 0,
        top: '20px',
        width: '42%',
        height: '70px',
        backgroundColor: '#FFFFFF',
        borderTopRightRadius: '30px',
        borderBottomRightRadius: '30px',
        borderTopLeftRadius: '35px', // Вырез
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingRight: '16px'
      }}>
        <div style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'center'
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
                  padding: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '3px',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{
                  fontSize: '18px',
                  color: actualIndex === selectedIndex ? primaryColor : '#6B7280'
                }}>
                  {typeof item.icon === 'string' ? (
                    item.icon
                  ) : (
                    React.cloneElement(item.icon as React.ReactElement, {
                      size: 18,
                      color: actualIndex === selectedIndex ? primaryColor : '#6B7280'
                    })
                  )}
                </div>
                <span style={{
                  fontSize: '9px',
                  fontWeight: '500',
                  color: actualIndex === selectedIndex ? primaryColor : '#6B7280'
                }}>
                  {item.title}
                </span>
                {actualIndex === selectedIndex && (
                  <div style={{
                    width: '4px',
                    height: '4px',
                    borderRadius: '2px',
                    backgroundColor: primaryColor,
                    marginTop: '2px'
                  }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Центральная кнопка - ВСТАВЛЕНА В ВЫРЕЗ */}
      <div style={{
        position: 'absolute',
        top: '-20px', // компактный выступ
        left: '50%',
        transform: 'translateX(-50%)',
        width: '52px',
        height: '52px',
        backgroundColor: primaryColor,
        borderRadius: '26px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `
          0 5px 8px ${primaryColor}30,
          0 2px 4px rgba(0, 0, 0, 0.1)
        `,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        border: '3px solid #FFFFFF',
        zIndex: 2
      }}
      onClick={() => onItemSelected?.(-1)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateX(-50%) scale(1.05)';
        e.currentTarget.style.boxShadow = `0 8px 25px ${primaryColor}50`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateX(-50%) scale(1)';
        e.currentTarget.style.boxShadow = `0 6px 20px ${primaryColor}40`;
      }}
      >
        <div style={{
          fontSize: '26px',
          color: '#FFFFFF'
        }}>
          <OutlineIcons.ShoppingBag size={24} color="#FFFFFF" />
        </div>
      </div>
    </div>
  );
};