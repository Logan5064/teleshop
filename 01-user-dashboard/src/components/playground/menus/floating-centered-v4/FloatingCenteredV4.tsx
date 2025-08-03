import React from 'react';
import { BaseBlockProps } from '../../../blocks/shared/types';
import { OutlineIcons } from '../../icons';

export interface MenuItem {
  id: string;
  title: string;
  icon: string | React.ReactNode;
  badge?: number;
}

export interface FloatingCenteredV4Data {
  items?: MenuItem[];
  selectedIndex?: number;
  primaryColor?: string;
  backgroundColor?: string;
}

export interface FloatingCenteredV4Props extends BaseBlockProps {
  data: FloatingCenteredV4Data;
  onItemSelected?: (index: number) => void;
}

export const FloatingCenteredV4: React.FC<FloatingCenteredV4Props> = ({
  data,
  onItemSelected,
  className,
  style
}) => {
  const {
    items = [],
    selectedIndex = 0,
    primaryColor = '#00824B', // как в шаблоне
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
        margin: '0 auto 20px auto',
        alignItems: 'center',
        width: '280px', // как в шаблоне, но адаптированно
        ...style
      }}
    >
      {/* ВАРИАНТ 4: КОПИЯ ИЗ REACT NATIVE ШАБЛОНА */}
      
      {/* Центральная кнопка - КАК В ШАБЛОНЕ! */}
      <div style={{
        position: 'absolute',
        top: '-30px', // КАК В ШАБЛОНЕ!
        left: '50%',
        transform: 'translateX(-50%)',
        width: '76px', // КАК В ШАБЛОНЕ!
        height: '76px',
        backgroundColor: '#FFFFFF', // внешний белый контейнер
        borderRadius: '40px', // КАК В ШАБЛОНЕ!
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `
          0 4px 12px rgba(6, 38, 100, 0.06),
          0 2px 6px rgba(6, 38, 100, 0.04)
        `,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        zIndex: 2
      }}
      onClick={() => onItemSelected?.(-1)}
      >
        {/* Внутренний зеленый круг */}
        <div style={{
          width: '64px', // КАК В ШАБЛОНЕ!
          height: '64px',
          backgroundColor: primaryColor,
          borderRadius: '35px', // КАК В ШАБЛОНЕ!
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <OutlineIcons.ShoppingBag size={24} color="#FFFFFF" />
          
          {/* Бейдж с количеством как в шаблоне */}
          <div style={{
            width: '22px', // КАК В ШАБЛОНЕ!
            height: '22px',
            backgroundColor: '#FFFFFF',
            borderRadius: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
            right: '11px',
            bottom: '11px'
          }}>
            <span style={{
              fontSize: '12px',
              color: primaryColor,
              fontWeight: '900'
            }}>
              5
            </span>
          </div>
        </div>
        
        {/* Цена под кнопкой */}
        <div style={{
          position: 'absolute',
          bottom: '-15px',
          fontSize: '12px',
          color: primaryColor,
          fontWeight: '400',
          textAlign: 'center'
        }}>
          $48.93
        </div>
      </div>

      {/* ПАНЕЛЬ КАК В ШАБЛОНЕ - только закругления сверху */}
      <div style={{
        display: 'flex',
        height: '65px',
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: '20px', // КАК В ШАБЛОНЕ!
        borderTopRightRadius: '20px', // КАК В ШАБЛОНЕ!
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: `
          0 0 15px rgba(6, 38, 100, 0.06),
          0 0 0px rgba(6, 38, 100, 0.0)
        `,
        // paddingHorizontal: '22px', // КАК В ШАБЛОНЕ!
        paddingBottom: '4px',
        paddingTop: '2px',
        padding: '2px 22px 4px 22px'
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
              padding: '8px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.3s ease',
              borderRadius: '12px',
              minWidth: '44px',
              minHeight: '44px'
            }}
          >
            <div style={{
              height: '24px', // КАК В ШАБЛОНЕ!
              width: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: index === selectedIndex ? primaryColor : '#7D849A' // КАК В ШАБЛОНЕ!
            }}>
              {typeof item.icon === 'string' ? (
                item.icon
              ) : (
                React.cloneElement(item.icon as React.ReactElement, {
                  size: 24, // КАК В ШАБЛОНЕ!
                  color: index === selectedIndex ? primaryColor : '#7D849A'
                })
              )}
            </div>
            
            {/* Точка-индикатор как в шаблоне */}
            <div style={{
              width: '4px', // КАК В ШАБЛОНЕ!
              height: '4px',
              borderRadius: '2px',
              backgroundColor: index === selectedIndex ? primaryColor : 'transparent',
              marginTop: '4px' // КАК В ШАБЛОНЕ!
            }} />
            
            <span style={{
              fontSize: '12px', // КАК В ШАБЛОНЕ!
              fontWeight: '400',
              color: index === selectedIndex ? primaryColor : '#7D849A',
              transition: 'all 0.3s ease',
              textAlign: 'center',
              lineHeight: '16px'
            }}>
              {item.title}
            </span>
          </button>
        ))}

        {/* PLACEHOLDER - пустое место для центральной кнопки */}
        <div style={{ 
          width: '78px', // КАК В ШАБЛОНЕ! (ширина центральной кнопки)
          height: '80px' // КАК В ШАБЛОНЕ!
        }} />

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
                padding: '8px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.3s ease',
                borderRadius: '12px',
                minWidth: '44px',
                minHeight: '44px'
              }}
            >
              <div style={{
                height: '24px', // КАК В ШАБЛОНЕ!
                width: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: actualIndex === selectedIndex ? primaryColor : '#7D849A'
              }}>
                {typeof item.icon === 'string' ? (
                  item.icon
                ) : (
                  React.cloneElement(item.icon as React.ReactElement, {
                    size: 24, // КАК В ШАБЛОНЕ!
                    color: actualIndex === selectedIndex ? primaryColor : '#7D849A'
                  })
                )}
              </div>
              
              {/* Точка-индикатор как в шаблоне */}
              <div style={{
                width: '4px', // КАК В ШАБЛОНЕ!
                height: '4px',
                borderRadius: '2px',
                backgroundColor: actualIndex === selectedIndex ? primaryColor : 'transparent',
                marginTop: '4px' // КАК В ШАБЛОНЕ!
              }} />
              
              <span style={{
                fontSize: '12px', // КАК В ШАБЛОНЕ!
                fontWeight: '400',
                color: actualIndex === selectedIndex ? primaryColor : '#7D849A',
                transition: 'all 0.3s ease',
                textAlign: 'center',
                lineHeight: '16px'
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