'use client'

import React, { useState, useEffect } from 'react'
import { useBot } from '@/lib/contexts/BotContext'
import { API_CONFIG } from '@/lib/config'

interface Product {
  id: number
  shop_id: number
  name: string
  description: string
  price: number
  old_price: number | null
  image_url: string
  images?: string[]
  is_new: boolean
  is_popular: boolean
  stock_quantity: number
  in_stock: boolean
  is_active: boolean
}

interface ProductCardSettingsProps {
  showGallery?: boolean
  showDescription?: boolean
  showCharacteristics?: boolean
  showReviews?: boolean
  showRelated?: boolean
  buttonText?: string
  buttonStyle?: 'primary' | 'secondary' | 'outline'
  designStyle?: 'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern' // Новый проп для дизайна
  selectedProductId?: number | null
  onShowGalleryChange?: (value: boolean) => void
  onShowDescriptionChange?: (value: boolean) => void
  onShowCharacteristicsChange?: (value: boolean) => void
  onShowReviewsChange?: (value: boolean) => void
  onShowRelatedChange?: (value: boolean) => void
  onButtonTextChange?: (value: string) => void
  onButtonStyleChange?: (value: 'primary' | 'secondary' | 'outline') => void
  onDesignStyleChange?: (value: 'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern') => void // Новый коллбек
  onProductSelect?: (productId: number | null) => void
}

export default function ProductCardSettings({
  showGallery = true,
  showDescription = true,
  showCharacteristics = true,
  showReviews = true,
  showRelated = true,
  buttonText = 'Добавить в корзину',
  buttonStyle = 'primary',
  designStyle = 'classic', // Дефолтный дизайн
  selectedProductId = null,
  onShowGalleryChange,
  onShowDescriptionChange,
  onShowCharacteristicsChange,
  onShowReviewsChange,
  onShowRelatedChange,
  onButtonTextChange,
  onButtonStyleChange,
  onDesignStyleChange,
  onProductSelect
}: ProductCardSettingsProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const { selectedBot } = useBot()

  // Загрузка товаров при монтировании компонента
  useEffect(() => {
    const fetchProducts = async () => {
      if (!selectedBot) return

      setLoading(true)
      try {
        const response = await fetch(`${API_CONFIG.SECURE_URL}/products?shop_id=${selectedBot.id}`, {
          credentials: 'include',
        })
        if (!response.ok) {
          throw new Error(`Ошибка загрузки товаров: ${response.status}`)
        }
        const data = await response.json()
        setProducts(data)
      } catch (error) {
        console.error('Ошибка загрузки товаров:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [selectedBot])

  return (
    <div className="h-full flex flex-col bg-white">
      {/* 📱 ЗАГОЛОВОК */}
      <div className="p-6 border-b border-gray-200/80 bg-gradient-to-b from-white to-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-purple-500/20">
            <span className="text-white text-lg">📱</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Страница товара</h3>
            <p className="text-sm text-gray-500">Настройка отображения страницы товара</p>
          </div>
        </div>
      </div>

      {/* 📝 КОНТЕНТ */}
      <div className="flex-1 overflow-y-auto">
        {/* ВЫБОР ТОВАРА */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Выбор товара
            </h4>
          </div>
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Товар для превью
            </label>
            {loading ? (
              <div className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm text-gray-500">
                Загрузка товаров...
              </div>
            ) : (
              <select
                value={selectedProductId || ''}
                onChange={(e) => onProductSelect?.(e.target.value ? Number(e.target.value) : null)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              >
                <option value="">Пример товара (iPhone 15 Pro Max)</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} - {product.price.toLocaleString()} ₽
                  </option>
                ))}
              </select>
            )}
            <div className="text-xs text-gray-500">
              💡 Выберите товар из вашего магазина для отображения в превью
            </div>
          </div>
        </div>

        {/* ОТОБРАЖЕНИЕ ЭЛЕМЕНТОВ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Элементы страницы
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Галерея изображений</span>
                <p className="text-sm text-gray-500">Показывать фотографии товара</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showGallery}
                  onChange={(e) => onShowGalleryChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Описание товара</span>
                <p className="text-sm text-gray-500">Подробное описание</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showDescription}
                  onChange={(e) => onShowDescriptionChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Характеристики</span>
                <p className="text-sm text-gray-500">Технические параметры</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCharacteristics}
                  onChange={(e) => onShowCharacteristicsChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Отзывы и рейтинг</span>
                <p className="text-sm text-gray-500">Оценки покупателей</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showReviews}
                  onChange={(e) => onShowReviewsChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Похожие товары</span>
                <p className="text-sm text-gray-500">Рекомендации внизу страницы</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showRelated}
                  onChange={(e) => onShowRelatedChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* ДИЗАЙН СТРАНИЦЫ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
              Дизайн страницы
            </h4>
          </div>
          <div className="space-y-3">
            {[
              { 
                id: 'classic', 
                name: 'Классический', 
                description: 'Стандартный дизайн с четкой структурой',
                icon: '📄'
              },
              { 
                id: 'minimal', 
                name: 'Минималистичный', 
                description: 'Чистый дизайн с акцентом на контент',
                icon: '✨'
              },
              { 
                id: 'card', 
                name: 'Карточный', 
                description: 'Элементы в отдельных карточках',
                icon: '🃏'
              },
              { 
                id: 'premium', 
                name: 'Премиум', 
                description: 'Роскошный дизайн с градиентами',
                icon: '💎'
              },
              { 
                id: 'dark-modern', 
                name: 'Dark Modern', 
                description: 'Современный темный дизайн с цветными акцентами',
                icon: '🌙'
              }
            ].map((design) => (
              <button
                key={design.id}
                onClick={() => {
                  console.log('🎨 Выбран дизайн:', design.id);
                  onDesignStyleChange?.(design.id as any);
                }}
                className={`w-full p-4 rounded-xl border transition-all text-left ${
                  designStyle === design.id
                    ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl">{design.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`font-medium ${
                        designStyle === design.id ? 'text-indigo-900' : 'text-gray-900'
                      }`}>
                        {design.name}
                      </span>
                      {designStyle === design.id && (
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      )}
                    </div>
                    <p className={`text-sm mt-1 ${
                      designStyle === design.id ? 'text-indigo-700' : 'text-gray-500'
                    }`}>
                      {design.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* КНОПКА ПОКУПКИ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Кнопка покупки
            </h4>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Текст кнопки
              </label>
              <input
                type="text"
                value={buttonText}
                onChange={(e) => onButtonTextChange?.(e.target.value)}
                placeholder="Добавить в корзину"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Стиль кнопки
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'primary', name: 'Основной', color: 'bg-blue-500 text-white' },
                  { id: 'secondary', name: 'Вторичный', color: 'bg-gray-500 text-white' },
                  { id: 'outline', name: 'Контур', color: 'border-2 border-blue-500 text-blue-500' }
                ].map((style) => (
                  <button
                    key={style.id}
                    onClick={() => onButtonStyleChange?.(style.id as any)}
                    className={`p-3 rounded-lg border transition-all text-sm font-medium ${
                      buttonStyle === style.id
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{style.name}</span>
                      <div className={`px-3 py-1 rounded text-xs ${style.color}`}>
                        {buttonText}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ПРЕВЬЮ */}
        <div className="p-6 bg-gray-50/50">
          <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
            <span className="text-purple-500">👁️</span>
            Предварительный просмотр
          </h5>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Галерея</span>
                <span className={showGallery ? 'text-green-600' : 'text-gray-400'}>
                  {showGallery ? '✓ Включена' : '✗ Отключена'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Описание</span>
                <span className={showDescription ? 'text-green-600' : 'text-gray-400'}>
                  {showDescription ? '✓ Включено' : '✗ Отключено'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Характеристики</span>
                <span className={showCharacteristics ? 'text-green-600' : 'text-gray-400'}>
                  {showCharacteristics ? '✓ Включены' : '✗ Отключены'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Отзывы</span>
                <span className={showReviews ? 'text-green-600' : 'text-gray-400'}>
                  {showReviews ? '✓ Включены' : '✗ Отключены'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Похожие товары</span>
                <span className={showRelated ? 'text-green-600' : 'text-gray-400'}>
                  {showRelated ? '✓ Включены' : '✗ Отключены'}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Кнопка</span>
                  <span className="text-gray-900 font-medium">"{buttonText}"</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 