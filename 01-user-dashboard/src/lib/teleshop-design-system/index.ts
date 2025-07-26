/**
 * 🎨 TELESHOP DESIGN SYSTEM
 * Централизованная система дизайна для Telegram Web App
 * 
 * Портировано из Flutter в TypeScript для React компонентов
 */

// ============ ОСНОВНЫЕ ЭКСПОРТЫ ============

// Цвета
export {
  TelegramColors,
  Colors,
  Gradients,
  addOpacity,
  getDarkColor,
  getContrastColor
} from './colors'

// Размеры и отступы
export {
  Spacing,
  BorderRadius,
  FontSizes,
  Heights,
  Widths,
  Shadows,
  Breakpoints,
  ZIndex,
  Transitions,
  getResponsiveSize,
  getResponsiveFontSize,
  getResponsivePadding,
  getGridColumns,
  createTransition,
  mediaQuery
} from './sizes'

// Типографика
export {
  FontFamilies,
  FontWeights,
  LineHeights,
  LetterSpacing,
  TextStyles,
  TelegramTextStyles,
  createTextStyle,
  getResponsiveTextStyle,
  createTypographyVariables,
  createResponsiveFontSize,
  getOptimalLineHeight,
  createTruncatedTextStyle
} from './typography'

// Эффекты и анимации
export {
  type CSSDecoration,
  GlassEffects,
  NeomorphismEffects,
  GradientEffects,
  GlowEffects,
  InteractiveEffects,
  Animations,
  LoadingEffects,
  createTypingEffect,
  createParallaxEffect,
  createMorphEffect,
  createKeyframes,
  createEffectVariables,
  applyConditionalEffect,
  combineEffects
} from './effects'

// ============ ИМПОРТЫ ДЛЯ ВНУТРЕННЕГО ИСПОЛЬЗОВАНИЯ ============
import { 
  TelegramColors, 
  Colors, 
  Gradients,
  getDarkColor
} from './colors'

import { 
  Spacing,
  BorderRadius, 
  FontSizes,
  Heights,
  Shadows,
  Breakpoints,
  Transitions,
  getResponsiveSize
} from './sizes'

import {
  TextStyles,
  TelegramTextStyles,
  createTypographyVariables,
  FontFamilies,
  FontWeights
} from './typography'

import {
  GlassEffects,
  createEffectVariables
} from './effects'

// ============ УДОБНЫЕ АЛИАСЫ ============

// Быстрый доступ к часто используемым значениям
export const TeleShop = {
  // Цвета
  colors: {
    telegram: TelegramColors,
    palette: Colors,
    gradients: Gradients
  },

  // Размеры
  spacing: Spacing,
  radius: BorderRadius,
  fonts: FontSizes,
  heights: Heights,
  shadows: Shadows,
  breakpoints: Breakpoints,

  // Готовые стили
  textStyles: TextStyles,
  telegramStyles: TelegramTextStyles
} as const

// ============ ТИПЫ ============

// Размеры экранов для типизации
export type ScreenSize = 'mobile' | 'tablet' | 'desktop'

// Telegram темы
export type TelegramTheme = 'light' | 'dark' | 'auto'

// Размеры компонентов
export type ComponentSize = 'sm' | 'md' | 'lg' | 'xl'

// Варианты компонентов
export type ComponentVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'

// Состояния компонентов
export type ComponentState = 'default' | 'hover' | 'active' | 'disabled' | 'loading'

// ============ УТИЛИТЫ ВЫСОКОГО УРОВНЯ ============

/**
 * Создает полную тему для приложения
 */
export const createTelegramTheme = (theme: TelegramTheme = 'light') => {
  const baseColors = theme === 'dark' 
    ? {
        background: getDarkColor(TelegramColors.background),
        text: getDarkColor(TelegramColors.text),
        secondary: getDarkColor(TelegramColors.secondaryBackground)
      }
    : {
        background: TelegramColors.background,
        text: TelegramColors.text,
        secondary: TelegramColors.secondaryBackground
      }

  return {
    colors: {
      ...baseColors,
      primary: TelegramColors.button,
      destructive: TelegramColors.destructive,
      hint: TelegramColors.hint,
      link: TelegramColors.link
    },
    spacing: Spacing,
    typography: TelegramTextStyles,
    effects: theme === 'dark' ? GlassEffects.dark : GlassEffects.telegram,
    shadows: Shadows.telegram,
    radius: BorderRadius.telegram,
    transitions: Transitions
  }
}

/**
 * Получает CSS переменные для всей системы
 */
export const createTeleShopCSSVariables = (theme: TelegramTheme = 'light') => {
  const themeData = createTelegramTheme(theme)
  
  return {
    // Цвета
    '--tg-bg': themeData.colors.background,
    '--tg-text': themeData.colors.text,
    '--tg-secondary-bg': themeData.colors.secondary,
    '--tg-primary': themeData.colors.primary,
    '--tg-destructive': themeData.colors.destructive,
    
    // Отступы
    '--spacing-xs': Spacing.xs,
    '--spacing-sm': Spacing.sm,
    '--spacing-md': Spacing.md,
    '--spacing-lg': Spacing.lg,
    '--spacing-xl': Spacing.xl,
    
    // Радиусы
    '--radius-sm': BorderRadius.sm,
    '--radius-md': BorderRadius.md,
    '--radius-lg': BorderRadius.lg,
    '--radius-telegram': BorderRadius.telegram.card,
    
    // Шрифты
    '--font-size-sm': FontSizes.sm,
    '--font-size-md': FontSizes.md,
    '--font-size-lg': FontSizes.lg,
    '--font-telegram-body': FontSizes.telegram.body,
    
    // Тени
    '--shadow-sm': Shadows.sm,
    '--shadow-md': Shadows.md,
    '--shadow-telegram': Shadows.telegram.card,
    
    // Переходы
    '--transition-fast': Transitions.duration.fast,
    '--transition-normal': Transitions.duration.normal,
    '--transition-all': Transitions.all,
    
    // Типографика
    ...createTypographyVariables(),
    
    // Эффекты  
    ...createEffectVariables()
  }
}

/**
 * Получает адаптивный стиль для компонента
 */
export const getResponsiveStyle = (
  baseStyle: React.CSSProperties,
  screenWidth: number
): React.CSSProperties => {
  const scale = getResponsiveSize(1, screenWidth)
  
  return {
    ...baseStyle,
    padding: baseStyle.padding ? `${parseFloat(baseStyle.padding as string) * scale}px` : undefined,
    margin: baseStyle.margin ? `${parseFloat(baseStyle.margin as string) * scale}px` : undefined,
    fontSize: baseStyle.fontSize ? `${parseFloat(baseStyle.fontSize as string) * scale}px` : undefined
  }
}

/**
 * Создает стиль компонента по размеру
 */
export const createComponentStyle = (
  size: ComponentSize,
  variant: ComponentVariant = 'primary'
) => {
  const sizeConfig = {
    sm: { padding: Spacing.sm, fontSize: FontSizes.sm, height: Heights.button.sm },
    md: { padding: Spacing.md, fontSize: FontSizes.md, height: Heights.button.md },
    lg: { padding: Spacing.lg, fontSize: FontSizes.lg, height: Heights.button.lg },
    xl: { padding: Spacing.xl, fontSize: FontSizes.xl, height: Heights.button.xl }
  }

  const variantConfig = {
    primary: { 
      background: TelegramColors.button, 
      color: TelegramColors.buttonText,
      boxShadow: Shadows.telegram.button
    },
    secondary: { 
      background: TelegramColors.secondaryBackground, 
      color: TelegramColors.text,
      boxShadow: Shadows.sm
    },
    outline: { 
      background: 'transparent', 
      color: TelegramColors.button,
      border: `1px solid ${TelegramColors.button}`,
      boxShadow: 'none'
    },
    ghost: { 
      background: 'transparent', 
      color: TelegramColors.text,
      boxShadow: 'none'
    },
    destructive: { 
      background: TelegramColors.destructive, 
      color: TelegramColors.buttonText,
      boxShadow: Shadows.sm
    }
  }

  return {
    ...sizeConfig[size],
    ...variantConfig[variant],
    borderRadius: BorderRadius.telegram.button,
    transition: Transitions.all,
    cursor: 'pointer',
    fontFamily: FontFamilies.telegram,
    fontWeight: FontWeights.medium,
    border: 'none'
  }
}

/**
 * Быстрый доступ к Telegram Web App цветам с типизацией
 */
export const tg = TelegramColors

/**
 * Версия дизайн-системы
 */
export const VERSION = '1.0.0'

// ============ ДЕФОЛТНЫЙ ЭКСПОРТ ============
export default {
  TeleShop,
  createTelegramTheme,
  createTeleShopCSSVariables,
  getResponsiveStyle,
  createComponentStyle,
  VERSION
} 