'use client'

import React from 'react'
import { Product } from '../types'
import { DesignStyles } from '../designs/types'

interface CharacteristicsProps {
  product: Product
  styles: DesignStyles
  showCharacteristics: boolean
}

export default function Characteristics({ product, styles, showCharacteristics }: CharacteristicsProps) {
  if (!showCharacteristics) return null

  return (
    <div className={`space-y-3 ${styles.section}`}>
      <h3 className={`${styles.sectionTitle}`}>Характеристики</h3>
      <div className="space-y-2">
        {/* Основные характеристики */}
        {product.brand && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Бренд</span>
            <span className="text-gray-900 font-medium">{product.brand}</span>
          </div>
        )}
        
        {product.sku && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Артикул</span>
            <span className="text-gray-900 font-medium">{product.sku}</span>
          </div>
        )}
        
        {product.unit && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Единица измерения</span>
            <span className="text-gray-900 font-medium">{product.unit}</span>
          </div>
        )}
        
        {/* Физические характеристики */}
        {product.weight && product.weight > 0 && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Вес</span>
            <span className="text-gray-900 font-medium">{product.weight} {product.weight_unit || 'кг'}</span>
          </div>
        )}
        
        {product.dimensions_length && product.dimensions_width && product.dimensions_height && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Размеры</span>
            <span className="text-gray-900 font-medium">
              {product.dimensions_length}×{product.dimensions_width}×{product.dimensions_height} {product.dimensions_unit || 'см'}
            </span>
          </div>
        )}
        
        {product.material && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Материал</span>
            <span className="text-gray-900 font-medium">{product.material}</span>
          </div>
        )}
        
        {product.color && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Цвет</span>
            <span className="text-gray-900 font-medium">{product.color}</span>
          </div>
        )}
        
        {product.condition && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Состояние</span>
            <span className="text-gray-900 font-medium">
              {product.condition === 'new' ? 'Новое' : 
               product.condition === 'used' ? 'Б/у' : 
               product.condition === 'refurbished' ? 'Восстановленное' : product.condition}
            </span>
          </div>
        )}
        
        {product.warranty_months && product.warranty_months > 0 && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Гарантия</span>
            <span className="text-gray-900 font-medium">{product.warranty_months} мес.</span>
          </div>
        )}
        
        {/* Для еды */}
        {product.calories && product.calories > 0 && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Калорийность</span>
            <span className="text-gray-900 font-medium">{product.calories} ккал</span>
          </div>
        )}
        
        {product.portion_weight && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Вес порции</span>
            <span className="text-gray-900 font-medium">{product.portion_weight}</span>
          </div>
        )}
        
        {product.cooking_time && product.cooking_time > 0 && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Время приготовления</span>
            <span className="text-gray-900 font-medium">{product.cooking_time} мин</span>
          </div>
        )}
        
        {/* Для цифровых товаров */}
        {product.file_size && product.file_size > 0 && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Размер файла</span>
            <span className="text-gray-900 font-medium">{product.file_size} {product.file_size_unit || 'МБ'}</span>
          </div>
        )}
        
        {product.file_format && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Формат</span>
            <span className="text-gray-900 font-medium">{product.file_format}</span>
          </div>
        )}
        
        {/* Для услуг */}
        {product.service_duration && product.service_duration > 0 && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Длительность</span>
            <span className="text-gray-900 font-medium">
              {product.service_duration} {product.service_duration_unit === 'minutes' ? 'мин' : 
                                          product.service_duration_unit === 'hours' ? 'ч' : 
                                          product.service_duration_unit || 'мин'}
            </span>
          </div>
        )}
        
        {product.venue && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Место проведения</span>
            <span className="text-gray-900 font-medium">{product.venue}</span>
          </div>
        )}
        
        {/* Размеры одежды/обуви */}
        {product.clothing_sizes && product.clothing_sizes.length > 0 && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Размеры одежды</span>
            <span className="text-gray-900 font-medium">{product.clothing_sizes.join(', ')}</span>
          </div>
        )}
        
        {product.shoe_sizes && product.shoe_sizes.length > 0 && (
          <div className={`${styles.characteristic}`}>
            <span className="text-gray-600">Размеры обуви</span>
            <span className="text-gray-900 font-medium">{product.shoe_sizes.join(', ')}</span>
          </div>
        )}
        
        {/* Если нет характеристик, показываем базовые */}
        {!product.brand && !product.sku && !product.weight && !product.material && !product.color && 
         !product.calories && !product.file_size && !product.service_duration && 
         (!product.clothing_sizes || product.clothing_sizes.length === 0) && 
         (!product.shoe_sizes || product.shoe_sizes.length === 0) && (
          <div className="text-center py-4 text-gray-500">
            <p>Характеристики не указаны</p>
          </div>
        )}
      </div>
    </div>
  )
} 