'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons } from '../icons';

interface CartV3Props {
  className?: string;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  description?: string;
}

const CartV3: React.FC<CartV3Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { 
      id: '1', 
      name: 'Авторский бургер', 
      price: 850, 
      quantity: 1,
      description: 'Мраморная говядина, трюфельный соус'
    },
    { 
      id: '2', 
      name: 'Тигровые креветки', 
      price: 1200, 
      quantity: 1,
      description: 'Гриль с лимонно-чесночным маслом'
    },
    { 
      id: '3', 
      name: 'Саке "Дайгиндзё"', 
      price: 2500, 
      quantity: 1,
      description: 'Премиальный японский рис'
    },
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
  const serviceFee = Math.floor(totalPrice * 0.03); // 3% сервисный сбор
  const finalPrice = totalPrice + serviceFee;

  if (isEmpty || cartItems.length === 0) {
    return (
      <div style={{ 
        width: '100%',
        maxWidth: '390px',
        margin: '0 auto',
        background: isDarkMode 
          ? 'linear-gradient(180deg, #0F0F0F 0%, #1A1A1A 100%)'
          : 'linear-gradient(180deg, #FEFEFE 0%, #F5F5F5 100%)',
        minHeight: `${safeViewportHeight}px`,
        fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 40px'
      }}>
        {/* Minimal Empty State */}
        <div style={{
          width: '1px',
          height: '80px',
          backgroundColor: themeColors.primary,
          marginBottom: '40px',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '80px',
            height: '80px',
            border: `2px solid ${themeColors.primary}`,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: themeColors.background
          }}>
            <InterfaceIcons.Basket size={32} color={themeColors.primary} />
          </div>
        </div>
        
        <h2 style={{
          fontSize: '32px',
          fontWeight: '300',
          color: themeColors.text,
          marginBottom: '16px',
          textAlign: 'center',
          letterSpacing: '-1px'
        }}>
          Пусто
        </h2>
        
        <p style={{
          fontSize: '16px',
          color: themeColors.hint,
          textAlign: 'center',
          marginBottom: '60px',
          lineHeight: '1.6',
          maxWidth: '240px',
          fontWeight: '300'
        }}>
          Ваши избранные блюда появятся здесь
        </p>
        
        <button
          onClick={() => {
            setIsEmpty(false);
            webApp?.HapticFeedback?.impactOccurred('light');
            webApp?.showAlert('Переход к каталогу товаров');
          }}
          style={{
            backgroundColor: 'transparent',
            color: themeColors.primary,
            border: `1px solid ${themeColors.primary}`,
            borderRadius: '0px',
            padding: '16px 40px',
            fontSize: '14px',
            fontWeight: '400',
            cursor: 'pointer',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = themeColors.primary;
            e.currentTarget.style.color = themeColors.primaryText;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = themeColors.primary;
          }}
        >
          Исследовать
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      width: '100%',
      maxWidth: '390px',
      margin: '0 auto',
      background: isDarkMode 
        ? 'linear-gradient(180deg, #0F0F0F 0%, #1A1A1A 100%)'
        : 'linear-gradient(180deg, #FEFEFE 0%, #F5F5F5 100%)',
      minHeight: `${safeViewportHeight}px`,
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Minimal Header */}
      <div style={{
        padding: '40px 32px 20px 32px',
        textAlign: 'center',
        borderBottom: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`
      }}>
        <h1 style={{
          margin: 0,
          fontSize: '28px',
          fontWeight: '300',
          color: themeColors.text,
          letterSpacing: '-1px'
        }}>
          Корзина
        </h1>
        <div style={{
          width: '40px',
          height: '1px',
          backgroundColor: themeColors.primary,
          margin: '16px auto 0 auto'
        }} />
      </div>

      {/* Minimal Cart Items */}
      <div style={{ padding: '32px' }}>
        {cartItems.map((item, index) => (
          <div key={item.id} style={{
            borderBottom: index < cartItems.length - 1 
              ? `1px solid ${isDarkMode ? '#1A1A1A' : '#F0F0F0'}` 
              : 'none',
            paddingBottom: '32px',
            marginBottom: '32px'
          }}>
            {/* Item Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '12px'
            }}>
              <div style={{ flex: 1 }}>
                <h3 style={{
                  margin: '0 0 8px 0',
                  fontSize: '18px',
                  fontWeight: '400',
                  color: themeColors.text,
                  letterSpacing: '-0.5px'
                }}>
                  {item.name}
                </h3>
                {item.description && (
                  <p style={{
                    margin: 0,
                    fontSize: '14px',
                    color: themeColors.hint,
                    lineHeight: '1.4',
                    fontWeight: '300'
                  }}>
                    {item.description}
                  </p>
                )}
              </div>
              
              <div style={{
                fontSize: '18px',
                fontWeight: '300',
                color: themeColors.text,
                letterSpacing: '-0.5px',
                marginLeft: '24px'
              }}>
                {item.price.toLocaleString()} ₽
              </div>
            </div>

            {/* Quantity Control */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px'
              }}>
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
                    backgroundColor: 'transparent',
                    color: themeColors.text,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = themeColors.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = isDarkMode ? '#2B2B2B' : '#E0E0E0';
                  }}
                >
                  <InterfaceIcons.Minus size={12} color={themeColors.text} />
                </button>
                
                <span style={{
                  fontSize: '16px',
                  fontWeight: '300',
                  color: themeColors.text,
                  minWidth: '20px',
                  textAlign: 'center'
                }}>
                  {item.quantity}
                </span>
                
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: `1px solid ${themeColors.primary}`,
                    backgroundColor: 'transparent',
                    color: themeColors.primary,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = themeColors.primary;
                    e.currentTarget.style.color = themeColors.primaryText;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = themeColors.primary;
                  }}
                >
                  <InterfaceIcons.Plus size={12} color="currentColor" />
                </button>
              </div>
              
              <div style={{
                fontSize: '16px',
                fontWeight: '400',
                color: themeColors.primary,
                letterSpacing: '-0.5px'
              }}>
                {(item.price * item.quantity).toLocaleString()} ₽
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Minimal Summary */}
      <div style={{
        padding: '0 32px 32px 32px',
        borderTop: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`
      }}>
        <div style={{
          padding: '32px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '14px',
            color: themeColors.hint
          }}>
            <span>Сумма</span>
            <span>{totalPrice.toLocaleString()} ₽</span>
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '14px',
            color: themeColors.hint
          }}>
            <span>Сервис</span>
            <span>{serviceFee.toLocaleString()} ₽</span>
          </div>
          
          <div style={{
            width: '100%',
            height: '1px',
            backgroundColor: isDarkMode ? '#2B2B2B' : '#F0F0F0',
            margin: '8px 0'
          }} />
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '20px',
            fontWeight: '400',
            color: themeColors.text,
            letterSpacing: '-0.5px'
          }}>
            <span>Итого</span>
            <span>{finalPrice.toLocaleString()} ₽</span>
          </div>
        </div>
      </div>

      {/* Minimal Checkout Button */}
      <div style={{ padding: '0 32px 32px 32px' }}>
        <button
          onClick={() => {
            webApp?.HapticFeedback?.impactOccurred('light');
            webApp?.showAlert(`Оформление заказа на сумму ${finalPrice.toLocaleString()} ₽`);
          }}
          style={{
            width: '100%',
            backgroundColor: 'transparent',
            color: themeColors.primary,
            border: `1px solid ${themeColors.primary}`,
            borderRadius: '0px',
            padding: '20px',
            fontSize: '14px',
            fontWeight: '400',
            cursor: 'pointer',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = themeColors.primary;
            e.currentTarget.style.color = themeColors.primaryText;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = themeColors.primary;
          }}
        >
          <InterfaceIcons.Check size={16} color="currentColor" />
          Оформить
        </button>
      </div>

      {/* Test Toggle */}
      <div style={{ padding: '0 32px 60px 32px' }}>
        <button
          onClick={() => {
            setIsEmpty(!isEmpty);
            webApp?.HapticFeedback?.selectionChanged();
          }}
          style={{
            width: '100%',
            backgroundColor: 'transparent',
            color: themeColors.hint,
            border: `1px solid ${themeColors.hint}30`,
            borderRadius: '0px',
            padding: '12px',
            fontSize: '12px',
            cursor: 'pointer',
            letterSpacing: '0.5px',
            textTransform: 'uppercase'
          }}
        >
          {isEmpty ? 'Показать товары' : 'Показать пустую корзину'}
        </button>
      </div>
    </div>
  );
};

export default CartV3;