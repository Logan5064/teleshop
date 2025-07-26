'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface ProductPreviewSliderProps {
  product: {
    id: number;
    name: string;
    images?: string[];
    image_url?: string;
    all_images?: string[];
  };
  className?: string;
}

export default function ProductPreviewSlider({ product, className = '' }: ProductPreviewSliderProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  // Собираем все изображения товара
  const allImages = (() => {
    const images: string[] = [];
    
    // Проверяем all_images (загружаются из API)
    if (product.all_images && product.all_images.length > 0) {
      product.all_images.forEach(img => {
        if (!images.includes(img)) {
          images.push(img);
        }
      });
    }
    
    // Добавляем image_url если есть
    if (product.image_url && !images.includes(product.image_url)) {
      images.push(product.image_url);
    }
    
    // Добавляем images если есть
    if (product.images && product.images.length > 0) {
      product.images.forEach(img => {
        if (!images.includes(img)) {
          images.push(img);
        }
      });
    }
    
    return images;
  })();

  const hasMultipleImages = allImages.length > 1;
  const currentImage = allImages[currentImageIndex];

  // Сбрасываем состояние при изменении товара
  useEffect(() => {
    setCurrentImageIndex(0);
    setImageError(false);
    setIsZoomed(false);
  }, [product.id]);

  // Переключение изображений
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  // Обработка клавиш
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'Escape') setIsZoomed(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Если нет изображений, показываем placeholder
  if (allImages.length === 0) {
    return (
      <div className={`w-full h-80 bg-gray-100 rounded-lg flex items-center justify-center ${className}`}>
        <div className="text-center">
          <div className="text-6xl mb-2">📦</div>
          <div className="text-gray-500 font-medium">Изображения не найдены</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      {/* Основное изображение */}
      <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden">
        <div className="aspect-[16/10] relative">
          <AnimatePresence mode="wait">
            {currentImage && (
              <motion.img
                key={currentImageIndex}
                src={currentImage}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-contain cursor-pointer"
                onClick={() => setIsZoomed(true)}
                onError={() => setImageError(true)}
              />
            )}
          </AnimatePresence>

          {/* Кнопка увеличения */}
          <button
            onClick={() => setIsZoomed(true)}
            className="absolute top-3 right-3 w-8 h-8 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-colors"
          >
            <MagnifyingGlassIcon className="w-4 h-4 text-white" />
          </button>

          {/* Навигация - только если несколько изображений */}
          {hasMultipleImages && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronLeftIcon className="w-4 h-4 text-white" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronRightIcon className="w-4 h-4 text-white" />
              </button>

              {/* Счетчик изображений */}
              <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                {currentImageIndex + 1} / {allImages.length}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Миниатюры - только если несколько изображений */}
      {hasMultipleImages && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {allImages.map((image, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`flex-shrink-0 w-12 h-12 rounded-md overflow-hidden border-2 transition-all ${
                index === currentImageIndex
                  ? 'border-blue-500 ring-1 ring-blue-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <img
                src={image}
                alt={`${product.name} ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Модальное окно для увеличенного изображения */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
          >
            {/* Кнопка закрытия */}
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-4 right-4 w-12 h-12 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <XMarkIcon className="w-6 h-6 text-white" />
            </button>

            {/* Увеличенное изображение */}
            <motion.img
              src={currentImage}
              alt={product.name}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Навигация в полноэкранном режиме */}
            {hasMultipleImages && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-colors"
                >
                  <ChevronLeftIcon className="w-6 h-6 text-white" />
                </button>

                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-colors"
                >
                  <ChevronRightIcon className="w-6 h-6 text-white" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
} 