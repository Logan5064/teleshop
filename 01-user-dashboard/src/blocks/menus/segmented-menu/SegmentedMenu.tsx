'use client'

/**
 * 🎯 SEGMENTED MENU - Сегментированное меню (НОВАЯ СТРУКТУРА)
 * Четкие сегменты с анимированным индикатором точно как AnimatedPositioned в Flutter
 */

import React, { useRef, useEffect, useState } from 'react'
import { BaseBlockProps } from '../../shared/types'
import { 
  TelegramColors,
  Shadows,
  BorderRadius,
  Spacing,
  Transitions
} from '../../../lib/teleshop-design-system'
import { MenuItem } from '../floating-menu/FloatingMenu'

export interface SegmentedMenuData {
  items?: MenuItem[]
  selectedIndex?: number
  primaryColor?: string
  backgroundColor?: string
  indicatorColor?: string
}

export interface SegmentedMenuProps extends BaseBlockProps {
  data: SegmentedMenuData
  onItemSelected?: (index: number) => void
}

// Хук для размера экрана (из старой версии)
const useScreenSize = () => {
  const [screenWidth, setScreenWidth] = React.useState(390)
  
  React.useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth)
    }
    
    if (typeof window !== 'undefined') {
      setScreenWidth(window.innerWidth)
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])
  
  return { screenWidth }
}

// Веса шрифтов
const FontWeights = {
  normal: '400',
  bold: '700'
}

export const SegmentedMenu: React.FC<SegmentedMenuProps> = ({
  data = {},
  className = '',
  style = {},
  onTap,
  onItemSelected
}) => {
  const { screenWidth } = useScreenSize()
  const containerRef = useRef<HTMLDivElement>(null)
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({})
  
  const {
    items = [
      { id: 'all', title: 'Все' },
      { id: 'popular', title: 'Популярное', badge: 5 },
      { id: 'new', title: 'Новинки' },
      { id: 'sales', title: 'Скидки', badge: 12 }
    ],
    selectedIndex = 0,
    primaryColor = '#673AB7',
    backgroundColor = '#EEEEEE',
    indicatorColor = '#673AB7'
  } = data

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
      background: indicatorColor, // Colors.deepPurple
      borderRadius: '21px',  // BorderRadius.circular(27) адаптированный
      boxShadow: `0 2px 8px ${indicatorColor}50`, // Colors.deepPurple.withOpacity(0.3)
      transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)', // Curves.easeInOut
      zIndex: 1
    })
  }, [selectedIndex, items.length, indicatorColor])

  // Стили ТОЧНО как в Flutter SegmentedMenu
  const getMenuStyle = (): React.CSSProperties => ({
    height: '50px',               // height: 50 из Flutter
    background: backgroundColor,        // Colors.grey[200]
    borderRadius: '25px',         // BorderRadius.circular(25)
    display: 'flex',
    alignItems: 'center',
    padding: '4px',               // EdgeInsets.all(4) из Flutter
    position: 'relative',
    overflow: 'hidden',
    maxWidth: screenWidth > 480 ? '400px' : '90%',
    margin: '8px auto',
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

  const handleItemClick = (index: number) => {
    onItemSelected?.(index)
    onTap?.()
  }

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
            onClick={() => handleItemClick(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleItemClick(index)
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