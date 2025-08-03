import { useState, useEffect } from 'react'
import { Product } from '../types'

export const useProductImages = (product: Product | null) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  // Получаем все изображения товара
  const productImages = (() => {
    if (!product) return ['/api/placeholder/400/400']
    
    const images: string[] = []
    
    // Проверяем all_images (загружаются из API)
    if (product.all_images && product.all_images.length > 0) {
      product.all_images.forEach(img => {
        if (img && !images.includes(img)) {
          images.push(img)
        }
      })
    }
    
    // Добавляем image_url если есть
    if (product.image_url && !images.includes(product.image_url)) {
      images.push(product.image_url)
    }
    
    // Добавляем images если есть
    if (product.images && product.images.length > 0) {
      product.images.forEach(img => {
        if (img && !images.includes(img)) {
          images.push(img)
        }
      })
    }
    
    // Если нет изображений, показываем placeholder
    return images.length > 0 ? images : ['/api/placeholder/400/400']
  })()

  // Сбрасываем индекс изображения при смене товара
  useEffect(() => {
    setCurrentImageIndex(0)
  }, [product?.id])

  // Безопасный индекс изображения
  const safeImageIndex = Math.max(0, Math.min(currentImageIndex, productImages.length - 1))
  
  // Функции для навигации по изображениям
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length)
  }

  const goToImage = (index: number) => {
    setCurrentImageIndex(index)
  }

  // Touch-события для свайпов
  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe && productImages.length > 1) {
      nextImage()
    }
    if (isRightSwipe && productImages.length > 1) {
      prevImage()
    }
  }

  return {
    productImages,
    currentImageIndex: safeImageIndex,
    nextImage,
    prevImage,
    goToImage,
    onTouchStart,
    onTouchMove,
    onTouchEnd
  }
} 