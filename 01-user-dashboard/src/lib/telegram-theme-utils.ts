/**
 * 🎨 Утилиты для работы с Telegram Web App темой
 * 
 * Функции для преобразования Tailwind классов в CSS переменные
 * для обеспечения совместимости с темами Telegram
 */

// Маппинг Tailwind классов на CSS переменные
const tailwindToVariables = {
  // Цвета текста
  'text-gray-900': 'var(--ts-text-gray-900)',
  'text-gray-800': 'var(--ts-text-gray-800)', 
  'text-gray-700': 'var(--ts-text-gray-700)',
  'text-gray-600': 'var(--ts-text-gray-600)',
  'text-gray-500': 'var(--ts-text-gray-500)',
  'text-white': 'var(--ts-bg-white)',
  'text-black': 'var(--ts-text-primary)',
  
  // Цвета фона
  'bg-white': 'var(--ts-bg-white)',
  'bg-gray-50': 'var(--ts-bg-gray-50)',
  'bg-gray-100': 'var(--ts-bg-gray-100)',
  'bg-gray-200': 'var(--ts-bg-gray-200)',
  
  // Цвета границ
  'border-gray-200': 'var(--ts-border-gray-200)',
  'border-gray-300': 'var(--ts-border-gray-300)',
  
  // Размеры текста
  'text-xs': 'var(--ts-text-xs)',
  'text-sm': 'var(--ts-text-sm)',
  'text-base': 'var(--ts-text-base)',
  'text-lg': 'var(--ts-text-lg)',
  'text-xl': 'var(--ts-text-xl)',
  'text-2xl': 'var(--ts-text-2xl)',
  
  // Жирность шрифта
  'font-normal': 'var(--ts-font-normal)',
  'font-medium': 'var(--ts-font-medium)',
  'font-semibold': 'var(--ts-font-semibold)',
  'font-bold': 'var(--ts-font-bold)',
  
  // Скругления
  'rounded-lg': 'var(--ts-radius-lg)',
  'rounded-xl': 'var(--ts-radius-xl)',
  'rounded-2xl': 'var(--ts-radius-2xl)',
  
  // Тени
  'shadow-sm': 'var(--ts-shadow-sm)',
  'shadow': 'var(--ts-shadow)',
  'shadow-md': 'var(--ts-shadow-md)',
  'shadow-lg': 'var(--ts-shadow-lg)',
  
  // Отступы
  'p-2': 'var(--ts-spacing-2)',
  'p-3': 'var(--ts-spacing-3)',
  'p-4': 'var(--ts-spacing-4)',
  'p-6': 'var(--ts-spacing-6)',
  
  'mb-2': 'var(--ts-spacing-2)',
  'mb-4': 'var(--ts-spacing-4)',
  'mb-8': 'var(--ts-spacing-8)',
  
  'gap-2': 'var(--ts-spacing-2)',
  'gap-3': 'var(--ts-spacing-3)',
  'gap-4': 'var(--ts-spacing-4)',
} as const

// Маппинг цветов для темной темы
const darkThemeColors = {
  white: '#ffffff',
  black: '#000000',
  'gray-50': '#f9fafb',
  'gray-100': '#f3f4f6',
  'gray-200': '#e5e7eb',
  'gray-300': '#d1d5db',
  'gray-400': '#9ca3af',
  'gray-500': '#6b7280',
  'gray-600': '#4b5563',
  'gray-700': '#374151',
  'gray-800': '#1f2937',
  'gray-900': '#111827',
} as const

/**
 * Преобразует Tailwind класс в CSS переменную
 */
export function getTelegramVar(tailwindClass: string): string {
  return tailwindToVariables[tailwindClass as keyof typeof tailwindToVariables] || tailwindClass
}

/**
 * Создает объект стилей с CSS переменными на основе Tailwind классов
 */
export function createTelegramStyles(styles: Record<string, string>): React.CSSProperties {
  const result: React.CSSProperties = {}
  
  Object.entries(styles).forEach(([property, value]) => {
    if (value.startsWith('text-') && value.includes('gray')) {
      // Преобразуем цвета текста
      result.color = getTelegramVar(value)
    } else if (value.startsWith('bg-') && value.includes('gray')) {
      // Преобразуем цвета фона
      result.backgroundColor = getTelegramVar(value)
    } else if (value.startsWith('border-') && value.includes('gray')) {
      // Преобразуем цвета границ
      result.borderColor = getTelegramVar(value)
    } else if (value.startsWith('text-') && ['xs', 'sm', 'base', 'lg', 'xl', '2xl'].some(size => value.includes(size))) {
      // Преобразуем размеры текста
      result.fontSize = getTelegramVar(value)
    } else if (value.startsWith('font-')) {
      // Преобразуем жирность шрифта
      result.fontWeight = getTelegramVar(value)
    } else {
      // Оставляем как есть для других значений
      (result as any)[property] = value
    }
  })
  
  return result
}

/**
 * Преобразует Tailwind классы в CSS переменные для темы
 */
export function getThemeAwareStyle(
  defaultValue: string, 
  selectedValue?: string,
  isSelected: boolean = false
): string {
  if (isSelected && selectedValue) {
    return getTelegramVar(selectedValue)
  }
  return getTelegramVar(defaultValue)
}

/**
 * Создает адаптивные стили для компонентов блоков
 */
export function createBlockStyles(config: {
  backgroundColor?: string
  textColor?: string
  borderColor?: string
  isSelected?: boolean
}): React.CSSProperties {
  const { backgroundColor, textColor, borderColor, isSelected = false } = config
  
  return {
    backgroundColor: backgroundColor || (isSelected ? 'var(--ts-button-primary-bg)' : 'var(--ts-bg-white)'),
    color: textColor || (isSelected ? 'var(--ts-button-primary-text)' : 'var(--ts-text-primary)'),
    borderColor: borderColor || (isSelected ? 'var(--ts-button-primary-bg)' : 'var(--ts-border-gray-200)'),
  }
}

/**
 * Генерирует стили для заголовков блоков
 */
export function createHeaderStyles(level: 'main' | 'section' | 'card' = 'section'): React.CSSProperties {
  const baseStyles: React.CSSProperties = {
    color: 'var(--ts-text-primary)',
    fontWeight: 'var(--ts-font-semibold)',
  }
  
  switch (level) {
    case 'main':
      return {
        ...baseStyles,
        fontSize: 'var(--ts-text-2xl)',
        fontWeight: 'var(--ts-font-bold)',
      }
    case 'section':
      return {
        ...baseStyles,
        fontSize: 'var(--ts-text-lg)',
      }
    case 'card':
      return {
        ...baseStyles,
        fontSize: 'var(--ts-text-base)',
      }
    default:
      return baseStyles
  }
}

/**
 * Генерирует стили для бейджей
 */
export function createBadgeStyles(color?: string): React.CSSProperties {
  return {
    backgroundColor: color ? `${color}20` : 'var(--ts-bg-gray-100)',
    color: color || 'var(--ts-text-accent)',
    fontSize: 'var(--ts-text-xs)',
    fontWeight: 'var(--ts-font-semibold)',
    padding: 'var(--ts-spacing-2) var(--ts-spacing-3)',
    borderRadius: 'var(--ts-radius-xl)',
  }
}

/**
 * Генерирует стили для карточек
 */
export function createCardStyles(variant: 'default' | 'selected' | 'hover' = 'default'): React.CSSProperties {
  const baseStyles: React.CSSProperties = {
    backgroundColor: 'var(--ts-bg-white)',
    borderRadius: 'var(--ts-radius-2xl)',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--ts-border-gray-200)',
    boxShadow: 'var(--ts-shadow-sm)',
    transition: 'var(--ts-transition-normal)',
  }
  
  switch (variant) {
    case 'selected':
      return {
        ...baseStyles,
        backgroundColor: 'var(--ts-button-primary-bg)',
        borderColor: 'var(--ts-button-primary-bg)',
        boxShadow: 'var(--ts-shadow-lg)',
        color: 'var(--ts-button-primary-text)',
      }
    case 'hover':
      return {
        ...baseStyles,
        boxShadow: 'var(--ts-shadow-md)',
        transform: 'translateY(-2px)',
      }
    default:
      return baseStyles
  }
}

/**
 * Проверяет поддержку Telegram Web App
 */
export function isTelegramWebApp(): boolean {
  return typeof window !== 'undefined' && !!window.Telegram?.WebApp
}

/**
 * Получает текущую тему Telegram
 */
export function getTelegramTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  
  const tg = window.Telegram?.WebApp
  if (tg?.colorScheme) {
    return tg.colorScheme as 'light' | 'dark'
  }
  
  // Fallback на системную тему
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Применяет тему Telegram к документу
 */
export function applyTelegramTheme(): void {
  if (typeof window === 'undefined') return
  
  const theme = getTelegramTheme()
  document.documentElement.setAttribute('data-tg-theme', theme)
  
  // Обновляем CSS переменные если доступны themeParams
  const tg = window.Telegram?.WebApp
  if (tg?.themeParams) {
    const root = document.documentElement
    const params = tg.themeParams
    
    // Обновляем основные цвета темы
    if (params.bg_color) root.style.setProperty('--tg-theme-bg-color', params.bg_color)
    if (params.text_color) root.style.setProperty('--tg-theme-text-color', params.text_color)
    if (params.hint_color) root.style.setProperty('--tg-theme-hint-color', params.hint_color)
    if (params.link_color) root.style.setProperty('--tg-theme-link-color', params.link_color)
    if (params.button_color) root.style.setProperty('--tg-theme-button-color', params.button_color)
    if (params.button_text_color) root.style.setProperty('--tg-theme-button-text-color', params.button_text_color)
    if (params.secondary_bg_color) root.style.setProperty('--tg-theme-secondary-bg-color', params.secondary_bg_color)
  }
}

// Типы для TypeScript
export type TailwindClass = keyof typeof tailwindToVariables
export type ThemeLevel = 'main' | 'section' | 'card'
export type CardVariant = 'default' | 'selected' | 'hover'

// Расширяем Window interface для Telegram WebApp
declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        ready(): void
        expand(): void
        close(): void
        colorScheme?: 'light' | 'dark'
        themeParams?: {
          bg_color?: string
          text_color?: string
          hint_color?: string
          link_color?: string
          button_color?: string
          button_text_color?: string
          secondary_bg_color?: string
          header_bg_color?: string
          accent_text_color?: string
          section_bg_color?: string
          section_header_text_color?: string
          subtitle_text_color?: string
          destructive_text_color?: string
          section_separator_color?: string
        }
        initDataUnsafe?: {
          user?: {
            id: number;
            username?: string;
            first_name?: string;
            last_name?: string;
          };
        }
        MainButton?: any
        BackButton?: any
        HapticFeedback?: any
        showAlert?: (message: string) => void
        showConfirm?: (message: string, callback?: (result: boolean) => void) => void
        onEvent?: (eventType: string, eventHandler: () => void) => void
        offEvent?: (eventType: string, eventHandler: () => void) => void
      }
    }
  }
} 