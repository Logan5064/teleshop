'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  HeartIcon, 
  ChevronLeftIcon,
  PlusIcon,
  MinusIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'

interface ProductCardProps {
  product: {
    id: string
    name: string
    price: number
    images: string[]
    colors: Array<{
      name: string
      value: string
    }>
    sizes: string[]
    description?: string
  }
  onBack?: () => void
  className?: string
}

export default function ProductCard({ product, onBack, className = '' }: ProductCardProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState(1) // Default to M
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const handleQuantityChange = (delta: number) => {
    setQuantity(Math.max(1, quantity + delta))
  }

  return (
    <div className={`bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen ${className}`}>
      <div className="bg-white rounded-b-3xl px-6 py-8 shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ChevronLeftIcon className="w-5 h-5 text-gray-700" />
          </button>
          
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            {isFavorite ? (
              <HeartSolidIcon className="w-5 h-5 text-red-500" />
            ) : (
              <HeartIcon className="w-5 h-5 text-gray-700" />
            )}
          </button>
        </div>

        {/* Product Images */}
        <div className="relative mb-8">
          <div className="flex gap-4">
            {/* Main Image */}
            <div className="flex-1">
              <div className="bg-gray-100 rounded-3xl overflow-hidden aspect-[3/4] relative">
                <img
                  key={selectedImageIndex}
                  src={product.images[selectedImageIndex] || "/api/placeholder/400/600"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="flex flex-col gap-3">
              {product.images.slice(0, 4).map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`w-16 h-20 rounded-2xl overflow-hidden transition-all ${
                    selectedImageIndex === index 
                      ? 'ring-2 ring-gray-900 ring-offset-2' 
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image || "/api/placeholder/80/100"}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          {/* Product Name and Price */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-gray-900">Color</h3>
              <h3 className="text-base font-semibold text-gray-900">Size</h3>
            </div>
            
            <div className="flex items-center justify-between">
              {/* Colors */}
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === index 
                        ? 'border-gray-900 scale-110' 
                        : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>

              {/* Sizes */}
              <div className="flex gap-3">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSize(index)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      selectedSize === index
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center justify-between">
            {/* Quantity */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                disabled={quantity <= 1}
              >
                <MinusIcon className="w-4 h-4 text-gray-700" />
              </button>
              
              <span className="text-lg font-semibold text-gray-900 min-w-[2rem] text-center">
                {quantity}
              </span>
              
              <button
                onClick={() => handleQuantityChange(1)}
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <PlusIcon className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition-colors shadow-lg"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
} 