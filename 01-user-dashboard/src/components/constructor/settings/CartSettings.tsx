'use client'

import React, { useState } from 'react'
import { ConstructorIcon } from '../icons'

interface CartSettingsProps {
  cartStyle?: 'sidebar' | 'modal'
  showQuantity?: boolean
  showTotalPrice?: boolean
  showContinueShopping?: boolean
  showEmptyCartMessage?: boolean
  autoSave?: boolean
  currency?: string
  onCartStyleChange?: (style: 'sidebar' | 'modal') => void
  onShowQuantityChange?: (show: boolean) => void
  onShowTotalPriceChange?: (show: boolean) => void
  onShowContinueShoppingChange?: (show: boolean) => void
  onShowEmptyCartMessageChange?: (show: boolean) => void
  onAutoSaveChange?: (auto: boolean) => void
  onCurrencyChange?: (currency: string) => void
}

export default function CartSettings({
  cartStyle = 'sidebar',
  showQuantity = true,
  showTotalPrice = true,
  showContinueShopping = true,
  showEmptyCartMessage = true,
  autoSave = true,
  currency = 'RUB',
  onCartStyleChange,
  onShowQuantityChange,
  onShowTotalPriceChange,
  onShowContinueShoppingChange,
  onShowEmptyCartMessageChange,
  onAutoSaveChange,
  onCurrencyChange
}: CartSettingsProps) {

  return (
    <div className="p-6 space-y-6">
      {/* ЗАГОЛОВОК */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200/50 p-5 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-orange-500/20">
            <ConstructorIcon name="cart" className="text-white" size="md" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg">Корзина</h3>
            <p className="text-sm text-gray-600 font-medium">Настройки корзины покупок</p>
          </div>
        </div>
        <p className="text-sm text-orange-700 bg-orange-100/50 rounded-lg p-3">
          Настройте внешний вид и поведение корзины товаров
        </p>
      </div>

      {/* СТИЛЬ КОРЗИНЫ */}
      <div className="bg-white rounded-xl border border-gray-200/50 shadow-sm">
        <div className="p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <ConstructorIcon name="settings" className="text-gray-600" size="sm" />
            Стиль отображения
          </h4>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { 
                id: 'sidebar', 
                name: 'Боковая панель', 
                desc: 'Выдвигается справа',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h2m0-14h6a2 2 0 012 2v10a2 2 0 01-2 2H9m0-14v14" />
                  </svg>
                )
              },
              { 
                id: 'modal', 
                name: 'Модальное окно', 
                desc: 'Всплывающее окно',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                )
              }
            ].map((style) => (
              <button
                key={style.id}
                onClick={() => onCartStyleChange?.(style.id as 'sidebar' | 'modal')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  cartStyle === style.id
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center ${
                  cartStyle === style.id ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {style.icon}
                </div>
                <div className="text-sm font-medium text-gray-900">{style.name}</div>
                <div className="text-xs text-gray-500">{style.desc}</div>
              </button>
            ))}
          </div>

          {/* ВАЛЮТА */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Валюта</label>
            <div className="flex gap-2">
              {[
                { id: 'RUB', name: '₽ Рубли', symbol: '₽' },
                { id: 'USD', name: '$ Доллары', symbol: '$' },
                { id: 'EUR', name: '€ Евро', symbol: '€' }
              ].map((curr) => (
                <button
                  key={curr.id}
                  onClick={() => onCurrencyChange?.(curr.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currency === curr.id
                      ? 'bg-orange-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {curr.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ОТОБРАЖАЕМЫЕ ЭЛЕМЕНТЫ */}
      <div className="bg-white rounded-xl border border-gray-200/50 shadow-sm">
        <div className="p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <ConstructorIcon name="settings" className="text-gray-600" size="sm" />
            Отображаемые элементы
          </h4>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-lg border border-gray-200/50">
              <div>
                <div className="font-medium text-gray-900">Количество товаров</div>
                <div className="text-sm text-gray-500">Счетчик количества в корзине</div>
              </div>
              <button
                onClick={() => onShowQuantityChange?.(!showQuantity)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  showQuantity ? 'bg-orange-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showQuantity ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-lg border border-gray-200/50">
              <div>
                <div className="font-medium text-gray-900">Общая стоимость</div>
                <div className="text-sm text-gray-500">Итоговая сумма заказа</div>
              </div>
              <button
                onClick={() => onShowTotalPriceChange?.(!showTotalPrice)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  showTotalPrice ? 'bg-orange-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showTotalPrice ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-lg border border-gray-200/50">
              <div>
                <div className="font-medium text-gray-900">Продолжить покупки</div>
                <div className="text-sm text-gray-500">Кнопка возврата к каталогу</div>
              </div>
              <button
                onClick={() => onShowContinueShoppingChange?.(!showContinueShopping)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  showContinueShopping ? 'bg-orange-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showContinueShopping ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-lg border border-gray-200/50">
              <div>
                <div className="font-medium text-gray-900">Сообщение пустой корзины</div>
                <div className="text-sm text-gray-500">Текст когда корзина пуста</div>
              </div>
              <button
                onClick={() => onShowEmptyCartMessageChange?.(!showEmptyCartMessage)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  showEmptyCartMessage ? 'bg-orange-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showEmptyCartMessage ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ПОВЕДЕНИЕ КОРЗИНЫ */}
      <div className="bg-white rounded-xl border border-gray-200/50 shadow-sm">
        <div className="p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Поведение
          </h4>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-lg border border-gray-200/50">
              <div>
                <div className="font-medium text-gray-900">Автосохранение</div>
                <div className="text-sm text-gray-500">Сохранять корзину между сессиями</div>
              </div>
              <button
                onClick={() => onAutoSaveChange?.(!autoSave)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  autoSave ? 'bg-orange-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    autoSave ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ПРЕВЬЮ КОРЗИНЫ */}
      <div className="bg-white rounded-xl border border-gray-200/50 shadow-sm">
        <div className="p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Превью корзины
          </h4>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 max-w-sm">
              <div className="flex items-center justify-between mb-4">
                <h5 className="font-semibold text-gray-900">Корзина</h5>
                {showQuantity && (
                  <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">2 товара</span>
                )}
              </div>
              
              {/* Товары в корзине */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Товар 1</div>
                    <div className="text-xs text-gray-500">1 × 1 200 {currency === 'RUB' ? '₽' : currency === 'USD' ? '$' : '€'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Товар 2</div>
                    <div className="text-xs text-gray-500">1 × 890 {currency === 'RUB' ? '₽' : currency === 'USD' ? '$' : '€'}</div>
                  </div>
                </div>
              </div>

              {showTotalPrice && (
                <div className="border-t pt-3 mb-4">
                  <div className="flex justify-between font-semibold">
                    <span>Итого:</span>
                    <span>2 090 {currency === 'RUB' ? '₽' : currency === 'USD' ? '$' : '€'}</span>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <button className="w-full bg-orange-600 text-white py-2 rounded-lg text-sm hover:bg-orange-700 transition-colors">
                  Оформить заказ
                </button>
                {showContinueShopping && (
                  <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                    Продолжить покупки
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 