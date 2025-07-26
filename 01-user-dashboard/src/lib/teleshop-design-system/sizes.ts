/**
 * 📏 TELESHOP DESIGN SYSTEM - SIZES  
 * Централизованная система размеров для Telegram Web App
 */

// ============ ОТСТУПЫ И РАЗМЕРЫ ============
export const Spacing = {
  // Базовые отступы
  xs: '4px',
  sm: '8px', 
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '40px',
  '3xl': '48px',
  '4xl': '64px',
  '5xl': '80px',
  '6xl': '96px',

  // Специальные отступы для Telegram
  telegram: {
    mini: '2px',
    small: '6px',
    normal: '12px',
    medium: '18px',
    large: '24px',
    huge: '36px'
  }
} as const

// ============ РАДИУСЫ СКРУГЛЕНИЯ ============
export const BorderRadius = {
  none: '0px',
  sm: '4px',
  md: '8px', 
  lg: '12px',
  xl: '16px',
  '2xl': '20px',
  '3xl': '24px',
  full: '9999px',

  // Telegram стандарты
  telegram: {
    button: '12px',
    card: '16px',
    modal: '20px',
    avatar: '50%'
  }
} as const

// ============ РАЗМЕРЫ ШРИФТОВ ============
export const FontSizes = {
  xs: '12px',
  sm: '14px',
  md: '16px',
  lg: '18px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '30px',
  '4xl': '36px',
  '5xl': '48px',
  '6xl': '64px',

  // Telegram типографика
  telegram: {
    caption: '13px',
    body: '16px',
    subtitle: '18px',
    title: '22px',
    headline: '28px',
    mega: '36px'
  }
} as const

// ============ ВЫСОТЫ КОМПОНЕНТОВ ============
export const Heights = {
  // Кнопки
  button: {
    sm: '32px',
    md: '40px',
    lg: '48px',
    xl: '56px'
  },

  // Поля ввода
  input: {
    sm: '32px',
    md: '40px', 
    lg: '48px'
  },

  // Навигация
  navbar: '64px',
  tabbar: '56px',
  
  // Telegram стандарты
  telegram: {
    button: '44px',
    input: '40px',
    cell: '48px',
    header: '56px'
  }
} as const

// ============ ШИРИНЫ ============
export const Widths = {
  // Контейнеры
  container: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  },
  
  // Максимальные ширины для Telegram
  maxContent: '480px',
  
  // Боковые панели
  sidebar: '280px',
  drawer: '320px'
} as const

// ============ ТЕНИ ============
export const Shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',

  // Telegram специальные тени
  telegram: {
    button: '0 2px 8px rgba(0, 122, 255, 0.3)',
    card: '0 4px 16px rgba(0, 0, 0, 0.1)',
    modal: '0 16px 32px rgba(0, 0, 0, 0.2)',
    floating: '0 8px 24px rgba(0, 0, 0, 0.15)'
  },

  // Внутренние тени
  inner: {
    sm: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    md: 'inset 0 4px 6px 0 rgba(0, 0, 0, 0.1)'
  }
} as const

// ============ ТОЧКИ ПЕРЕЛОМА (BREAKPOINTS) ============
export const Breakpoints = {
  sm: '640px',
  md: '768px', 
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',

  // Telegram ориентированные
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px'
} as const

// ============ Z-INDEX СЛОИ ============
export const ZIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200, 
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800
} as const

// ============ АНИМАЦИИ И ПЕРЕХОДЫ ============
export const Transitions = {
  // Длительности
  duration: {
    fast: '150ms',
    normal: '250ms',
    slow: '350ms',
    slower: '500ms'
  },

  // Easing функции
  easing: {
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    
    // Telegram стиль
    telegram: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  },

  // Готовые переходы
  all: 'all 250ms cubic-bezier(0.4, 0, 0.2, 1)',
  colors: 'color 250ms cubic-bezier(0.4, 0, 0.2, 1), background-color 250ms cubic-bezier(0.4, 0, 0.2, 1)',
  transform: 'transform 250ms cubic-bezier(0.4, 0, 0.2, 1)'
} as const

// ============ УТИЛИТЫ ДЛЯ АДАПТИВНОСТИ ============

/**
 * Получает размер для мобильного экрана
 */
export const getResponsiveSize = (
  baseSize: number,
  screenWidth: number
): number => {
  if (screenWidth < 480) {
    return baseSize * 0.9 // Уменьшаем для мобильных
  }
  if (screenWidth < 768) {
    return baseSize * 0.95 // Слегка уменьшаем для планшетов
  }
  return baseSize // Полный размер для десктопа
}

/**
 * Получает адаптивный размер шрифта
 */
export const getResponsiveFontSize = (
  screenWidth: number,
  baseFontSize: number
): number => {
  return getResponsiveSize(baseFontSize, screenWidth)
}

/**
 * Получает адаптивные отступы
 */
export const getResponsivePadding = (screenWidth: number) => {
  if (screenWidth < 480) {
    return Spacing.md
  }
  if (screenWidth < 768) {
    return Spacing.lg
  }
  return Spacing.xl
}

/**
 * Получает количество колонок для сетки
 */
export const getGridColumns = (screenWidth: number): number => {
  if (screenWidth < 480) return 1
  if (screenWidth < 768) return 2
  if (screenWidth < 1024) return 3
  return 4
}

/**
 * Создает CSS transition строку
 */
export const createTransition = (
  property: string | string[],
  duration: string = Transitions.duration.normal,
  easing: string = Transitions.easing.easeInOut
): string => {
  const properties = Array.isArray(property) ? property : [property]
  return properties
    .map(prop => `${prop} ${duration} ${easing}`)
    .join(', ')
}

/**
 * Создает медиа-запрос для breakpoint
 */
export const mediaQuery = (breakpoint: keyof typeof Breakpoints): string => {
  return `@media (min-width: ${Breakpoints[breakpoint]})`
} 