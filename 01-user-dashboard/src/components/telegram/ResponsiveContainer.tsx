'use client'

/**
 * 📱 RESPONSIVE CONTAINER
 * Адаптивный контейнер для виджетов конструктора
 */

import React from 'react'
import {
  Breakpoints,
  Spacing,
  getResponsivePadding,
  getGridColumns,
  getResponsiveSize
} from '../../lib/teleshop-design-system'

// ============ ТИПЫ ============

interface ResponsiveContainerProps {
  children: React.ReactNode
  mobileLayout: React.ReactNode
  tabletLayout?: React.ReactNode
  desktopLayout?: React.ReactNode
  customBreakpoint?: number
  padding?: string
  shrinkWrap?: boolean
  className?: string
}

interface ResponsiveRowProps {
  children: React.ReactNode[]
  mainAxisAlignment?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'
  crossAxisAlignment?: 'flex-start' | 'center' | 'flex-end' | 'stretch'
  customBreakpoint?: number
  padding?: string
  spacing?: number
  className?: string
}

interface ResponsiveGridProps {
  children: React.ReactNode[]
  spacing?: number
  runSpacing?: number
  forcedColumns?: number
  className?: string
}

// ============ ХУКИ ============

/**
 * Хук для отслеживания размеров экрана
 */
export const useScreenSize = () => {
  const [screenWidth, setScreenWidth] = React.useState(() => 
    typeof window !== 'undefined' ? window.innerWidth : 1024
  )

  React.useEffect(() => {
    if (typeof window === 'undefined') return

    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isMobile = screenWidth < parseFloat(Breakpoints.mobile)
  const isTablet = screenWidth >= parseFloat(Breakpoints.mobile) && screenWidth < parseFloat(Breakpoints.desktop)
  const isDesktop = screenWidth >= parseFloat(Breakpoints.desktop)

  return {
    screenWidth,
    isMobile,
    isTablet,
    isDesktop,
    breakpoint: isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop'
  }
}

/**
 * Хук для получения адаптивных значений
 */
export const useResponsiveValue = <T,>(
  mobile: T,
  tablet?: T,
  desktop?: T
): T => {
  const { isMobile, isTablet, isDesktop } = useScreenSize()
  
  if (isDesktop && desktop !== undefined) return desktop
  if (isTablet && tablet !== undefined) return tablet
  return mobile
}

// ============ КОМПОНЕНТЫ ============

/**
 * Адаптивный контейнер, переключающий макеты по размеру экрана
 */
export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  mobileLayout,
  tabletLayout,
  desktopLayout,
  customBreakpoint,
  padding,
  shrinkWrap = false,
  className = ''
}) => {
  const { screenWidth, isMobile, isTablet, isDesktop } = useScreenSize()

  const getCurrentLayout = () => {
    if (customBreakpoint) {
      return screenWidth >= customBreakpoint ? (desktopLayout || tabletLayout || mobileLayout) : mobileLayout
    }

    if (isDesktop && desktopLayout) return desktopLayout
    if (isTablet && tabletLayout) return tabletLayout
    return mobileLayout
  }

  const getContainerStyle = (): React.CSSProperties => ({
    width: '100%',
    padding: padding || getResponsivePadding(screenWidth),
    ...(shrinkWrap && {
      display: 'inline-block',
      width: 'auto'
    })
  })

  return (
    <div className={className} style={getContainerStyle()}>
      {getCurrentLayout()}
    </div>
  )
}

/**
 * Адаптивная строка, которая превращается в колонку на мобильных
 */
export const ResponsiveRow: React.FC<ResponsiveRowProps> = ({
  children,
  mainAxisAlignment = 'flex-start',
  crossAxisAlignment = 'center',
  customBreakpoint,
  padding,
  spacing = 16,
  className = ''
}) => {
  const { screenWidth, isDesktop, isTablet } = useScreenSize()
  
  const breakpoint = customBreakpoint || parseFloat(Breakpoints.tablet)
  const isRow = screenWidth >= breakpoint

  const getContainerStyle = (): React.CSSProperties => ({
    display: 'flex',
    flexDirection: isRow ? 'row' : 'column',
    justifyContent: mainAxisAlignment,
    alignItems: crossAxisAlignment,
    gap: `${spacing}px`,
    width: '100%',
    ...(padding && { padding })
  })

  return (
    <div className={className} style={getContainerStyle()}>
      {children}
    </div>
  )
}

/**
 * Адаптивная сетка с автоматическим количеством колонок
 */
export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  spacing = parseFloat(Spacing.md),
  runSpacing,
  forcedColumns,
  className = ''
}) => {
  const { screenWidth } = useScreenSize()
  
  const columns = forcedColumns || getGridColumns(screenWidth)
  const actualRunSpacing = runSpacing || spacing

  const getGridStyle = (): React.CSSProperties => ({
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: `${actualRunSpacing}px ${spacing}px`,
    width: '100%'
  })

  return (
    <div className={className} style={getGridStyle()}>
      {children}
    </div>
  )
}

/**
 * Адаптивный контейнер с автоматическими отступами
 */
export const ResponsivePadding: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className = '' }) => {
  const { screenWidth } = useScreenSize()
  
  const style: React.CSSProperties = {
    padding: getResponsivePadding(screenWidth)
  }

  return (
    <div className={className} style={style}>
      {children}
    </div>
  )
}

/**
 * Адаптивный размер элемента
 */
export const ResponsiveSize: React.FC<{
  children: React.ReactNode
  baseSize: number
  className?: string
  style?: React.CSSProperties
}> = ({ children, baseSize, className = '', style = {} }) => {
  const { screenWidth } = useScreenSize()
  
  const responsiveSize = getResponsiveSize(baseSize, screenWidth)

  const containerStyle: React.CSSProperties = {
    fontSize: `${responsiveSize}px`,
    ...style
  }

  return (
    <div className={className} style={containerStyle}>
      {children}
    </div>
  )
}

/**
 * Компонент для скрытия/показа элементов на определенных размерах экрана
 */
export const ResponsiveVisibility: React.FC<{
  children: React.ReactNode
  hideOnMobile?: boolean
  hideOnTablet?: boolean
  hideOnDesktop?: boolean
  showOnMobile?: boolean
  showOnTablet?: boolean
  showOnDesktop?: boolean
  className?: string
}> = ({
  children,
  hideOnMobile = false,
  hideOnTablet = false,
  hideOnDesktop = false,
  showOnMobile = false,
  showOnTablet = false,
  showOnDesktop = false,
  className = ''
}) => {
  const { isMobile, isTablet, isDesktop } = useScreenSize()

  // Определяем видимость
  let isVisible = true

  if (hideOnMobile && isMobile) isVisible = false
  if (hideOnTablet && isTablet) isVisible = false  
  if (hideOnDesktop && isDesktop) isVisible = false

  if (showOnMobile && !isMobile) isVisible = false
  if (showOnTablet && !isTablet) isVisible = false
  if (showOnDesktop && !isDesktop) isVisible = false

  if (!isVisible) return null

  return (
    <div className={className}>
      {children}
    </div>
  )
}

// ============ УТИЛИТЫ ============

/**
 * Получает адаптивное значение CSS свойства
 */
export const getResponsiveCSSValue = (
  property: string,
  mobileValue: string,
  tabletValue?: string,
  desktopValue?: string
) => {
  const tablet = tabletValue || mobileValue
  const desktop = desktopValue || tablet

  return `
    ${property}: ${mobileValue};
    
    @media (min-width: ${Breakpoints.tablet}) {
      ${property}: ${tablet};
    }
    
    @media (min-width: ${Breakpoints.desktop}) {
      ${property}: ${desktop};
    }
  `
}

/**
 * Создает медиа-запрос для определенного размера экрана
 */
export const createMediaQuery = (
  size: 'mobile' | 'tablet' | 'desktop',
  styles: React.CSSProperties
): string => {
  const breakpoint = size === 'mobile' 
    ? '0px'
    : size === 'tablet' 
      ? Breakpoints.tablet
      : Breakpoints.desktop

  const cssProperties = Object.entries(styles)
    .map(([key, value]) => {
      const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
      return `${cssKey}: ${value}`
    })
    .join('; ')

  return size === 'mobile' 
    ? cssProperties
    : `@media (min-width: ${breakpoint}) { ${cssProperties} }`
} 