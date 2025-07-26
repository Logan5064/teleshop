/**
 * 📱 TELEGRAM COMPONENTS - ГЛАВНЫЙ ЭКСПОРТ
 * Все React компоненты для Telegram Web App
 */

// Основные компоненты
export {
  TelegramText,
  TelegramButton,
  TelegramCard,
  TelegramTextStyle,
  TelegramButtonSize,
  TelegramButtonStyle
} from './TelegramComponents'

// Scaffold и основная структура
export {
  TelegramWebAppScaffold,
  TelegramThemeProvider,
  useTelegramWebApp,
  useTelegramMainButton,
  useTelegramUser,
  useTelegramApp
} from './TelegramScaffold'

// Адаптивные контейнеры
export {
  ResponsiveContainer,
  ResponsiveRow,
  ResponsiveGrid,
  ResponsivePadding,
  ResponsiveSize,
  ResponsiveVisibility,
  useScreenSize,
  useResponsiveValue,
  getResponsiveCSSValue,
  createMediaQuery
} from './ResponsiveContainer'

// Типы для удобства
export type {
  ComponentSize,
  ComponentVariant,
  TelegramTheme,
  ScreenSize
} from '../../lib/teleshop-design-system' 