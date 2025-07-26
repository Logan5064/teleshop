/**
 * 🏷️ КАТЕГОРИИ ТОВАРОВ - Виджеты для отображения категорий
 * Коллекция компонентов для показа категорий товаров
 */

// Примеры категорий для демонстрации
export const SAMPLE_CATEGORIES = [
  {
    id: 'electronics',
    name: 'Электроника',
    icon: '📱',
    count: 45
  },
  {
    id: 'clothing',
    name: 'Одежда',
    icon: '👕',
    count: 128
  },
  {
    id: 'home',
    name: 'Дом и сад',
    icon: '🏠', 
    count: 67
  },
  {
    id: 'books',
    name: 'Книги',
    icon: '📚',
    count: 234
  }
]

// Конфигурации виджетов категорий для конструктора
export const PRODUCT_CATEGORIES_WIDGETS = [
  {
    id: 'grid-categories',
    name: 'Сетка категорий',
    description: 'Категории в виде сетки',
    component: 'GridCategories',
    icon: '🏷️',
    category: 'product-categories',
    hasAnimation: false,
    previewImage: '/previews/categories/grid-categories.png'
  },
  {
    id: 'list-categories',
    name: 'Список категорий',
    description: 'Категории списком',
    component: 'ListCategories', 
    icon: '📋',
    category: 'product-categories',
    hasAnimation: false,
    previewImage: '/previews/categories/list-categories.png'
  },
  {
    id: 'card-categories',
    name: 'Карточки категорий',
    description: 'Категории в карточках',
    component: 'CardCategories',
    icon: '🎴',
    category: 'product-categories',
    hasAnimation: true,
    previewImage: '/previews/categories/card-categories.png'
  }
] as const

export default PRODUCT_CATEGORIES_WIDGETS 