'use client'

import React, { useState, useEffect } from 'react'
import TelegramHeader from './TelegramHeader'

export interface CategoryItem {
  id: string
  name: string
  description?: string
  image?: string
  productCount: number
  subcategories?: CategoryItem[]
}

// Типы для API ответа
interface APICategory {
  id: number
  name: string
  description?: string
  image_url?: string
  level: number
  products_count: number
  is_active: boolean
  children?: APICategory[]
}

interface CategoriesPreviewProps {
  showImages: boolean
  showDescription: boolean
  showProductCount: boolean
  showSubcategories: boolean
  layoutStyle: 'grid' | 'list' | 'cards'
  columnsCount: number
  enableSearch: boolean
  enableFilters: boolean
  sortBy: 'name' | 'count' | 'custom'
  categories?: CategoryItem[]
  shopId?: number // Добавляем shopId для API запросов
  botName?: string // Добавляем название бота для шапки
}

export default function CategoriesPreview({
  showImages,
  showDescription,
  showProductCount,
  showSubcategories,
  layoutStyle,
  columnsCount,
  enableSearch,
  enableFilters,
  sortBy,
  categories = [],
  shopId,
  botName
}: CategoriesPreviewProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set())
  const [apiCategories, setApiCategories] = useState<CategoryItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Функция для преобразования API категорий в наш формат
  const convertAPICategoriesToItems = (apiCategories: APICategory[]): CategoryItem[] => {
    return apiCategories.map(cat => ({
      id: cat.id.toString(),
      name: cat.name,
      description: cat.description || '',
      image: cat.image_url || '/api/placeholder/80/80',
      productCount: cat.products_count,
      subcategories: cat.children ? convertAPICategoriesToItems(cat.children) : undefined
    }))
  }

  // Функция для построения дерева из плоского списка (для основного API endpoint)
  const buildCategoryTree = (flatCategories: any[]): CategoryItem[] => {
    const categoryMap = new Map()
    const rootCategories: CategoryItem[] = []

    // Сначала создаем все категории
    flatCategories.forEach(cat => {
      const categoryItem: CategoryItem = {
        id: cat.id.toString(),
        name: cat.name,
        description: cat.description || '',
        image: cat.image_url || '/api/placeholder/80/80',
        productCount: cat.products_count || 0,
        subcategories: []
      }
      categoryMap.set(cat.id, categoryItem)
    })

    // Затем строим дерево
    flatCategories.forEach(cat => {
      const categoryItem = categoryMap.get(cat.id)
      if (cat.parent_id && categoryMap.has(cat.parent_id)) {
        const parent = categoryMap.get(cat.parent_id)
        if (!parent.subcategories) parent.subcategories = []
        parent.subcategories.push(categoryItem)
      } else {
        rootCategories.push(categoryItem)
      }
    })

    return rootCategories
  }

  // Функция для получения категорий из API
  const fetchCategories = async (shopId: number) => {
    setIsLoading(true)
    setError(null)
    
    try {
      console.log(`🔄 Загружаем категории для магазина ${shopId}`)
      
      // Сначала пробуем tree endpoint, если не работает - используем основной
      let response = await fetch(`/api/categories/tree?shop_id=${shopId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      // Если tree endpoint не работает, пробуем основной
      if (!response.ok && response.status === 404) {
        console.log('🔄 Tree endpoint недоступен, пробуем основной categories endpoint')
        response = await fetch(`/api/categories?shop_id=${shopId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: APICategory[] = await response.json()
      console.log(`✅ Получено ${data.length} категорий из API:`, data)
      
      let convertedCategories: CategoryItem[] = []
      
      // Проверяем, это дерево (tree endpoint) или плоский список (основной endpoint)
      if (data.length > 0 && data[0].children !== undefined) {
        // Это дерево из tree endpoint
        console.log('📊 Обрабатываем данные как дерево категорий')
        convertedCategories = convertAPICategoriesToItems(data)
      } else {
        // Это плоский список из основного endpoint
        console.log('📊 Обрабатываем данные как плоский список, строим дерево')
        convertedCategories = buildCategoryTree(data)
      }
      
      setApiCategories(convertedCategories)
      console.log('✅ Категории преобразованы:', convertedCategories)
      
    } catch (err) {
      console.error('❌ Ошибка загрузки категорий:', err)
      setError('Не удалось загрузить категории')
      setApiCategories([])
      
      // Показываем демо данные в случае ошибки
      console.log('🔄 Используем демо данные из-за ошибки API')
    } finally {
      setIsLoading(false)
    }
  }

  // Загружаем категории при изменении shopId
  useEffect(() => {
    console.log('🔍 CategoriesPreview useEffect triggered:', { shopId, hasShopId: !!shopId })
    
    // Временная заглушка для тестирования
    const testShopId = shopId || 4
    
    if (testShopId) {
      console.log('✅ shopId есть (или используем тестовый), запускаем fetchCategories:', testShopId)
      fetchCategories(testShopId)
    } else {
      console.log('❌ shopId отсутствует, используем демо данные')
      // Если shopId нет, сразу показываем демо данные
      setApiCategories([])
      setIsLoading(false)
      setError(null)
    }
  }, [shopId])

  // Демо категории если не переданы
  const demoCategories: CategoryItem[] = categories.length > 0 ? categories : [
    {
      id: '1',
      name: 'Электроника',
      description: 'Смартфоны, планшеты, ноутбуки и аксессуары',
      image: '/api/placeholder/80/80',
      productCount: 145,
      subcategories: [
        { id: '1-1', name: 'Смартфоны', productCount: 67, image: '/api/placeholder/60/60' },
        { id: '1-2', name: 'Планшеты', productCount: 23, image: '/api/placeholder/60/60' },
        { id: '1-3', name: 'Ноутбуки', productCount: 34, image: '/api/placeholder/60/60' },
        { id: '1-4', name: 'Аксессуары', productCount: 21, image: '/api/placeholder/60/60' }
      ]
    },
    {
      id: '2',
      name: 'Одежда',
      description: 'Мужская, женская и детская одежда',
      image: '/api/placeholder/80/80',
      productCount: 89,
      subcategories: [
        { id: '2-1', name: 'Мужская', productCount: 34, image: '/api/placeholder/60/60' },
        { id: '2-2', name: 'Женская', productCount: 41, image: '/api/placeholder/60/60' },
        { id: '2-3', name: 'Детская', productCount: 14, image: '/api/placeholder/60/60' }
      ]
    },
    {
      id: '3',
      name: 'Дом и сад',
      description: 'Товары для дома, дачи и сада',
      image: '/api/placeholder/80/80',
      productCount: 72,
      subcategories: [
        { id: '3-1', name: 'Мебель', productCount: 28, image: '/api/placeholder/60/60' },
        { id: '3-2', name: 'Декор', productCount: 19, image: '/api/placeholder/60/60' },
        { id: '3-3', name: 'Садовые товары', productCount: 25, image: '/api/placeholder/60/60' }
      ]
    },
    {
      id: '4',
      name: 'Спорт',
      description: 'Спортивные товары и аксессуары',
      image: '/api/placeholder/80/80',
      productCount: 56
    },
    {
      id: '5',
      name: 'Красота',
      description: 'Косметика и средства по уходу',
      image: '/api/placeholder/80/80',
      productCount: 38
    },
    {
      id: '6',
      name: 'Книги',
      description: 'Художественная и научная литература',
      image: '/api/placeholder/80/80',
      productCount: 124
    }
  ]

  // Определяем какие категории использовать (приоритет: переданные пропсы > API > демо)
  const categoriesToUse: CategoryItem[] = 
    categories.length > 0 ? categories : 
    apiCategories.length > 0 ? apiCategories : 
    demoCategories

  console.log(`📂 Используем категории: ${categoriesToUse.length} шт., источник: ${
    categories.length > 0 ? 'пропсы' : 
    apiCategories.length > 0 ? 'API' : 
    'демо'
  }`)

  // Сортировка категорий
  const sortedCategories = [...categoriesToUse].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'count':
        return b.productCount - a.productCount
      case 'custom':
      default:
        return 0
    }
  })

  // Фильтрация по поиску
  const filteredCategories = sortedCategories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (category.description && category.description.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const toggleCategoryExpansion = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories)
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId)
    } else {
      newExpanded.add(categoryId)
    }
    setExpandedCategories(newExpanded)
  }

  const renderCategoryItem = (category: CategoryItem, isSubcategory = false) => {
    const hasSubcategories = showSubcategories && category.subcategories && category.subcategories.length > 0
    const isExpanded = expandedCategories.has(category.id)

    const categoryContent = (
      <div className={`${isSubcategory ? 'p-3' : 'p-4'} ${
        layoutStyle === 'cards' ? 'bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow' :
        layoutStyle === 'list' ? 'bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors' :
        'bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors'
      }`}>
        <div className="flex items-center gap-3">
          {showImages && (
            <div className={`${isSubcategory ? 'w-10 h-10' : 'w-12 h-12'} rounded-lg overflow-hidden bg-gray-100 flex-shrink-0`}>
              <img 
                src={category.image} 
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className={`font-semibold text-gray-900 truncate ${isSubcategory ? 'text-sm' : 'text-base'}`}>
                {category.name}
              </h3>
              {showProductCount && (
                <span className={`text-gray-500 font-medium flex-shrink-0 ml-2 ${isSubcategory ? 'text-xs' : 'text-sm'}`}>
                  {category.productCount}
                </span>
              )}
            </div>
            
            {showDescription && category.description && !isSubcategory && (
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {category.description}
              </p>
            )}
          </div>

          {hasSubcategories && (
            <button
              onClick={() => toggleCategoryExpansion(category.id)}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg 
                className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    )

    return (
      <div key={category.id}>
        {categoryContent}
        
        {/* Подкатегории */}
        {hasSubcategories && isExpanded && (
          <div className="mt-2 ml-4 space-y-2">
            {category.subcategories!.map(subcategory => 
              renderCategoryItem(subcategory, true)
            )}
          </div>
        )}
      </div>
    )
  }

  const getGridColumns = () => {
    switch (columnsCount) {
      case 1: return 'grid-cols-1'
      case 2: return 'grid-cols-2'
      case 3: return 'grid-cols-3'
      case 4: return 'grid-cols-4'
      default: return 'grid-cols-2'
    }
  }

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Заголовок */}
      <TelegramHeader botName={botName} />

      <div className="flex-1 overflow-y-auto">
        {/* Поиск и фильтры */}
        {(enableSearch || enableFilters) && (
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            {enableSearch && (
              <div className="mb-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Поиск категорий..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            )}

            {enableFilters && (
              <div className="flex gap-2 flex-wrap">
                {['all', 'popular', 'new'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedFilter === filter
                        ? 'bg-blue-500 text-white'
                        : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {filter === 'all' ? 'Все' : filter === 'popular' ? 'Популярные' : 'Новые'}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Список категорий */}
        <div className="p-4">
          {/* Состояние загрузки */}
          {isLoading && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Загружаем категории...</h3>
              <p className="text-gray-500">Получаем данные из базы</p>
            </div>
          )}

          {/* Состояние ошибки */}
          {error && !isLoading && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Ошибка загрузки</h3>
              <p className="text-gray-500 mb-4">{error}</p>
              {shopId && (
                <button
                  onClick={() => fetchCategories(shopId)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Попробовать снова
                </button>
              )}
            </div>
          )}

          {/* Пустое состояние или категории */}
          {!isLoading && !error && (
            <>
              {filteredCategories.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Категории не найдены</h3>
                  <p className="text-gray-500">
                    {searchQuery ? 'Попробуйте изменить параметры поиска' : 'В этом магазине пока нет категорий'}
                  </p>
                </div>
              ) : (
                <div className={
                  layoutStyle === 'grid' ? `grid ${getGridColumns()} gap-4` :
                  layoutStyle === 'list' ? 'space-y-0' :
                  `grid ${getGridColumns()} gap-4`
                }>
                  {filteredCategories.map(category => renderCategoryItem(category))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
} 