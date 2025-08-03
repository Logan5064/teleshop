// Типы для страницы меню конструктора

export interface MenuItem {
  id: string
  title: string
  icon: string
  badge?: number | string
}

export interface MenuDesign {
  primaryColor?: string
  backgroundColor?: string
  waveColor?: string // для wave-menu
  glowColor?: string // для glow-menu
  shadowColor?: string // для shadow-menu
  animation?: boolean
}

export interface MenuSettings {
  enabled: boolean
  type: 'floating-modern' | 'fullwidth-wave'
  items: MenuItem[]
  selectedIndex: number
  design: MenuDesign
}

export interface MenuPreviewProps {
  menuType?: MenuSettings['type']
  menuItems?: MenuItem[]
  menuDesign?: MenuDesign
  selectedIndex?: number
  botName?: string
  className?: string
  onItemSelect?: (index: number) => void
}

// Доступные пункты меню
export const AVAILABLE_MENU_ITEMS: MenuItem[] = [
  { id: 'home', title: 'Главная', icon: '🏠' },
  { id: 'catalog', title: 'Каталог', icon: '📱' },
  { id: 'search', title: 'Поиск', icon: '🔍' },
  { id: 'favorites', title: 'Избранное', icon: '❤️' },
  { id: 'cart', title: 'Корзина', icon: '🛒' },
  { id: 'profile', title: 'Профиль', icon: '👤' },
  { id: 'contacts', title: 'Контакты', icon: '📞' }
]

// Типы дизайна меню с описаниями
export const MENU_DESIGN_TYPES = [
  // 🌟 ПАРЯЩИЕ МЕНЮ
  { value: 'floating-modern', label: 'Современное парящее', description: 'Градиенты + blur эффекты с идеальными пропорциями', icon: '✨' },
  // 📐 ПРИЖАТЫЕ МЕНЮ
  { value: 'fullwidth-wave', label: 'Волны во всю ширину', description: 'Волновое меню без отступов', icon: '🌊' }
] as const