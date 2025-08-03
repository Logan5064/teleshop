/**
 * 🎨 CONSTRUCTOR ICONS SYSTEM
 * Единая система иконок для конструктора - замена эмодзи на SVG
 */

import React from 'react'
import {
  // Основные иконки
  SparklesIcon,             // Акции/блестки
  Bars3Icon,                // Меню
  TagIcon,                  // Категории
  RectangleStackIcon,       // Слайдеры/стеки
  ClockIcon,                // Время/таймер
  TicketIcon,               // Промокоды/билеты
  StarIcon,                 // Звезды/рейтинг
  BoltIcon,                 // Молния/быстро
  GiftIcon,                 // Подарки
  EllipsisHorizontalCircleIcon, // Точки/меню
  MusicalNoteIcon,          // Музыка/волны
  ViewColumnsIcon,          // Колонки/сегменты
  PlayIcon,                 // Воспроизведение/анимация
  Square3Stack3DIcon,       // 3D стек
  // Системные иконки
  CubeIcon,                  // Блоки/товары
  UserIcon,                  // Пользователь
  ArchiveBoxIcon,            // Пустое состояние
  ExclamationTriangleIcon,   // Предупреждения
  Cog6ToothIcon,            // Настройки
  WrenchScrewdriverIcon,    // Конструктор (как в Sidebar)
  HomeIcon,                 // Главная
  ChartBarIcon,             // Аналитика
  ClipboardDocumentListIcon, // Заказы
  UserGroupIcon,            // Пользователи
  // Новые иконки для ActionPanel
  ShoppingCartIcon,         // Корзина
  CreditCardIcon,           // Оформление заказа/оплата
  AdjustmentsHorizontalIcon, // Инлайн настройки
  DocumentTextIcon,         // Карточка товара
  RocketLaunchIcon,         // Действия/быстрые действия
  // Дополнительные иконки для блоков
  FilmIcon,                 // Видео
  SwatchIcon,               // Палитра цветов
  ArrowsRightLeftIcon,      // Горизонтальные стрелки
  ListBulletIcon,           // Список с точками
  PhotoIcon,                // Фото
  ArrowsUpDownIcon,         // Вертикальные стрелки
  PhoneIcon                 // Телефон для контактов
} from '@heroicons/react/24/outline'

// Типы иконок
export type IconName = 
  // Категории
  | 'discounts' | 'menus' | 'categories' | 'sliders' | 'contacts'
  // Блоки скидок
  | 'spring-sale' | 'sale-timer' | 'promo-code' | 'elegant-offer' | 'flash-sale' | 'retro-coupon'
  // Блоки меню  
  | 'floating-menu' | 'wave-menu' | 'segmented-menu' | 'animated-menu' | 'glow-menu' | 'shadow-menu'
  // Блоки категорий
  | 'video-card-categories' | 'card-style-categories' | 'carousel-categories' | 'list-style-categories' | 'image-categories'
  // Блоки слайдеров
  | 'carousel-3d-slider' | 'vertical-slider' | 'stack-slider' | 'fade-slider'
  // Блоки контактов
  | 'basic-contacts'
  // UI элементы
  | 'blocks-panel' | 'user' | 'no-blocks' | 'warning' | 'settings'
  // ActionPanel иконки
  | 'actions' | 'product-card' | 'cart' | 'profile' | 'checkout' | 'menu'

// Маппинг иконок (ТОЧНО как в Sidebar)
const ICON_MAP: Record<IconName, React.ComponentType<any>> = {
  // === КАТЕГОРИИ (ТОЧНО как в Sidebar) ===
  'discounts': SparklesIcon,          // Акции (логично для скидок)
  'menus': Bars3Icon,                 // Меню (как в мобильном меню)
  'categories': TagIcon,              // Категории (ТОЧНО как в Sidebar!)
  'sliders': RectangleStackIcon,      // Слайдеры (стопка элементов)
  'contacts': PhoneIcon,              // Контакты (телефон)
  
  // === БЛОКИ СКИДОК (УНИКАЛЬНЫЕ иконки) ===
  'spring-sale': SparklesIcon,          // ✨ Блестки для весенней акции
  'sale-timer': ClockIcon,              // ⏰ Таймер для отсчета
  'promo-code': TicketIcon,             // 🎫 Билет для промокода
  'elegant-offer': StarIcon,            // ⭐ Звезда для элегантного предложения
  'flash-sale': BoltIcon,               // ⚡ Молния для быстрой распродажи
  'retro-coupon': GiftIcon,             // 🎁 Подарок для ретро-купона
  
  // === БЛОКИ МЕНЮ (УНИКАЛЬНЫЕ иконки) ===
  'floating-menu': EllipsisHorizontalCircleIcon, // 🔘 Плавающие точки
  'wave-menu': MusicalNoteIcon,                  // 🎵 Волновая музыка
  'segmented-menu': ViewColumnsIcon,             // 📊 Сегментированные колонки
  'animated-menu': PlayIcon,                     // ▶️ Анимированное воспроизведение
  'glow-menu': SparklesIcon,                     // ✨ Светящиеся блестки
  'shadow-menu': Square3Stack3DIcon,             // 📚 3D стек с тенью
  
  // === БЛОКИ КАТЕГОРИЙ (УНИКАЛЬНЫЕ иконки) ===
  'video-card-categories': FilmIcon,               // 🎬 Видео-фильм для видео-карточек
  'card-style-categories': SwatchIcon,             // 🎨 Палитра для стиля карточек
  'carousel-categories': ArrowsRightLeftIcon,      // ↔️ Стрелки карусели
  'list-style-categories': ListBulletIcon,         // 📋 Список с буллетами
  'image-categories': PhotoIcon,                   // 📷 Фото для изображений
  
  // === БЛОКИ СЛАЙДЕРОВ (УНИКАЛЬНЫЕ иконки) ===
  'carousel-3d-slider': Square3Stack3DIcon,        // 📚 3D стек для карусели
  'vertical-slider': ArrowsUpDownIcon,             // ↕️ Вертикальные стрелки
  'stack-slider': RectangleStackIcon,              // 📦 Стек прямоугольников
  'fade-slider': AdjustmentsHorizontalIcon,        // 🎚️ Регуляторы для fade
  
  // === БЛОКИ КОНТАКТОВ (УНИКАЛЬНЫЕ иконки) ===
  'basic-contacts': PhoneIcon,                     // 📞 Телефон для контактов
  
  // === UI ЭЛЕМЕНТЫ (как в дашборде) ===
  'blocks-panel': WrenchScrewdriverIcon, // Конструктор (ТОЧНО как в Sidebar!)
  'user': UserIcon,                      // Пользователь
  'no-blocks': ArchiveBoxIcon,           // Пустое состояние
  'warning': ExclamationTriangleIcon,    // Предупреждения
  'settings': Cog6ToothIcon,             // Настройки (ТОЧНО как в Sidebar!)
  
  // === ACTIONPANEL ИКОНКИ ===
  'actions': RocketLaunchIcon,           // Быстрые действия
  'product-card': DocumentTextIcon,      // Карточка товара
  'cart': ShoppingCartIcon,              // Корзина
  'profile': UserIcon,                   // Профиль
  'checkout': CreditCardIcon,            // Оформление заказа
  'menu': Bars3Icon                      // Меню навигации
}

// Цветовые схемы для категорий
const CATEGORY_COLORS: Record<string, string> = {
  'discounts': 'text-red-500',
  'menus': 'text-blue-500', 
  'categories': 'text-green-500',
  'sliders': 'text-purple-500',
  'contacts': 'text-indigo-500'
}

// Основной компонент иконки
interface ConstructorIconProps {
  name: IconName
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  variant?: 'default' | 'category' | 'block'
}

export const ConstructorIcon: React.FC<ConstructorIconProps> = ({ 
  name, 
  className = '', 
  size = 'md',
  variant = 'default'
}) => {
  const IconComponent = ICON_MAP[name]
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in ICON_MAP`)
    return <CubeIcon className={className} />
  }
  
  // Размеры
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5', 
    lg: 'w-6 h-6'
  }
  
  // Цвета для категорий
  const getCategoryColor = () => {
    if (variant === 'category') {
      return CATEGORY_COLORS[name] || 'text-gray-500'
    }
    return ''
  }
  
  const finalClassName = `${sizeClasses[size]} ${getCategoryColor()} ${className}`.trim()
  
  return <IconComponent className={finalClassName} />
}

// Хелперы для быстрого использования
export const CategoryIcon: React.FC<{ name: IconName; className?: string }> = ({ name, className }) => (
  <ConstructorIcon name={name} variant="category" className={className} />
)

export const BlockIcon: React.FC<{ name: IconName; className?: string; size?: 'xs' | 'sm' | 'md' | 'lg' }> = ({ name, className, size }) => (
  <ConstructorIcon name={name} variant="block" className={className} size={size} />
)

// Экспорт всех иконок для прямого использования
export {
  SparklesIcon as DiscountsIcon,
  Bars3Icon as MenusIcon,
  TagIcon as CategoriesIcon,
  RectangleStackIcon as SlidersIcon
} 