/**
 * 📝 TELESHOP DESIGN SYSTEM - TYPOGRAPHY
 * Централизованная система типографики для Telegram Web App
 */

import { FontSizes, Spacing } from './sizes'

// ============ СЕМЕЙСТВА ШРИФТОВ ============
export const FontFamilies = {
  // Системные шрифты (оптимально для Telegram)
  system: [
    'system-ui',
    '-apple-system', 
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif'
  ].join(', '),

  // Монопространственные
  mono: [
    '"SF Mono"',
    'Monaco',
    'Inconsolata',
    '"Roboto Mono"',
    '"Droid Sans Mono"',
    '"Courier New"',
    'monospace'
  ].join(', '),

  // Telegram фирменный (для особых случаев)
  telegram: [
    '"Roboto"',
    'system-ui',
    'sans-serif'
  ].join(', ')
} as const

// ============ ВЕСА ШРИФТОВ ============
export const FontWeights = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900
} as const

// ============ ВЫСОТА СТРОК ============
export const LineHeights = {
  none: 1,
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,

  // Telegram стандарты
  telegram: {
    caption: 1.3,
    body: 1.4,
    title: 1.2,
    headline: 1.1
  }
} as const

// ============ ИНТЕРВАЛЫ МЕЖДУ БУКВАМИ ============
export const LetterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em', 
  normal: '0em',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em'
} as const

// ============ ГОТОВЫЕ СТИЛИ ТЕКСТА ============
export const TextStyles = {
  // Заголовки
  h1: {
    fontSize: FontSizes['5xl'],
    fontWeight: FontWeights.bold,
    lineHeight: LineHeights.tight,
    letterSpacing: LetterSpacing.tight,
    fontFamily: FontFamilies.system
  },
  
  h2: {
    fontSize: FontSizes['4xl'],
    fontWeight: FontWeights.bold,
    lineHeight: LineHeights.tight,
    letterSpacing: LetterSpacing.tight,
    fontFamily: FontFamilies.system
  },
  
  h3: {
    fontSize: FontSizes['3xl'],
    fontWeight: FontWeights.semibold,
    lineHeight: LineHeights.snug,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.system
  },
  
  h4: {
    fontSize: FontSizes['2xl'],
    fontWeight: FontWeights.semibold,
    lineHeight: LineHeights.snug,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.system
  },
  
  h5: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.system
  },
  
  h6: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.system
  },

  // Основной текст
  bodyLarge: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.normal,
    lineHeight: LineHeights.relaxed,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.system
  },
  
  body: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.normal,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.system
  },
  
  bodySmall: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.normal,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.system
  },

  // Подписи и заметки
  caption: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.normal,
    lineHeight: LineHeights.tight,
    letterSpacing: LetterSpacing.wide,
    fontFamily: FontFamilies.system
  },
  
  overline: {
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.tight,
    letterSpacing: LetterSpacing.widest,
    textTransform: 'uppercase' as const,
    fontFamily: FontFamilies.system
  },

  // Кнопки
  button: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.none,
    letterSpacing: LetterSpacing.wide,
    fontFamily: FontFamilies.system
  },
  
  buttonLarge: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.none,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.system
  },
  
  buttonSmall: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.none,
    letterSpacing: LetterSpacing.wide,
    fontFamily: FontFamilies.system
  },

  // Ссылки
  link: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.normal,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
    textDecoration: 'underline',
    fontFamily: FontFamilies.system
  },

  // Монопространственный текст
  code: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.normal,
    lineHeight: LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.mono
  }
} as const

// ============ TELEGRAM СПЕЦИФИЧНЫЕ СТИЛИ ============
export const TelegramTextStyles = {
  // Заголовки в Telegram стиле
  tgHeadline: {
    fontSize: FontSizes.telegram.headline,
    fontWeight: FontWeights.bold,
    lineHeight: LineHeights.telegram.headline,
    letterSpacing: LetterSpacing.tight,
    fontFamily: FontFamilies.telegram
  },
  
  tgTitle: {
    fontSize: FontSizes.telegram.title,
    fontWeight: FontWeights.semibold,
    lineHeight: LineHeights.telegram.title,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.telegram
  },
  
  tgSubtitle: {
    fontSize: FontSizes.telegram.subtitle,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.telegram.body,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.telegram
  },
  
  tgBody: {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.normal,
    lineHeight: LineHeights.telegram.body,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.telegram
  },
  
  tgCaption: {
    fontSize: FontSizes.telegram.caption,
    fontWeight: FontWeights.normal,
    lineHeight: LineHeights.telegram.caption,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.telegram
  },

  // Кнопки Telegram
  tgButton: {
    fontSize: FontSizes.telegram.body,
    fontWeight: FontWeights.medium,
    lineHeight: LineHeights.none,
    letterSpacing: LetterSpacing.normal,
    fontFamily: FontFamilies.telegram
  }
} as const

// ============ УТИЛИТЫ ДЛЯ ТИПОГРАФИКИ ============

/**
 * Создает CSS стиль из объекта текстового стиля
 */
export const createTextStyle = (
  style: typeof TextStyles[keyof typeof TextStyles] | 
         typeof TelegramTextStyles[keyof typeof TelegramTextStyles]
): React.CSSProperties => {
  return {
    fontSize: style.fontSize,
    fontWeight: style.fontWeight,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    fontFamily: style.fontFamily,
    ...(style.textDecoration && { textDecoration: style.textDecoration }),
    ...(style.textTransform && { textTransform: style.textTransform })
  }
}

/**
 * Получает адаптивный размер шрифта
 */
export const getResponsiveTextStyle = (
  baseStyle: typeof TextStyles[keyof typeof TextStyles],
  screenWidth: number
): React.CSSProperties => {
  const baseFontSize = parseFloat(baseStyle.fontSize)
  let scaleFactor = 1

  if (screenWidth < 480) {
    scaleFactor = 0.9 // Уменьшаем на мобильных
  } else if (screenWidth < 768) {
    scaleFactor = 0.95 // Слегка уменьшаем на планшетах
  }

  return {
    ...createTextStyle(baseStyle),
    fontSize: `${baseFontSize * scaleFactor}px`
  }
}

/**
 * Создает CSS переменные для типографики
 */
export const createTypographyVariables = () => {
  return {
    '--font-family-system': FontFamilies.system,
    '--font-family-mono': FontFamilies.mono,
    '--font-family-telegram': FontFamilies.telegram,
    
    '--font-weight-light': FontWeights.light,
    '--font-weight-normal': FontWeights.normal,
    '--font-weight-medium': FontWeights.medium,
    '--font-weight-semibold': FontWeights.semibold,
    '--font-weight-bold': FontWeights.bold,
    
    '--line-height-tight': LineHeights.tight,
    '--line-height-normal': LineHeights.normal,
    '--line-height-relaxed': LineHeights.relaxed,
    
    '--letter-spacing-tight': LetterSpacing.tight,
    '--letter-spacing-normal': LetterSpacing.normal,
    '--letter-spacing-wide': LetterSpacing.wide
  }
}

/**
 * Создает responsive clamp для размеров шрифта
 */
export const createResponsiveFontSize = (
  minSize: string,
  preferredSize: string,
  maxSize: string
): string => {
  return `clamp(${minSize}, ${preferredSize}, ${maxSize})`
}

/**
 * Получает оптимальную высоту строки для размера шрифта
 */
export const getOptimalLineHeight = (fontSize: number): number => {
  if (fontSize >= 36) return 1.1 // Большие заголовки
  if (fontSize >= 24) return 1.2 // Средние заголовки
  if (fontSize >= 18) return 1.3 // Подзаголовки
  if (fontSize >= 14) return 1.4 // Основной текст
  return 1.5 // Мелкий текст
}

/**
 * Создает стиль для усечения текста
 */
export const createTruncatedTextStyle = (lines?: number): React.CSSProperties => {
  if (!lines || lines === 1) {
    return {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }
  
  return {
    display: '-webkit-box',
    WebkitLineClamp: lines,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
} 