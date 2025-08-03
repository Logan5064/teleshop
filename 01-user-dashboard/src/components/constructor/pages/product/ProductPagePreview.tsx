'use client'

import React from 'react'
import TelegramHeader from '../../TelegramHeader'
import ImageGallery from './components/ImageGallery'
import ProductInfo from './components/ProductInfo'
import Characteristics from './components/Characteristics'
import PurchaseButton from './components/PurchaseButton'
import { useDesignStyles } from './hooks/useDesignStyles'
import { ProductPagePreviewProps } from './types'

export default function ProductPagePreview({
  showGallery,
  showDescription,
  showCharacteristics,
  showReviews,
  showRelated,
  buttonText,
  buttonStyle,
  designStyle = 'classic',
  product,
  botName
}: ProductPagePreviewProps) {
  const styles = useDesignStyles(designStyle)
  
  console.log('🎨 ProductPagePreview получил designStyle:', designStyle)
  console.log('🎨 Применяемые стили:', styles)

  // Безопасная проверка на существование продукта
  if (!product) {
    return (
      <div className="w-full h-full flex flex-col bg-white">
        <TelegramHeader botName={botName} title="Товар" />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="text-lg mb-2">Товар не выбран</div>
            <div className="text-sm">Выберите товар для предварительного просмотра</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`w-full h-full flex flex-col ${styles.container}`}>
      {/* Telegram шапка */}
      <TelegramHeader botName={botName} title="Товар" />

      {/* 🖼️ CONTENT */}
      <div className="flex-1 overflow-y-auto">
        {/* ГАЛЕРЕЯ ИЗОБРАЖЕНИЙ */}
        <ImageGallery product={product} showGallery={showGallery} designStyle={designStyle} />

        <div className={`${styles.content}`}>
          {/* ОСНОВНАЯ ИНФОРМАЦИЯ */}
          <ProductInfo 
            product={product} 
            styles={styles} 
            showReviews={showReviews} 
          />

          {/* ОПИСАНИЕ */}
          {showDescription && product.description && (
            <div className={`space-y-2 ${styles.section}`}>
              <h3 className={`${styles.sectionTitle}`}>Описание</h3>
              <p className={`${styles.text}`}>
                {product.description}
              </p>
            </div>
          )}

          {/* ИНГРЕДИЕНТЫ (для еды) */}
          {product.ingredients && product.ingredients.length > 0 && (
            <div className={`space-y-2 ${styles.section}`}>
              <h3 className={`${styles.sectionTitle}`}>Состав</h3>
              <p className={`${styles.text}`}>
                {product.ingredients.join(', ')}
              </p>
            </div>
          )}

          {/* АЛЛЕРГЕНЫ (для еды) */}
          {product.allergens && product.allergens.length > 0 && (
            <div className={`space-y-2 ${styles.section}`}>
              <h3 className={`${styles.sectionTitle}`}>⚠️ Аллергены</h3>
              <p className={`text-orange-700 leading-relaxed bg-orange-50 p-3 rounded-lg ${styles.text}`}>
                {product.allergens.join(', ')}
              </p>
            </div>
          )}

          {/* СИСТЕМНЫЕ ТРЕБОВАНИЯ (для цифровых товаров) */}
          {product.system_requirements && (
            <div className={`space-y-2 ${styles.section}`}>
              <h3 className={`${styles.sectionTitle}`}>Системные требования</h3>
              <p className={`${styles.text}`}>
                {product.system_requirements}
              </p>
            </div>
          )}

          {/* ЧТО ВКЛЮЧЕНО (для услуг) */}
          {product.included && (
            <div className={`space-y-2 ${styles.section}`}>
              <h3 className={`${styles.sectionTitle}`}>Что включено</h3>
              <p className={`${styles.text}`}>
                {product.included}
              </p>
            </div>
          )}

          {/* ТРЕБОВАНИЯ (для услуг) */}
          {product.requirements && (
            <div className={`space-y-2 ${styles.section}`}>
              <h3 className={`${styles.sectionTitle}`}>Требования</h3>
              <p className={`${styles.text}`}>
                {product.requirements}
              </p>
            </div>
          )}

          {/* ХАРАКТЕРИСТИКИ */}
          <Characteristics 
            product={product} 
            styles={styles} 
            showCharacteristics={showCharacteristics} 
          />

          {/* ПОХОЖИЕ ТОВАРЫ */}
          {showRelated && (
            <div className={`space-y-3 ${styles.section}`}>
              <h3 className={`${styles.sectionTitle}`}>Похожие товары</h3>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex-shrink-0 w-24">
                    <div className="aspect-square bg-gray-100 rounded-lg mb-2"></div>
                    <div className="text-xs text-gray-600 text-center">Товар {item}</div>
                    <div className="text-sm font-medium text-center">1 299 ₽</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 🛒 КНОПКА ПОКУПКИ */}
      <PurchaseButton 
        product={product}
        styles={styles}
        buttonText={buttonText}
        buttonStyle={buttonStyle}
        designStyle={designStyle}
      />
    </div>
  )
} 