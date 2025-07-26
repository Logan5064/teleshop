'use client'

/**
 * 🎯 SEGMENTED MENU - Сегментированное меню (ПОЛНАЯ КОПИЯ ИЗ FLUTTER)
 * Четкие сегменты с анимированным индикатором точно как AnimatedPositioned в Flutter
 */

import React, { useRef, useEffect, useState } from 'react'
import { 
  TelegramColors,
  Colors,
  Shadows,
  BorderRadius,
  Spacing,
  Transitions,
  FontWeights
} from '../../../../lib/teleshop-design-system'
import { useScreenSize } from '../../../telegram'
import { BaseMenuProps } from './types'
import {
  HomeIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  DevicePhoneMobileIcon,
  BuildingStorefrontIcon,
  ArchiveBoxIcon
} from '@heroicons/react/24/outline'

export const SegmentedMenu: React.FC<BaseMenuProps> = ({
  items,
  selectedIndex,
  onItemSelected,
  className = '',
  style = {}
}) => {
  const { screenWidth } = useScreenSize()
  const containerRef = useRef<HTMLDivElement>(null)
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({})

  // Вычисляем позицию индикатора точно как в Flutter AnimatedPositioned
  useEffect(() => {
    if (!containerRef.current) return

    const containerWidth = containerRef.current.offsetWidth
    const itemWidth = (containerWidth - 8) / items.length // -8 для padding container
    const leftPosition = selectedIndex * itemWidth + 4 // +4 для offset

    setIndicatorStyle({
      position: 'absolute',
      top: '4px',           // top: 8 в Flutter, но у нас другая единица
      left: `${leftPosition}px`,
      width: `${itemWidth - 8}px`, // -8 для margin между элементами  
      height: '42px',       // height: 54 в Flutter, адаптируем
      background: '#673AB7', // Colors.deepPurple
      borderRadius: '21px',  // BorderRadius.circular(27) адаптированный
      boxShadow: `0 2px 8px rgba(103, 58, 183, 0.3)`, // Colors.deepPurple.withOpacity(0.3)
      transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)', // Curves.easeInOut
      zIndex: 1
    })
  }, [selectedIndex, items.length])

  // Стили ТОЧНО как в Flutter SegmentedMenu
  const getMenuStyle = (): React.CSSProperties => ({
    height: '50px',               // height: 50 из Flutter
    background: '#EEEEEE',        // Colors.grey[200]
    borderRadius: '25px',         // BorderRadius.circular(25)
    display: 'flex',
    alignItems: 'center',
    padding: '4px',               // EdgeInsets.all(4) из Flutter
    position: 'relative',
    overflow: 'hidden',
    maxWidth: screenWidth > 480 ? '400px' : '90%',
    margin: '0 auto',
    ...style
  })

  const getItemStyle = (index: number, isSelected: boolean): React.CSSProperties => {
    return {
      flex: 1,                    // Expanded из Flutter
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'color 300ms ease', // Только цвет, позицию анимирует индикатор
      position: 'relative',
      zIndex: 2, // Поверх индикатора
      padding: '0 8px',
      borderRadius: '21px',       // BorderRadius.circular(21)
      margin: '4px',              // margin: EdgeInsets.all(4)
      // НЕ анимируем backgroundColor - это делает индикатор!
    }
  }

  const getTextStyle = (isSelected: boolean): React.CSSProperties => ({
    fontSize: screenWidth < 480 ? '11px' : '12px',
    fontWeight: isSelected ? FontWeights.bold : FontWeights.normal,
    // ТОЧНЫЕ цвета из Flutter:
    color: isSelected 
      ? '#FFFFFF'                 // Colors.white
      : '#666666',                // Colors.grey[600]
    transition: Transitions.colors,
    textAlign: 'center' as const,
    whiteSpace: 'nowrap' as const,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '100%'
  })

  return (
    <div 
      ref={containerRef}
      className={className}
      style={getMenuStyle()}
      role="tablist"
      aria-label="Segmented menu"
    >
      {/* Анимированный индикатор - точная копия AnimatedPositioned из Flutter */}
      <div style={indicatorStyle} />

      {/* Пункты меню */}
      {items.map((item, index) => {
        const isSelected = index === selectedIndex
        
        return (
          <div
            key={item.id}
            style={getItemStyle(index, isSelected)}
            onClick={() => onItemSelected(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onItemSelected(index)
              }
            }}
            role="tab"
            tabIndex={0}
            aria-label={item.title}
            aria-selected={isSelected}
          >
            {/* Название */}
            <div style={getTextStyle(isSelected)}>
              {item.title}

              {/* Индикатор бэджа */}
              {item.badge && (
                <span
                  style={{
                    background: isSelected 
                      ? 'rgba(255,255,255,0.3)' 
                      : TelegramColors.destructive,
                    color: TelegramColors.buttonText,
                    borderRadius: '10px',
                    minWidth: '18px',
                    height: '18px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    fontWeight: 600,
                    marginLeft: '4px',
                    verticalAlign: 'middle'
                  }}
                >
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
} 