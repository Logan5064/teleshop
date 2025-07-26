'use client'

import { useState } from 'react'
import ProductCard from './ProductCard'

// Демо данные для карточки товара
const demoProduct = {
  id: '1',
  name: 'Jean jacket',
  price: 109.00,
  images: [
    '/api/placeholder/400/600', // Основное фото
    '/api/placeholder/400/600', // Дополнительные фото
    '/api/placeholder/400/600',
    '/api/placeholder/400/600'
  ],
  colors: [
    { name: 'Light Blue', value: '#87CEEB' },
    { name: 'Light Green', value: '#90EE90' },
    { name: 'Beige', value: '#F5F5DC' }
  ],
  sizes: ['S', 'M', 'L'],
  description: 'Stylish denim jacket perfect for casual wear'
}

export default function ProductCardDemo() {
  const [showProductCard, setShowProductCard] = useState(false)

  if (showProductCard) {
    return (
      <ProductCard 
        product={demoProduct}
        onBack={() => setShowProductCard(false)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 shadow-lg max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Card Demo</h1>
        <p className="text-gray-600 mb-6">
          Посмотрите на современную карточку товара в стиле как на изображении
        </p>
        <button
          onClick={() => setShowProductCard(true)}
          className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-800 transition-colors"
        >
          Открыть карточку товара
        </button>
      </div>
    </div>
  )
} 