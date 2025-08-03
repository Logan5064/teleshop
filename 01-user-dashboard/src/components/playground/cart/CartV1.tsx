'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons } from '../icons';

interface CartV1Props {
  className?: string;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

const CartV1: React.FC<CartV1Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: '1', name: 'Бургер классический', price: 350, quantity: 2 },
    { id: '2', name: 'Картофель фри', price: 150, quantity: 1 },
    { id: '3', name: 'Кока-кола 0.5л', price: 120, quantity: 1 },
  ]);

  const [isEmpty, setIsEmpty] = useState(false);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
    
    webApp?.HapticFeedback?.selectionChanged();
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 50;
  const finalPrice = totalPrice + deliveryFee;

  if (isEmpty || cartItems.length === 0) {
    return (
      <div style={{ 
        width: '100%',
        maxWidth: '390px',
        margin: '0 auto',
        backgroundColor: themeColors.background,
        minHeight: `${safeViewportHeight}px`,
        fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px'
      }}>
        {/* Empty State */}
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          backgroundColor: `${themeColors.primary}15`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '24px'
        }}>
          <InterfaceIcons.Basket size={48} color={`${themeColors.primary}60`} />
        </div>
        
        <h2 style={{
          fontSize: '24px',
          fontWeight: '600',
          color: themeColors.text,
          marginBottom: '12px',
          textAlign: 'center'
        }}>
          Корзина пуста
        </h2>
        
        <p style={{
          fontSize: '16px',
          color: themeColors.hint,
          textAlign: 'center',
          marginBottom: '32px',
          lineHeight: '1.5'
        }}>
          Добавьте товары из каталога, чтобы оформить заказ
        </p>
        
        <button
          onClick={() => {
            setIsEmpty(false);
            webApp?.HapticFeedback?.impactOccurred('medium');
            webApp?.showAlert('Переход к каталогу товаров');
          }}
          style={{
            backgroundColor: themeColors.primary,
            color: themeColors.primaryText,
            border: 'none',
            borderRadius: '12px',
            padding: '16px 32px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Перейти к покупкам
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      width: '100%',
      maxWidth: '390px',
      margin: '0 auto',
      backgroundColor: themeColors.background,
      minHeight: `${safeViewportHeight}px`,
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
        position: 'sticky',
        top: 0,
        backgroundColor: themeColors.background,
        zIndex: 10
      }}>
        <h1 style={{
          margin: 0,
          fontSize: '20px',
          fontWeight: '600',
          color: themeColors.text,
          textAlign: 'center'
        }}>
          Корзина ({cartItems.length})
        </h1>
      </div>

      {/* Cart Items */}
      <div style={{ padding: '16px 20px' }}>
        {cartItems.map((item, index) => (
          <div key={item.id} style={{
            display: 'flex',
            alignItems: 'center',
            padding: '16px 0',
            borderBottom: index < cartItems.length - 1 
              ? `1px solid ${isDarkMode ? '#2B2B2B' : '#F3F4F6'}` 
              : 'none'
          }}>
            {/* Product Image */}
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '12px',
              backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '12px',
              overflow: 'hidden'
            }}>
              {item.image ? (
                <img src={item.image} alt={item.name} style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }} />
              ) : (
                <InterfaceIcons.Basket size={24} color={themeColors.hint} />
              )}
            </div>

            {/* Product Info */}
            <div style={{ flex: 1 }}>
              <h3 style={{
                margin: '0 0 4px 0',
                fontSize: '16px',
                fontWeight: '500',
                color: themeColors.text
              }}>
                {item.name}
              </h3>
              <p style={{
                margin: 0,
                fontSize: '16px',
                fontWeight: '600',
                color: themeColors.primary
              }}>
                {item.price} ₽
              </p>
            </div>

            {/* Quantity Controls */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <button
                onClick={() => updateQuantity(item.id, -1)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  border: `1px solid ${isDarkMode ? '#3A3A3A' : '#E5E7EB'}`,
                  backgroundColor: 'transparent',
                  color: themeColors.text,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <InterfaceIcons.Minus size={14} color={themeColors.text} />
              </button>
              
              <span style={{
                fontSize: '16px',
                fontWeight: '600',
                color: themeColors.text,
                minWidth: '24px',
                textAlign: 'center'
              }}>
                {item.quantity}
              </span>
              
              <button
                onClick={() => updateQuantity(item.id, 1)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  border: `1px solid ${themeColors.primary}`,
                  backgroundColor: themeColors.primary,
                  color: themeColors.primaryText,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <InterfaceIcons.Plus size={14} color={themeColors.primaryText} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div style={{
        margin: '20px',
        padding: '20px',
        backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
        borderRadius: '16px'
      }}>
        <h3 style={{
          margin: '0 0 16px 0',
          fontSize: '18px',
          fontWeight: '600',
          color: themeColors.text
        }}>
          Итого
        </h3>
        
        <div style={{ marginBottom: '16px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}>
            <span style={{ color: themeColors.hint }}>Товары:</span>
            <span style={{ color: themeColors.text }}>{totalPrice} ₽</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '12px'
          }}>
            <span style={{ color: themeColors.hint }}>Доставка:</span>
            <span style={{ color: themeColors.text }}>{deliveryFee} ₽</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '18px',
            fontWeight: '600',
            borderTop: `1px solid ${isDarkMode ? '#3A3A3A' : '#E5E7EB'}`,
            paddingTop: '12px'
          }}>
            <span style={{ color: themeColors.text }}>К оплате:</span>
            <span style={{ color: themeColors.primary }}>{finalPrice} ₽</span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div style={{ padding: '0 20px 20px 20px' }}>
        <button
          onClick={() => {
            webApp?.HapticFeedback?.impactOccurred('medium');
            webApp?.showAlert(`Оформление заказа на сумму ${finalPrice} ₽`);
          }}
          style={{
            width: '100%',
            backgroundColor: themeColors.primary,
            color: themeColors.primaryText,
            border: 'none',
            borderRadius: '12px',
            padding: '16px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <InterfaceIcons.Check size={20} color={themeColors.primaryText} />
          Оформить заказ
        </button>
      </div>

      {/* Test Toggle */}
      <div style={{ padding: '0 20px 40px 20px' }}>
        <button
          onClick={() => {
            setIsEmpty(!isEmpty);
            webApp?.HapticFeedback?.selectionChanged();
          }}
          style={{
            width: '100%',
            backgroundColor: 'transparent',
            color: themeColors.hint,
            border: `1px solid ${themeColors.hint}40`,
            borderRadius: '8px',
            padding: '12px',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          {isEmpty ? 'Показать товары' : 'Показать пустую корзину'}
        </button>
      </div>
    </div>
  );
};

export default CartV1;