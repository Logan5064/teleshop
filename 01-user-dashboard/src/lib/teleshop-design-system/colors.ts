/**
 * 🎨 TELESHOP DESIGN SYSTEM - COLORS
 * Централизованная система цветов для Telegram Web App
 */

// ============ TELEGRAM WEB APP COLORS ============
export const TelegramColors = {
  background: '#FFFFFF',
  secondaryBackground: '#F0F0F0',
  text: '#000000',
  hint: '#999999',
  link: '#007AFF',
  button: '#007AFF',
  buttonText: '#FFFFFF',
  destructive: '#FF3B30',
} as const

// ============ ОСНОВНАЯ ПАЛИТРА TELESHOP ============
export const Colors = {
  // Синие оттенки
  blue: {
    50: '#F0F8FF',
    100: '#E1F4FF',
    200: '#BAE6FD',
    300: '#7DD3FC',
    400: '#38BDF8',
    500: '#0EA5E9',
    600: '#0284C7',
    700: '#0369A1',
    800: '#075985',
    900: '#0C4A6E',
  },

  // Фиолетовые оттенки
  purple: {
    50: '#FAF5FF',
    100: '#F3E8FF',
    200: '#E9D5FF',
    300: '#D8B4FE',
    400: '#C084FC',
    500: '#A855F7',
    600: '#9333EA',
    700: '#7C3AED',
    800: '#6B21A8',
    900: '#581C87',
  },

  // Зелёные оттенки
  green: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E',
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#14532D',
  },

  // Красные оттенки
  red: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
  },

  // Оранжевые оттенки
  orange: {
    50: '#FFF7ED',
    100: '#FFEDD5',
    200: '#FED7AA',
    300: '#FDBA74',
    400: '#FB923C',
    500: '#F97316',
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A3412',
    900: '#7C2D12',
  },

  // Жёлтые оттенки
  yellow: {
    50: '#FEFCE8',
    100: '#FEF9C3',
    200: '#FEF08A',
    300: '#FDE047',
    400: '#FACC15',
    500: '#EAB308',
    600: '#CA8A04',
    700: '#A16207',
    800: '#854D0E',
    900: '#713F12',
  },

  // Розовые оттенки
  pink: {
    50: '#FDF2F8',
    100: '#FCE7F3',
    200: '#FBCFE8',
    300: '#F9A8D4',
    400: '#F472B6',
    500: '#EC4899',
    600: '#DB2777',
    700: '#BE185D',
    800: '#9D174D',
    900: '#831843',
  },

  // Индиго оттенки
  indigo: {
    50: '#EEF2FF',
    100: '#E0E7FF',
    200: '#C7D2FE',
    300: '#A5B4FC',
    400: '#818CF8',
    500: '#6366F1',
    600: '#4F46E5',
    700: '#4338CA',
    800: '#3730A3',
    900: '#312E81',
  },

  // Серые оттенки
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },

  // Тёмные оттенки
  slate: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },

  // Нейтральные оттенки
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  }
} as const

// ============ ГРАДИЕНТЫ ============
export const Gradients = {
  // Брендовые градиенты
  brand: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    success: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    warning: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    danger: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  },

  // Телеграм градиенты
  telegram: {
    blue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    premium: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    night: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
  },

  // Специальные эффекты
  effects: {
    glow: 'radial-gradient(circle, rgba(102,126,234,0.3) 0%, transparent 70%)',
    glass: 'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
    shadow: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.1) 100%)',
  }
} as const

// ============ УТИЛИТЫ ДЛЯ РАБОТЫ С ЦВЕТАМИ ============

/**
 * Добавляет прозрачность к цвету
 */
export const addOpacity = (color: string, opacity: number): string => {
  // Если это уже rgba - заменяем прозрачность
  if (color.includes('rgba')) {
    return color.replace(/,[\s]*[\d.]+\)/, `, ${opacity})`)
  }
  
  // Если это rgb - преобразуем в rgba
  if (color.includes('rgb')) {
    return color.replace('rgb', 'rgba').replace(')', `, ${opacity})`)
  }
  
  // Если это hex - преобразуем
  if (color.startsWith('#')) {
    const r = parseInt(color.slice(1, 3), 16)
    const g = parseInt(color.slice(3, 5), 16)
    const b = parseInt(color.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  }
  
  return color
}

/**
 * Получает цвет для темной темы
 */
export const getDarkColor = (lightColor: string): string => {
  const darkMappings: Record<string, string> = {
    [TelegramColors.background]: '#1a1a1a',
    [TelegramColors.secondaryBackground]: '#2d2d2d',
    [TelegramColors.text]: '#ffffff',
    [TelegramColors.hint]: '#666666',
  }
  
  return darkMappings[lightColor] || lightColor
}

/**
 * Получает контрастный цвет (черный или белый)
 */
export const getContrastColor = (backgroundColor: string): string => {
  // Простая логика - можно расширить
  const darkColors = [
    Colors.gray[800], Colors.gray[900],
    Colors.slate[800], Colors.slate[900], 
    Colors.neutral[800], Colors.neutral[900]
  ] as const
  
  return (darkColors as readonly string[]).includes(backgroundColor) ? '#ffffff' : '#000000'
} 