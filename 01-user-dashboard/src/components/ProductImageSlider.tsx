'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface ProductImageSliderProps {
  product: {
    id: number;
    name: string;
    images?: string[];
    image_url?: string;
  };
  className?: string;
}

export default function ProductImageSlider({ product, className = '' }: ProductImageSliderProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  // Собираем все изображения товара 
  const allImages = (() => {
    const images: string[] = [];
    
    // Добавляем image_url если есть
    if (product.image_url) {
      images.push(product.image_url);
    }
    
    // Добавляем images если есть и они не дублируют image_url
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

  // Сбрасываем индекс при изменении товара
  useEffect(() => {
    setCurrentImageIndex(0);
    setImageError(false);
  }, [product.id]);

  // Для отладки - выводим количество изображений
  useEffect(() => {
    console.log(`🖼️ Товар ${product.id}: ${allImages.length} изображений`);
  }, [product.id, allImages.length]);

  // Переключение изображений
  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newIndex = (currentImageIndex + 1) % allImages.length;
    console.log(`➡️ Переключаем на изображение ${newIndex + 1}/${allImages.length}`);
    setCurrentImageIndex(newIndex);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
    console.log(`⬅️ Переключаем на изображение ${newIndex + 1}/${allImages.length}`);
    setCurrentImageIndex(newIndex);
  };

  const goToImage = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log(`🎯 Переходим к изображению ${index + 1}/${allImages.length}`);
    setCurrentImageIndex(index);
  };

  // Если нет изображений, показываем placeholder
  if (allImages.length === 0) {
    return (
      <div className={`aspect-[4/3] bg-gray-100 relative overflow-hidden ${className}`}>
        <div className="w-full h-full flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 flex">
          <div className="text-3xl mb-1">📦</div>
          <div className="text-xs text-gray-500 font-medium">Фото товара</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`aspect-[4/3] bg-gray-100 relative overflow-hidden ${className}`}>
      {/* Основное изображение */}
      <AnimatePresence mode="wait">
        {currentImage && (
          <motion.img
            key={currentImageIndex}
            src={currentImage}
            alt={product.name}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onLoad={() => {
              setImageError(false);
            }}
            onError={() => {
              console.log(`❌ Ошибка загрузки изображения: ${currentImage}`);
              setImageError(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Error placeholder */}
      {imageError && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center">
          <div className="text-3xl mb-1">📦</div>
          <div className="text-xs text-gray-500 font-medium">Фото товара</div>
        </div>
      )}

      {/* Навигация - показываем только если несколько изображений */}
      {hasMultipleImages && !imageError && (
        <>
          {/* Стрелки навигации */}
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 z-30 shadow-lg"
            style={{ pointerEvents: 'auto' }}
          >
            <ChevronLeftIcon className="w-4 h-4 text-white" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 z-30 shadow-lg"
            style={{ pointerEvents: 'auto' }}
          >
            <ChevronRightIcon className="w-4 h-4 text-white" />
          </button>

          {/* Индикаторы точек */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
            {allImages.map((_, index) => (
              <button
                key={index}
                onClick={(e) => goToImage(index, e)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentImageIndex 
                    ? 'bg-white shadow-lg' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
                style={{ pointerEvents: 'auto' }}
              />
            ))}
          </div>

          {/* Счетчик изображений */}
          <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full z-20 shadow-lg">
            {currentImageIndex + 1} / {allImages.length}
          </div>


        </>
      )}
    </div>
  );
} 