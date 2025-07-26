'use client'

import React, { useState } from 'react'
import TelegramHeader from './TelegramHeader'

export interface CheckoutItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

interface CheckoutPreviewProps {
  requirePhone: boolean
  requireEmail: boolean
  requireAddress: boolean
  enableDelivery: boolean
  enablePickup: boolean
  paymentMethod: 'multiple' | 'card' | 'cash'
  autoConfirm: boolean
  currency: string
  items?: CheckoutItem[]
  botName?: string // Добавляем название бота для шапки
}

export default function CheckoutPreview({
  requirePhone,
  requireEmail,
  requireAddress,
  enableDelivery,
  enablePickup,
  paymentMethod,
  autoConfirm,
  items = [],
  currency = 'RUB',
  botName = 'MyBot'
}: CheckoutPreviewProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedDelivery, setSelectedDelivery] = useState(enableDelivery ? 'delivery' : 'pickup')
  const [selectedPayment, setSelectedPayment] = useState(
    paymentMethod === 'multiple' ? 'card' : 
    paymentMethod === 'card' ? 'card' : 'cash'
  )

  // Демо товары если не переданы
  const demoItems: CheckoutItem[] = items.length > 0 ? items : [
    {
      id: '1',
      name: 'iPhone 15 Pro Max',
      price: 129990,
      quantity: 1,
      image: '/api/placeholder/60/60'
    },
    {
      id: '2',
      name: 'AirPods Pro',
      price: 24990,
      quantity: 1,
      image: '/api/placeholder/60/60'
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
  const deliveryPrice = selectedDelivery === 'delivery' ? 500 : 0
  const finalPrice = totalPrice + deliveryPrice

  const steps = [
    { id: 1, name: 'Контакты', icon: '👤' },
    { id: 2, name: 'Доставка', icon: '🚚' },
    { id: 3, name: 'Оплата', icon: '💳' },
    { id: 4, name: 'Подтверждение', icon: '✅' }
  ]

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-6 px-4">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
            step.id <= currentStep 
              ? 'bg-red-500 text-white' 
              : 'bg-gray-200 text-gray-500'
          }`}>
            {step.id < currentStep ? '✓' : step.icon}
          </div>
          {index < steps.length - 1 && (
            <div className={`w-8 h-0.5 mx-2 ${
              step.id < currentStep ? 'bg-red-500' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  )

  const renderContactsStep = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Контактная информация</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Имя
        </label>
        <input 
          type="text" 
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent" 
          placeholder="Ваше имя"
          defaultValue="Иван Петров"
        />
      </div>

      {requirePhone && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Телефон <span className="text-red-500">*</span>
          </label>
          <input 
            type="tel" 
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent" 
            placeholder="+7 (999) 123-45-67"
            defaultValue="+7 (999) 123-45-67"
          />
        </div>
      )}

      {requireEmail && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email <span className="text-red-500">*</span>
          </label>
          <input 
            type="email" 
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent" 
            placeholder="email@example.com"
            defaultValue="ivan@example.com"
          />
        </div>
      )}

      {requireAddress && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Адрес <span className="text-red-500">*</span>
          </label>
          <textarea 
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent h-20 resize-none" 
            placeholder="Улица, дом, квартира"
            defaultValue="ул. Примерная, д. 123, кв. 45"
          />
        </div>
      )}
    </div>
  )

  const renderDeliveryStep = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Способ доставки</h3>
      
      <div className="space-y-3">
        {enableDelivery && (
          <label className="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="delivery"
              value="delivery"
              checked={selectedDelivery === 'delivery'}
              onChange={(e) => setSelectedDelivery(e.target.value)}
              className="mr-4 text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Доставка курьером</div>
                  <div className="text-sm text-gray-500">1-2 рабочих дня</div>
                </div>
                <div className="text-sm font-medium text-gray-900">
                  500 {getCurrencySymbol(currency)}
                </div>
              </div>
            </div>
          </label>
        )}

        {enablePickup && (
          <label className="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="delivery"
              value="pickup"
              checked={selectedDelivery === 'pickup'}
              onChange={(e) => setSelectedDelivery(e.target.value)}
              className="mr-4 text-red-500 focus:ring-red-500"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Самовывоз</div>
                  <div className="text-sm text-gray-500">ул. Центральная, 1</div>
                </div>
                <div className="text-sm font-medium text-green-600">
                  Бесплатно
                </div>
              </div>
            </div>
          </label>
        )}
      </div>
    </div>
  )

  const renderPaymentStep = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Способ оплаты</h3>
      
      <div className="space-y-3">
        {(paymentMethod === 'multiple' || paymentMethod === 'card') && (
          <label className="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="payment"
              value="card"
              checked={selectedPayment === 'card'}
              onChange={(e) => setSelectedPayment(e.target.value)}
              className="mr-4 text-red-500 focus:ring-red-500"
            />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <div className="font-medium text-gray-900">Банковская карта</div>
                <div className="text-sm text-gray-500">Visa, MasterCard, МИР</div>
              </div>
            </div>
          </label>
        )}

        {(paymentMethod === 'multiple' || paymentMethod === 'cash') && (
          <label className="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={selectedPayment === 'cash'}
              onChange={(e) => setSelectedPayment(e.target.value)}
              className="mr-4 text-red-500 focus:ring-red-500"
            />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <div className="font-medium text-gray-900">Наличные</div>
                <div className="text-sm text-gray-500">Оплата при получении</div>
              </div>
            </div>
          </label>
        )}

        {paymentMethod === 'multiple' && (
          <label className="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="payment"
              value="sbp"
              checked={selectedPayment === 'sbp'}
              onChange={(e) => setSelectedPayment(e.target.value)}
              className="mr-4 text-red-500 focus:ring-red-500"
            />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="font-medium text-gray-900">СБП</div>
                <div className="text-sm text-gray-500">Система быстрых платежей</div>
              </div>
            </div>
          </label>
        )}
      </div>
    </div>
  )

  const renderConfirmationStep = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Подтверждение заказа</h3>
      
      {/* Товары */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900">Ваш заказ:</h4>
        {demoItems.map((item) => (
          <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <img 
              src={item.image} 
              alt={item.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-900 text-sm">{item.name}</div>
              <div className="text-sm text-gray-500">
                {item.quantity} × {item.price.toLocaleString()} {getCurrencySymbol(currency)}
              </div>
            </div>
            <div className="font-medium text-gray-900">
              {(item.price * item.quantity).toLocaleString()} {getCurrencySymbol(currency)}
            </div>
          </div>
        ))}
      </div>

      {/* Итого */}
      <div className="space-y-2 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Товары:</span>
          <span className="text-gray-900">{totalPrice.toLocaleString()} {getCurrencySymbol(currency)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Доставка:</span>
          <span className="text-gray-900">
            {deliveryPrice > 0 ? `${deliveryPrice.toLocaleString()} ${getCurrencySymbol(currency)}` : 'Бесплатно'}
          </span>
        </div>
        <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200">
          <span className="text-gray-900">Итого:</span>
          <span className="text-gray-900">{finalPrice.toLocaleString()} {getCurrencySymbol(currency)}</span>
        </div>
      </div>

      {autoConfirm && (
        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm text-green-700 font-medium">Заказ будет автоматически подтвержден</span>
          </div>
        </div>
      )}
    </div>
  )

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderContactsStep()
      case 2:
        return renderDeliveryStep()
      case 3:
        return renderPaymentStep()
      case 4:
        return renderConfirmationStep()
      default:
        return renderContactsStep()
    }
  }

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Telegram шапка */}
      <TelegramHeader botName={botName} title="Оформление заказа" />

      <div className="flex-1 overflow-y-auto p-4">
        {/* Индикатор шагов */}
        {renderStepIndicator()}

        {/* Содержимое текущего шага */}
        <div className="mb-6">
          {renderCurrentStep()}
        </div>

        {/* Кнопки навигации */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          {currentStep > 1 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Назад
            </button>
          )}
          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="flex-1 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors"
            >
              Далее
            </button>
          ) : (
            <button className="flex-1 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors">
              Подтвердить заказ
            </button>
          )}
        </div>
      </div>
    </div>
  )
} 