'use client'

import React from 'react'
import { Product } from '../types'
import { useProductImages } from '../hooks/useProductImages'

interface ImageGalleryProps {
  product: Product
  showGallery: boolean
  designStyle?: string
}

export default function ImageGallery({ product, showGallery, designStyle }: ImageGalleryProps) {
  const {
    productImages,
    currentImageIndex,
    nextImage,
    prevImage,
    goToImage,
    onTouchStart,
    onTouchMove,
    onTouchEnd
  } = useProductImages(product)

  if (!showGallery) return null

  const discount = product.old_price ? Math.round((1 - product.price / product.old_price) * 100) : 0
  
  // Определяем стили для разных дизайнов
  const isDarkMode = designStyle === 'dark-modern'
  const containerBg = isDarkMode ? 'bg-gray-800' : 'bg-gray-100'

  return (
    <div className="relative">
      <div 
        className={`${containerBg} relative overflow-hidden flex items-center justify-center min-h-[200px] max-h-[400px] cursor-pointer`}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={() => {
          if (productImages.length > 1) {
            nextImage()
          }
        }}
      >
        <img 
          src={productImages[currentImageIndex]} 
          alt={product.name}
          className="max-w-full max-h-full object-contain"
          key={`product-image-${currentImageIndex}`}
        />
        
        {discount > 0 && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-medium">
            -{discount}%
          </div>
        )}
        
        {/* Счетчик изображений */}
        {productImages.length > 1 && (
          <div className="absolute top-4 right-4 bg-black bg-opacity-60 text-white px-2 py-1 rounded-lg text-sm">
            {currentImageIndex + 1} / {productImages.length}
          </div>
        )}
        
        {!product.is_available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white px-4 py-2 rounded-lg font-medium text-gray-900">
              Нет в наличии
            </div>
          </div>
        )}
      </div>
      
      {/* Индикаторы изображений */}
      {productImages.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {productImages.map((_, index) => (
            <div 
              key={index} 
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-200 hover:scale-110 ${
                index === currentImageIndex 
                  ? 'bg-white shadow-lg' 
                  : 'bg-white bg-opacity-60 hover:bg-opacity-80'
              }`}
              onClick={(e) => {
                e.stopPropagation()
                goToImage(index)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  goToImage(index)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Изображение ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Кнопки навигации */}
      {productImages.length > 1 && (
        <>
          <button 
            onClick={(e) => {
              e.stopPropagation()
              prevImage()
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full z-10 transition-all duration-200 hover:scale-110"
            aria-label="Предыдущее изображение"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={(e) => {
              e.stopPropagation()
              nextImage()
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full z-10 transition-all duration-200 hover:scale-110"
            aria-label="Следующее изображение"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </div>
  )
} 