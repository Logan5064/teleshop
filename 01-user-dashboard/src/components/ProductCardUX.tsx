'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  HeartIcon, 
  ChevronLeftIcon,
  PlusIcon,
  MinusIcon,
  ShoppingCartIcon,
  CheckIcon,
  StarIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'

interface ProductCardUXProps {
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
    rating?: number
    reviewCount?: number
    inStock?: number
  }
  onBack?: () => void
  className?: string
}

type CartState = 'idle' | 'adding' | 'success' | 'error'

export default function ProductCardUX({ product, onBack, className = '' }: ProductCardUXProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState(1)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const [cartState, setCartState] = useState<CartState>('idle')
  const [showImageModal, setShowImageModal] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  // Анимация добавления в корзину
  const handleAddToCart = async () => {
    setCartState('adding')
    
    // Симуляция API запроса
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Случайный результат для демонстрации состояний
    const success = Math.random() > 0.3
    setCartState(success ? 'success' : 'error')
    
    // Сброс состояния через 2 секунды
    setTimeout(() => setCartState('idle'), 2000)
  }

  const handleQuantityChange = (delta: number) => {
    const newQuantity = Math.max(1, Math.min(product.inStock || 99, quantity + delta))
    setQuantity(newQuantity)
  }

  const handleImageSelect = (index: number) => {
    setImageLoaded(false)
    setSelectedImageIndex(index)
  }

  // Варианты анимации для разных элементов
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  const buttonVariants = {
    idle: { scale: 1 },
    hover: { scale: 1.02 },
    tap: { scale: 0.98 }
  }

  const cartButtonVariants = {
    idle: { 
      backgroundColor: "#111827",
      transition: { duration: 0.2 }
    },
    adding: { 
      backgroundColor: "#3B82F6",
      transition: { duration: 0.2 }
    },
    success: { 
      backgroundColor: "#10B981",
      transition: { duration: 0.3 }
    },
    error: { 
      backgroundColor: "#EF4444",
      transition: { duration: 0.3 }
    }
  }

  return (
    <motion.div 
      className={`bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md rounded-b-3xl px-6 py-8 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <motion.button 
            onClick={onBack}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
            variants={buttonVariants}
            initial="idle"
            whileHover="hover"
            whileTap="tap"
          >
            <ChevronLeftIcon className="w-5 h-5 text-gray-700" />
          </motion.button>
          
          <motion.button 
            onClick={() => setIsFavorite(!isFavorite)}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
            variants={buttonVariants}
            initial="idle"
            whileHover="hover"
            whileTap="tap"
          >
            <AnimatePresence mode="wait">
              {isFavorite ? (
                <motion.div
                  key="filled"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <HeartSolidIcon className="w-5 h-5 text-red-500" />
                </motion.div>
              ) : (
                <motion.div
                  key="outline"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <HeartIcon className="w-5 h-5 text-gray-700" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Product Images */}
        <div className="relative mb-8">
          <div className="flex gap-4">
            {/* Main Image */}
            <div className="flex-1">
              <div 
                className="bg-gray-100 rounded-3xl overflow-hidden aspect-[3/4] relative cursor-pointer"
                onClick={() => setShowImageModal(true)}
              >
                <AnimatePresence mode="wait">
                  {!imageLoaded && (
                    <motion.div
                      className="absolute inset-0 bg-gray-200 animate-pulse"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </AnimatePresence>
                
                <motion.div
                  className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center"
                  variants={imageVariants}
                  initial="hidden"
                  animate={imageLoaded ? "visible" : "hidden"}
                  onAnimationComplete={() => setImageLoaded(true)}
                >
                  <div className="text-6xl">👕</div>
                </motion.div>

                {/* Zoom indicator */}
                <motion.div
                  className="absolute top-4 right-4 w-8 h-8 bg-black/30 rounded-full flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <PlusIcon className="w-4 h-4 text-white" />
                </motion.div>
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="flex flex-col gap-3">
              {product.images.slice(0, 4).map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleImageSelect(index)}
                  className={`w-16 h-20 rounded-2xl overflow-hidden transition-all ${
                    selectedImageIndex === index 
                      ? 'ring-2 ring-gray-900 ring-offset-2' 
                      : 'opacity-70'
                  }`}
                  whileHover={{ scale: 1.05, opacity: 1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <div className="text-lg">👕</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <motion.div 
        className="px-6 py-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-lg">
          {/* Product Name, Rating and Price */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-3">
              <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
              <motion.p 
                className="text-2xl font-bold text-gray-900"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              >
                ${product.price.toFixed(2)}
              </motion.p>
            </div>
            
            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.3 }}
                    >
                      <StarIcon 
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating!) 
                            ? 'text-yellow-500 fill-current' 
                            : 'text-gray-300'
                        }`} 
                      />
                    </motion.div>
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviewCount || 0} отзывов)
                </span>
              </div>
            )}

            {/* Stock Status */}
            <motion.div 
              className="flex items-center gap-2 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-700 font-medium">
                В наличии: {product.inStock || 'много'} шт.
              </span>
            </motion.div>
          </div>

          {/* Color and Size Selection */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Цвет</h3>
              <h3 className="text-sm font-semibold text-gray-900">Размер</h3>
            </div>
            
            <div className="flex items-center justify-between">
              {/* Colors */}
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === index 
                        ? 'border-gray-900 scale-110' 
                        : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color.value }}
                  />
                ))}
              </div>

              {/* Sizes */}
              <div className="flex gap-3">
                {product.sizes.map((size, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedSize(index)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      selectedSize === index
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div 
            className="mb-6 grid grid-cols-3 gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            {[
              { icon: TruckIcon, text: 'Быстрая доставка' },
              { icon: ShieldCheckIcon, text: 'Гарантия качества' },
              { icon: ArrowPathIcon, text: 'Легкий возврат' }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 rounded-xl p-3 text-center"
                whileHover={{ scale: 1.02, backgroundColor: '#F3F4F6' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 + index * 0.1, type: "spring" }}
              >
                <benefit.icon className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                <span className="text-xs text-gray-600 font-medium">{benefit.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Quantity and Add to Cart */}
          <motion.div 
            className="flex items-center justify-between"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            {/* Quantity */}
            <div className="flex items-center gap-4">
              <motion.button
                onClick={() => handleQuantityChange(-1)}
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
                disabled={quantity <= 1}
                whileHover={{ scale: 1.05, backgroundColor: '#E5E7EB' }}
                whileTap={{ scale: 0.95 }}
              >
                <MinusIcon className="w-4 h-4 text-gray-700" />
              </motion.button>
              
              <motion.span 
                className="text-lg font-semibold text-gray-900 min-w-[2rem] text-center"
                key={quantity}
                initial={{ scale: 1.2, color: '#3B82F6' }}
                animate={{ scale: 1, color: '#111827' }}
                transition={{ duration: 0.2 }}
              >
                {quantity}
              </motion.span>
              
              <motion.button
                onClick={() => handleQuantityChange(1)}
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.05, backgroundColor: '#E5E7EB' }}
                whileTap={{ scale: 0.95 }}
                disabled={quantity >= (product.inStock || 99)}
              >
                <PlusIcon className="w-4 h-4 text-gray-700" />
              </motion.button>
            </div>

            {/* Add to Cart Button */}
            <motion.button
              onClick={handleAddToCart}
              className="text-white px-8 py-4 rounded-2xl font-semibold shadow-lg flex items-center gap-2 min-w-[140px] justify-center"
              disabled={cartState !== 'idle'}
            >
              <AnimatePresence mode="wait">
                {cartState === 'idle' && (
                  <motion.div
                    key="idle"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <ShoppingCartIcon className="w-4 h-4" />
                    <span>В корзину</span>
                  </motion.div>
                )}
                
                {cartState === 'adding' && (
                  <motion.div
                    key="adding"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <ArrowPathIcon className="w-4 h-4" />
                    </motion.div>
                    <span>Добавляем...</span>
                  </motion.div>
                )}
                
                {cartState === 'success' && (
                  <motion.div
                    key="success"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                    >
                      <CheckIcon className="w-4 h-4" />
                    </motion.div>
                    <span>Добавлено!</span>
                  </motion.div>
                )}
                
                {cartState === 'error' && (
                  <motion.div
                    key="error"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <span>Ошибка</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Image Modal */}
      <AnimatePresence>
        {showImageModal && (
          <motion.div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowImageModal(false)}
          >
            <motion.div
              className="bg-white rounded-3xl p-4 max-w-md w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center">
                <div className="text-8xl">👕</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
} 