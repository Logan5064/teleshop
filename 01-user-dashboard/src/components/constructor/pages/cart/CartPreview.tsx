'use client'

import React from 'react'
import TelegramHeader from './TelegramHeader'

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

interface CartPreviewProps {
  cartStyle: 'sidebar' | 'modal'
  showQuantity: boolean
  showTotalPrice: boolean
  showContinueShopping: boolean
  showEmptyCartMessage: boolean
  currency: string
  items?: CartItem[]
  botName?: string // Добавляем название бота для шапки
}

export default function CartPreview({
  cartStyle,
  showQuantity,
  showTotalPrice,
  showContinueShopping,
  showEmptyCartMessage,
  currency,
  items = [],
  botName
}: CartPreviewProps) {
  // Демо товары если корзина пустая
  const demoItems: CartItem[] = items.length > 0 ? items : [
    {
      id: '1',
      name: 'iPhone 15 Pro Max',
      price: 129990,
      quantity: 1,
      image: '/api/placeholder/80/80'
    },
    {
      id: '2', 
      name: 'AirPods Pro',
      price: 24990,
      quantity: 2,
      image: '/api/placeholder/80/80'
    }
  ]

  const getCurrencySymbol = (curr: string) => {
    const symbols: Record<string, string> = {
      'RUB': '₽',
      'USD': '$',
      'EUR': '€'
    }
    return symbols[curr] || '₽'
  }

  const totalPrice = demoItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const totalQuantity = demoItems.reduce((sum, item) => sum + item.quantity, 0)

  if (cartStyle === 'modal') {
    return (
      <div className="w-full h-full flex flex-col bg-black bg-opacity-50">
        {/* Модальное окно корзины */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden">
            {/* Заголовок модального окна */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">
                Корзина {showQuantity && `(${totalQuantity})`}
              </h3>
              <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Содержимое корзины */}
            <div className="flex-1 overflow-y-auto p-4">
              {demoItems.length === 0 ? (
                showEmptyCartMessage && (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" />
                      </svg>
                    </div>
                    <p className="text-gray-500 font-medium">Корзина пуста</p>
                    <p className="text-sm text-gray-400 mt-1">Добавьте товары для оформления заказа</p>
                  </div>
                )
              ) : (
                <div className="space-y-3">
                  {demoItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 text-sm truncate">{item.name}</h4>
                        <p className="text-sm text-gray-500">
                          {item.price.toLocaleString()} {getCurrencySymbol(currency)}
                        </p>
                      </div>
                      {showQuantity && (
                        <div className="flex items-center gap-2">
                          <button className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold">−</span>
                          </button>
                          <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                          <button className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold">+</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Футер модального окна */}
            {demoItems.length > 0 && (
              <div className="p-4 border-t border-gray-200 space-y-3">
                {showTotalPrice && (
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">Итого:</span>
                    <span className="text-lg font-bold text-gray-900">
                      {totalPrice.toLocaleString()} {getCurrencySymbol(currency)}
                    </span>
                  </div>
                )}
                <div className="space-y-2">
                  <button className="w-full py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                    Оформить заказ
                  </button>
                  {showContinueShopping && (
                    <button className="w-full py-2 text-gray-600 font-medium hover:text-gray-800 transition-colors">
                      Продолжить покупки
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Боковая панель (sidebar)
  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Telegram шапка */}
      <TelegramHeader botName={botName} title="Корзина" />

      {/* Содержимое корзины */}
      <div className="flex-1 overflow-y-auto p-4">
        {demoItems.length === 0 ? (
          showEmptyCartMessage && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" />
                </svg>
              </div>
              <p className="text-gray-500 font-medium mb-1">Корзина пуста</p>
              <p className="text-sm text-gray-400">Добавьте товары для оформления заказа</p>
            </div>
          )
        ) : (
          <div className="space-y-4">
            {demoItems.map((item) => (
              <div key={item.id} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                  <p className="text-gray-600 mb-2">
                    {item.price.toLocaleString()} {getCurrencySymbol(currency)}
                  </p>
                  {showQuantity && (
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">Количество:</span>
                      <div className="flex items-center gap-2">
                        <button className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50">
                          <span className="text-sm font-bold">−</span>
                        </button>
                        <span className="text-sm font-semibold w-8 text-center">{item.quantity}</span>
                        <button className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50">
                          <span className="text-sm font-bold">+</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <button className="w-6 h-6 text-gray-400 hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Футер корзины */}
      {demoItems.length > 0 && (
        <div className="p-4 bg-white border-t border-gray-200 space-y-4">
          {showTotalPrice && (
            <div className="flex justify-between items-center py-2">
              <span className="text-lg font-semibold text-gray-900">Итого:</span>
              <span className="text-xl font-bold text-gray-900">
                {totalPrice.toLocaleString()} {getCurrencySymbol(currency)}
              </span>
            </div>
          )}
          <div className="space-y-3">
            <button className="w-full py-4 bg-blue-500 text-white rounded-xl font-semibold text-lg hover:bg-blue-600 transition-colors">
              Оформить заказ
            </button>
            {showContinueShopping && (
              <button className="w-full py-3 text-gray-600 font-medium hover:text-gray-800 transition-colors">
                Продолжить покупки
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
} 