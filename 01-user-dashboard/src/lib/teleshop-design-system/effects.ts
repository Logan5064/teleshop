/**
 * ✨ TELESHOP DESIGN SYSTEM - EFFECTS
 * Централизованная система эффектов и анимаций для Telegram Web App
 */

import { Shadows, Transitions } from './sizes'
import { Colors, TelegramColors, Gradients, addOpacity } from './colors'

// ============ ДЕКОРАЦИИ И УКРАШЕНИЯ ============

export interface CSSDecoration {
  background?: string
  backgroundImage?: string
  backdropFilter?: string
  filter?: string
  boxShadow?: string
  textShadow?: string
  border?: string
  borderImage?: string
  borderRight?: string
  transform?: string
  transition?: string
  opacity?: number
  mixBlendMode?: string
  maskImage?: string
  clipPath?: string
  animation?: string
  WebkitBackgroundClip?: string
  WebkitTextFillColor?: string
  backgroundClip?: string
  backgroundSize?: string
  borderRadius?: string
  borderTop?: string
}

// ============ ГЛАССМОРФИЗМ ЭФФЕКТЫ ============
export const GlassEffects = {
  // Легкий стеклянный эффект
  light: {
    background: addOpacity('#ffffff', 0.1),
    backdropFilter: 'blur(10px) saturate(180%)',
    border: `1px solid ${addOpacity('#ffffff', 0.2)}`,
    boxShadow: Shadows.telegram.card
  },

  // Средний стеклянный эффект
  medium: {
    background: addOpacity('#ffffff', 0.15),
    backdropFilter: 'blur(15px) saturate(180%)',
    border: `1px solid ${addOpacity('#ffffff', 0.3)}`,
    boxShadow: Shadows.telegram.floating
  },

  // Сильный стеклянный эффект
  strong: {
    background: addOpacity('#ffffff', 0.2),
    backdropFilter: 'blur(20px) saturate(200%)',
    border: `1px solid ${addOpacity('#ffffff', 0.4)}`,
    boxShadow: Shadows.xl
  },

  // Темный стеклянный эффект
  dark: {
    background: addOpacity('#000000', 0.15),
    backdropFilter: 'blur(15px) saturate(180%)',
    border: `1px solid ${addOpacity('#ffffff', 0.1)}`,
    boxShadow: Shadows.telegram.modal
  },

  // Telegram стиль
  telegram: {
    background: addOpacity(TelegramColors.secondaryBackground, 0.8),
    backdropFilter: 'blur(12px) saturate(150%)',
    border: `1px solid ${addOpacity('#ffffff', 0.15)}`,
    boxShadow: Shadows.telegram.floating
  }
} as const

// ============ НЕОМОРФИЗМ ЭФФЕКТЫ ============
export const NeomorphismEffects = {
  // Выпуклый элемент
  raised: {
    background: '#f0f0f0',
    boxShadow: '8px 8px 16px #d1d1d1, -8px -8px 16px #ffffff',
    border: 'none'
  },

  // Вдавленный элемент
  inset: {
    background: '#f0f0f0',
    boxShadow: 'inset 8px 8px 16px #d1d1d1, inset -8px -8px 16px #ffffff',
    border: 'none'
  },

  // Плоский элемент
  flat: {
    background: '#f0f0f0',
    boxShadow: '4px 4px 8px #d1d1d1, -4px -4px 8px #ffffff',
    border: 'none'
  },

  // Telegram неоморфизм
  telegram: {
    background: TelegramColors.secondaryBackground,
    boxShadow: `6px 6px 12px ${addOpacity('#000000', 0.1)}, -6px -6px 12px ${addOpacity('#ffffff', 0.8)}`,
    border: 'none'
  }
} as const

// ============ ГРАДИЕНТНЫЕ ЭФФЕКТЫ ============
export const GradientEffects = {
  // Анимированные градиентные фоны
  animated: {
    background: `linear-gradient(-45deg, ${Colors.purple[500]}, ${Colors.blue[500]}, ${Colors.pink[500]}, ${Colors.orange[500]})`,
    backgroundSize: '400% 400%',
    animation: 'gradientShift 15s ease infinite'
  },

  // Радиальный градиент
  radial: {
    background: `radial-gradient(circle at center, ${Colors.purple[400]}, ${Colors.blue[600]})`,
    backgroundSize: '100% 100%'
  },

  // Кнопка с градиентом
  button: {
    background: Gradients.brand.primary,
    boxShadow: `0 4px 15px ${addOpacity(Colors.purple[500], 0.4)}`,
    transition: Transitions.all
  },

  // Текст с градиентом
  text: {
    background: Gradients.brand.primary,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },

  // Telegram градиент
  telegram: {
    background: Gradients.telegram.blue,
    boxShadow: `0 4px 20px ${addOpacity('#667eea', 0.3)}`
  }
} as const

// ============ СВЕЧЕНИЕ И АУРА ============
export const GlowEffects = {
  // Синее свечение
  blue: {
    boxShadow: `0 0 20px ${addOpacity(Colors.blue[500], 0.5)}, 0 0 40px ${addOpacity(Colors.blue[500], 0.3)}, 0 0 80px ${addOpacity(Colors.blue[500], 0.1)}`,
    transition: Transitions.all
  },

  // Фиолетовое свечение
  purple: {
    boxShadow: `0 0 20px ${addOpacity(Colors.purple[500], 0.5)}, 0 0 40px ${addOpacity(Colors.purple[500], 0.3)}, 0 0 80px ${addOpacity(Colors.purple[500], 0.1)}`,
    transition: Transitions.all
  },

  // Зеленое свечение
  green: {
    boxShadow: `0 0 20px ${addOpacity(Colors.green[500], 0.5)}, 0 0 40px ${addOpacity(Colors.green[500], 0.3)}, 0 0 80px ${addOpacity(Colors.green[500], 0.1)}`,
    transition: Transitions.all
  },

  // Красное свечение
  red: {
    boxShadow: `0 0 20px ${addOpacity(Colors.red[500], 0.5)}, 0 0 40px ${addOpacity(Colors.red[500], 0.3)}, 0 0 80px ${addOpacity(Colors.red[500], 0.1)}`,
    transition: Transitions.all
  },

  // Telegram свечение
  telegram: {
    boxShadow: `0 0 20px ${addOpacity(TelegramColors.button, 0.4)}, 0 0 40px ${addOpacity(TelegramColors.button, 0.2)}`,
    transition: Transitions.all
  },

  // Мягкое свечение
  soft: {
    boxShadow: `0 0 30px ${addOpacity('#ffffff', 0.3)}`,
    transition: Transitions.all
  }
} as const

// ============ HOVER И ИНТЕРАКТИВНЫЕ ЭФФЕКТЫ ============
export const InteractiveEffects = {
  // Подъем при наведении
  lift: {
    transform: 'translateY(-2px)',
    boxShadow: Shadows.lg,
    transition: Transitions.all
  },

  // Масштабирование
  scale: {
    transform: 'scale(1.05)',
    transition: Transitions.transform
  },

  // Поворот
  rotate: {
    transform: 'rotate(2deg)',
    transition: Transitions.transform
  },

  // Изменение цвета
  colorShift: {
    filter: 'hue-rotate(15deg) brightness(1.1)',
    transition: Transitions.all
  },

  // Telegram hover  
  telegramHover: {
    transform: 'translateY(-1px)',
    boxShadow: Shadows.telegram.button,
    filter: 'brightness(1.05)',
    transition: Transitions.all
  },

  // Пульсация
  pulse: {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
  }
} as const

// ============ АНИМАЦИИ ============
export const Animations = {
  // Fade эффекты
  fadeIn: {
    animation: 'fadeIn 0.5s ease-in-out'
  },
  
  fadeOut: {
    animation: 'fadeOut 0.5s ease-in-out'
  },

  // Slide эффекты
  slideInUp: {
    animation: 'slideInUp 0.5s ease-out'
  },
  
  slideInDown: {
    animation: 'slideInDown 0.5s ease-out'
  },
  
  slideInLeft: {
    animation: 'slideInLeft 0.5s ease-out'
  },
  
  slideInRight: {
    animation: 'slideInRight 0.5s ease-out'
  },

  // Zoom эффекты
  zoomIn: {
    animation: 'zoomIn 0.5s ease-out'
  },
  
  zoomOut: {
    animation: 'zoomOut 0.5s ease-out'
  },

  // Bounce эффекты
  bounceIn: {
    animation: 'bounceIn 0.75s ease-out'
  },

  // Rotation
  rotate360: {
    animation: 'rotate360 2s linear infinite'
  },

  // Telegram анимации
  telegramSlide: {
    animation: 'telegramSlide 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  }
} as const

// ============ LOADING И SKELETON ЭФФЕКТЫ ============
export const LoadingEffects = {
  // Скелетон анимация
  skeleton: {
    background: `linear-gradient(90deg, ${Colors.gray[200]} 25%, ${Colors.gray[100]} 50%, ${Colors.gray[200]} 75%)`,
    backgroundSize: '200% 100%',
    animation: 'skeleton 1.5s ease-in-out infinite'
  },

  // Спиннер
  spinner: {
    borderTop: `3px solid ${TelegramColors.button}`,
    borderRight: '3px solid transparent',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },

  // Пульсирующий загрузчик
  pulse: {
    background: addOpacity(TelegramColors.button, 0.7),
    animation: 'pulse 1.5s ease-in-out infinite'
  },

  // Telegram loading
  telegramLoader: {
    background: TelegramColors.button,
    animation: 'telegramLoader 1.2s ease-in-out infinite'
  }
} as const

// ============ УТИЛИТЫ ДЛЯ ЭФФЕКТОВ ============

/**
 * Создает анимацию печати текста
 */
export const createTypingEffect = (duration: string = '2s'): CSSDecoration => ({
  borderRight: '2px solid',
  animation: `typing ${duration} steps(40, end), blink 0.75s step-end infinite`
})

/**
 * Создает эффект параллакса
 */
export const createParallaxEffect = (speed: number = 0.5): CSSDecoration => ({
  transform: `translateY(${speed * 100}%)`,
  transition: 'transform 0.1s ease-out'
})

/**
 * Создает морфинг эффект между элементами
 */
export const createMorphEffect = (
  fromElement: CSSDecoration,
  toElement: CSSDecoration,
  duration: string = '0.5s'
): { base: CSSDecoration; hover: CSSDecoration } => ({
  base: {
    ...fromElement,
    transition: `all ${duration} cubic-bezier(0.4, 0, 0.2, 1)`
  },
  hover: toElement
})

/**
 * Создает CSS keyframes для анимации
 */
export const createKeyframes = (name: string, keyframes: Record<string, CSSDecoration>): string => {
  const keyframeString = Object.entries(keyframes)
    .map(([percentage, styles]) => {
      const styleString = Object.entries(styles)
        .map(([prop, value]) => `${prop}: ${value}`)
        .join('; ')
      return `${percentage} { ${styleString} }`
    })
    .join(' ')
  
  return `@keyframes ${name} { ${keyframeString} }`
}

/**
 * Создает CSS переменные для эффектов
 */
export const createEffectVariables = () => ({
  // Анимации
  '--animation-duration-fast': Transitions.duration.fast,
  '--animation-duration-normal': Transitions.duration.normal,
  '--animation-duration-slow': Transitions.duration.slow,
  
  // Easing
  '--animation-easing-ease-in-out': Transitions.easing.easeInOut,
  '--animation-easing-ease-out': Transitions.easing.easeOut,
  
  // Эффекты
  '--glass-blur': '15px',
  '--glow-intensity': '0.5',
  '--shadow-color': addOpacity('#000000', 0.1),
  
  // Telegram специфичные
  '--telegram-blue': TelegramColors.button,
  '--telegram-bg': TelegramColors.background
})

/**
 * Применяет эффект к элементу с условием
 */
export const applyConditionalEffect = (
  condition: boolean,
  effect: CSSDecoration,
  fallback?: CSSDecoration
): CSSDecoration => {
  return condition ? effect : (fallback || {})
}

/**
 * Комбинирует несколько эффектов
 */
export const combineEffects = (...effects: CSSDecoration[]): CSSDecoration => {
  return effects.reduce((combined, effect) => ({
    ...combined,
    ...effect
  }), {})
} 