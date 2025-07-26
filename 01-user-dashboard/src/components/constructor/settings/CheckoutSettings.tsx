'use client'

import React from 'react'
import { ConstructorIcon } from '../icons'

interface CheckoutSettingsProps {
  requirePhone?: boolean
  requireEmail?: boolean
  requireAddress?: boolean
  enableDelivery?: boolean
  enablePickup?: boolean
  paymentMethod?: 'multiple' | 'card' | 'cash'
  autoConfirm?: boolean
  onRequirePhoneChange?: (require: boolean) => void
  onRequireEmailChange?: (require: boolean) => void
  onRequireAddressChange?: (require: boolean) => void
  onEnableDeliveryChange?: (enable: boolean) => void
  onEnablePickupChange?: (enable: boolean) => void
  onPaymentMethodChange?: (method: 'multiple' | 'card' | 'cash') => void
  onAutoConfirmChange?: (auto: boolean) => void
}

export default function CheckoutSettings({
  requirePhone = true,
  requireEmail = false,
  requireAddress = true,
  enableDelivery = true,
  enablePickup = true,
  paymentMethod = 'multiple',
  autoConfirm = false,
  onRequirePhoneChange,
  onRequireEmailChange,
  onRequireAddressChange,
  onEnableDeliveryChange,
  onEnablePickupChange,
  onPaymentMethodChange,
  onAutoConfirmChange
}: CheckoutSettingsProps) {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* 🛒 ЗАГОЛОВОК */}
      <div className="p-6 border-b border-gray-200/80 bg-gradient-to-b from-white to-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-red-500/20">
            <span className="text-white text-lg">🛒</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Оформление заказа</h3>
            <p className="text-sm text-gray-500">Настройка процесса заказа</p>
          </div>
        </div>
      </div>

      {/* 📝 КОНТЕНТ */}
      <div className="flex-1 overflow-y-auto">
        {/* ОБЯЗАТЕЛЬНЫЕ ПОЛЯ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Обязательные поля
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Номер телефона</span>
                <p className="text-sm text-gray-500">Запрашивать телефон клиента</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={requirePhone}
                  onChange={(e) => onRequirePhoneChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Email адрес</span>
                <p className="text-sm text-gray-500">Запрашивать email для чека</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={requireEmail}
                  onChange={(e) => onRequireEmailChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Адрес доставки</span>
                <p className="text-sm text-gray-500">Запрашивать адрес клиента</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={requireAddress}
                  onChange={(e) => onRequireAddressChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* СПОСОБЫ ДОСТАВКИ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Способы доставки
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Доставка курьером</span>
                <p className="text-sm text-gray-500">Доставка по указанному адресу</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableDelivery}
                  onChange={(e) => onEnableDeliveryChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Самовывоз</span>
                <p className="text-sm text-gray-500">Забрать в точке выдачи</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={enablePickup}
                  onChange={(e) => onEnablePickupChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* СПОСОБЫ ОПЛАТЫ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Способы оплаты
            </h4>
          </div>
          <div className="space-y-3">
            {[
              { id: 'multiple', name: 'Несколько способов', desc: 'Карта, наличные, СБП' },
              { id: 'card', name: 'Только карта', desc: 'Банковские карты' },
              { id: 'cash', name: 'Только наличные', desc: 'Оплата при получении' }
            ].map((method) => (
              <button
                key={method.id}
                onClick={() => onPaymentMethodChange?.(method.id as 'multiple' | 'card' | 'cash')}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  paymentMethod === method.id
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{method.name}</div>
                    <div className="text-sm text-gray-500">{method.desc}</div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    paymentMethod === method.id
                      ? 'border-red-500 bg-red-500'
                      : 'border-gray-300'
                  }`}>
                    {paymentMethod === method.id && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ДОПОЛНИТЕЛЬНЫЕ НАСТРОЙКИ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Дополнительные настройки
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Автоподтверждение</span>
                <p className="text-sm text-gray-500">Автоматически подтверждать заказы</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoConfirm}
                  onChange={(e) => onAutoConfirmChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* ПРЕВЬЮ */}
        <div className="p-6 bg-gray-50/50">
          <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
            <span className="text-red-500">👁️</span>
            Предварительный просмотр
          </h5>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Телефон</span>
                <span className={requirePhone ? 'text-green-600' : 'text-gray-400'}>
                  {requirePhone ? '✓ Обязательно' : '✗ Необязательно'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Email</span>
                <span className={requireEmail ? 'text-green-600' : 'text-gray-400'}>
                  {requireEmail ? '✓ Обязательно' : '✗ Необязательно'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Адрес</span>
                <span className={requireAddress ? 'text-green-600' : 'text-gray-400'}>
                  {requireAddress ? '✓ Обязательно' : '✗ Необязательно'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Доставка</span>
                <span className={enableDelivery ? 'text-green-600' : 'text-gray-400'}>
                  {enableDelivery ? '✓ Включена' : '✗ Отключена'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Самовывоз</span>
                <span className={enablePickup ? 'text-green-600' : 'text-gray-400'}>
                  {enablePickup ? '✓ Включен' : '✗ Отключен'}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Оплата</span>
                  <span className="text-gray-900 font-medium">
                    {paymentMethod === 'multiple' ? 'Несколько способов' : 
                     paymentMethod === 'card' ? 'Только карта' : 'Только наличные'}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Автоподтверждение</span>
                <span className={autoConfirm ? 'text-green-600' : 'text-gray-400'}>
                  {autoConfirm ? '✓ Включено' : '✗ Отключено'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 