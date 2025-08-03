'use client'

import React from 'react'
import { usePageSettings } from '@/hooks/constructor/usePageSettings'
import TelegramHeader from '../../TelegramHeader'

interface CheckoutPreviewProps {
  className?: string
  botName?: string
}

export default function CheckoutPreview({ className = '', botName }: CheckoutPreviewProps) {
  const { pageSettings } = usePageSettings()
  const checkoutSettings = pageSettings?.checkout || {}

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Telegram шапка */}
      <TelegramHeader botName={botName} title="Оформление заказа" />
      
      {/* Содержимое оформления заказа */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="order-summary">
          <h3>Ваш заказ</h3>
          <div className="order-items">
            <div className="order-item">
              <img src="/api/placeholder/50/50" alt="Product" />
              <div className="item-info">
                <span className="item-name">Товар 1</span>
                <span className="item-price">1 000 ₽</span>
              </div>
              <span className="item-quantity">× 2</span>
            </div>
            <div className="order-item">
              <img src="/api/placeholder/50/50" alt="Product" />
              <div className="item-info">
                <span className="item-name">Товар 2</span>
                <span className="item-price">2 500 ₽</span>
              </div>
              <span className="item-quantity">× 1</span>
            </div>
          </div>
          <div className="order-total">
            <div className="total-row">
              <span>Сумма товаров:</span>
              <span>4 500 ₽</span>
            </div>
            <div className="total-row">
              <span>Доставка:</span>
              <span>300 ₽</span>
            </div>
            <div className="total-row final-total">
              <span>К оплате:</span>
              <span>4 800 ₽</span>
            </div>
          </div>
        </div>

        <div className="customer-info">
          <h3>Контактная информация</h3>
          <div className="form-group">
            <label>Имя</label>
            <input type="text" placeholder="Введите ваше имя" />
          </div>
          <div className="form-group">
            <label>Телефон</label>
            <input type="tel" placeholder="+7 (___) ___-__-__" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="example@mail.com" />
          </div>
        </div>

        <div className="delivery-info">
          <h3>Доставка</h3>
          <div className="delivery-options">
            <label className="delivery-option">
              <input type="radio" name="delivery" value="pickup" defaultChecked />
              <span>Самовывоз</span>
              <span className="delivery-price">Бесплатно</span>
            </label>
            <label className="delivery-option">
              <input type="radio" name="delivery" value="courier" />
              <span>Курьерская доставка</span>
              <span className="delivery-price">300 ₽</span>
            </label>
          </div>
          <div className="form-group">
            <label>Адрес доставки</label>
            <textarea placeholder="Укажите адрес доставки" rows={3}></textarea>
          </div>
        </div>

        <div className="payment-info">
          <h3>Способ оплаты</h3>
          <div className="payment-options">
            <label className="payment-option">
              <input type="radio" name="payment" value="card" defaultChecked />
              <span>Банковская карта</span>
            </label>
            <label className="payment-option">
              <input type="radio" name="payment" value="cash" />
              <span>Наличными при получении</span>
            </label>
          </div>
        </div>

        <button className="checkout-button">
          Оформить заказ
        </button>
      </div>

      <style jsx>{`
        .order-summary {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 24px;
        }

        .order-summary h3 {
          margin: 0 0 16px 0;
          font-size: 18px;
          font-weight: 600;
        }

        .order-items {
          margin-bottom: 16px;
        }

        .order-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
          border-bottom: 1px solid #e9ecef;
        }

        .order-item:last-child {
          border-bottom: none;
        }

        .order-item img {
          width: 50px;
          height: 50px;
          border-radius: 8px;
        }

        .item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .item-name {
          font-weight: 500;
        }

        .item-price {
          color: #6c757d;
          font-size: 14px;
        }

        .item-quantity {
          color: #6c757d;
          font-size: 14px;
        }

        .order-total {
          border-top: 1px solid #e9ecef;
          padding-top: 12px;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .final-total {
          font-weight: 600;
          font-size: 16px;
          border-top: 1px solid #e9ecef;
          padding-top: 8px;
          margin-top: 8px;
        }

        .customer-info, .delivery-info, .payment-info {
          margin-bottom: 24px;
        }

        .customer-info h3, .delivery-info h3, .payment-info h3 {
          margin: 0 0 16px 0;
          font-size: 18px;
          font-weight: 600;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          font-size: 14px;
        }

        .form-group input, .form-group textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #dee2e6;
          border-radius: 8px;
          font-size: 16px;
        }

        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: #007bff;
        }

        .delivery-options, .payment-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 16px;
        }

        .delivery-option, .payment-option {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border: 1px solid #dee2e6;
          border-radius: 8px;
          cursor: pointer;
        }

        .delivery-option:hover, .payment-option:hover {
          background: #f8f9fa;
        }

        .delivery-option input, .payment-option input {
          width: auto;
        }

        .delivery-price {
          margin-left: auto;
          color: #6c757d;
          font-size: 14px;
        }

        .checkout-button {
          width: 100%;
          background: #007bff;
          color: white;
          border: none;
          padding: 16px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .checkout-button:hover {
          background: #0056b3;
        }
      `}</style>
    </div>
  )
}