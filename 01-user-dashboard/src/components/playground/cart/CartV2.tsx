'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons } from '../icons';

interface CartV2Props {
  className?: string;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category?: string;
}

const CartV2: React.FC<CartV2Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: '1', name: 'Бургер делюкс', price: 450, quantity: 1, category: 'Основные блюда' },
    { id: '2', name: 'Картофель трюфельный', price: 280, quantity: 2, category: 'Гарниры' },
    { id: '3', name: 'Лимонад домашний', price: 180, quantity: 1, category: 'Напитки' },
    { id: '4', name: 'Чизкейк нью-йорк', price: 320, quantity: 1, category: 'Десерты' },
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
  const discount = Math.floor(totalPrice * 0.05); // 5% скидка
  const deliveryFee = totalPrice > 1000 ? 0 : 99;
  const finalPrice = totalPrice - discount + deliveryFee;

  if (isEmpty || cartItems.length === 0) {
    return (
      <div style={{ 
        width: '100%',
        maxWidth: '390px',
        margin: '0 auto',
        background: isDarkMode 
          ? 'linear-gradient(180deg, #1A1A1A 0%, #2D2D2D 100%)' 
          : 'linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)',
        minHeight: `${safeViewportHeight}px`,
        fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        position: 'relative'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '200px',
          height: '200px',
          background: `radial-gradient(circle, ${themeColors.primary}20, transparent 70%)`,
          borderRadius: '50%',
          filter: 'blur(40px)'
        }} />
        
        {/* Empty State */}
        <div style={{
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          background: `linear-gradient(145deg, ${themeColors.primary}25, ${themeColors.primary}10)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '32px',
          backdropFilter: 'blur(20px)',
          border: `2px solid ${themeColors.primary}30`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
          position: 'relative',
          zIndex: 1
        }}>
          <InterfaceIcons.Basket size={56} color={`${themeColors.primary}80`} />
        </div>
        
        <h2 style={{
          fontSize: '28px',
          fontWeight: '700',
          background: `linear-gradient(135deg, ${themeColors.text}, ${themeColors.primary})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '16px',
          textAlign: 'center'
        }}>
          Корзина пуста
        </h2>
        
        <p style={{
          fontSize: '16px',
          color: themeColors.hint,
          textAlign: 'center',
          marginBottom: '40px',
          lineHeight: '1.6',
          maxWidth: '280px'
        }}>
          Откройте для себя изысканные блюда из нашего меню
        </p>
        
        <button
          onClick={() => {
            setIsEmpty(false);
            webApp?.HapticFeedback?.impactOccurred('medium');
            webApp?.showAlert('Переход к каталогу товаров');
          }}
          style={{
            background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
            color: themeColors.primaryText,
            border: 'none',
            borderRadius: '16px',
            padding: '18px 36px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: `0 10px 30px ${themeColors.primary}40`,
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = `0 15px 40px ${themeColors.primary}50`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0px)';
            e.currentTarget.style.boxShadow = `0 10px 30px ${themeColors.primary}40`;
          }}
        >
          Исследовать меню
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
        ? 'linear-gradient(180deg, #1A1A1A 0%, #2D2D2D 100%)' 
        : 'linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)',
      minHeight: `${safeViewportHeight}px`,
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Premium Header */}
      <div style={{
        background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.link} 50%, ${themeColors.primary}E6 100%)`,
        padding: '24px 20px 32px 20px',
        position: 'relative',
        overflow: 'hidden',
        borderBottomLeftRadius: '24px',
        borderBottomRightRadius: '24px'
      }}>
        <div style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '120px',
          height: '120px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          filter: 'blur(2px)'
        }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{
            margin: '0 0 8px 0',
            fontSize: '24px',
            fontWeight: '700',
            color: themeColors.primaryText,
            textAlign: 'center'
          }}>
            Моя корзина
          </h1>
          <p style={{
            margin: 0,
            fontSize: '14px',
            color: 'rgba(255,255,255,0.8)',
            textAlign: 'center'
          }}>
            {cartItems.length} {cartItems.length === 1 ? 'товар' : 'товара'} на сумму {totalPrice} ₽
          </p>
        </div>
      </div>

      {/* Premium Cart Items */}
      <div style={{ padding: '24px 20px' }}>
        {cartItems.map((item, index) => (
          <div key={item.id} style={{
            background: isDarkMode 
              ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
              : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
            borderRadius: '20px',
            padding: '20px',
            marginBottom: '16px',
            boxShadow: isDarkMode 
              ? '0 8px 32px rgba(0,0,0,0.3)' 
              : '0 8px 32px rgba(0,0,0,0.08)',
            border: isDarkMode 
              ? '1px solid rgba(255,255,255,0.1)' 
              : '1px solid rgba(0,0,0,0.05)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center'
            }}>
              {/* Premium Product Image */}
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '16px',
                background: `linear-gradient(135deg, ${themeColors.primary}20, ${themeColors.primary}10)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '16px',
                border: `1px solid ${themeColors.primary}20`,
                boxShadow: `0 4px 16px ${themeColors.primary}15`
              }}>
                {item.image ? (
                  <img src={item.image} alt={item.name} style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '16px'
                  }} />
                ) : (
                  <InterfaceIcons.Basket size={32} color={themeColors.primary} />
                )}
              </div>

              {/* Product Info */}
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: '12px',
                  color: themeColors.primary,
                  fontWeight: '500',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: '4px'
                }}>
                  {item.category}
                </div>
                <h3 style={{
                  margin: '0 0 8px 0',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: themeColors.text,
                  lineHeight: '1.4'
                }}>
                  {item.name}
                </h3>
                <p style={{
                  margin: 0,
                  fontSize: '18px',
                  fontWeight: '700',
                  color: themeColors.primary
                }}>
                  {item.price} ₽
                </p>
              </div>
            </div>

            {/* Quantity Controls */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '16px',
              paddingTop: '16px',
              borderTop: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`
            }}>
              <div style={{
                fontSize: '14px',
                color: themeColors.hint
              }}>
                Итого: <span style={{ 
                  color: themeColors.primary, 
                  fontWeight: '600' 
                }}>{item.price * item.quantity} ₽</span>
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                borderRadius: '12px',
                padding: '4px'
              }}>
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    border: 'none',
                    background: isDarkMode ? '#3A3A3A' : '#FFFFFF',
                    color: themeColors.text,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  <InterfaceIcons.Minus size={16} color={themeColors.text} />
                </button>
                
                <span style={{
                  fontSize: '16px',
                  fontWeight: '700',
                  color: themeColors.text,
                  minWidth: '28px',
                  textAlign: 'center'
                }}>
                  {item.quantity}
                </span>
                
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    border: 'none',
                    background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
                    color: themeColors.primaryText,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: `0 4px 12px ${themeColors.primary}40`
                  }}
                >
                  <InterfaceIcons.Plus size={16} color={themeColors.primaryText} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Premium Order Summary */}
      <div style={{
        margin: '0 20px 24px 20px',
        background: isDarkMode 
          ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
          : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
        borderRadius: '24px',
        padding: '24px',
        boxShadow: isDarkMode 
          ? '0 12px 48px rgba(0,0,0,0.4)' 
          : '0 12px 48px rgba(0,0,0,0.1)',
        border: isDarkMode 
          ? '1px solid rgba(255,255,255,0.1)' 
          : '1px solid rgba(0,0,0,0.05)'
      }}>
        <h3 style={{
          margin: '0 0 20px 0',
          fontSize: '20px',
          fontWeight: '700',
          color: themeColors.text
        }}>
          Детали заказа
        </h3>
        
        <div style={{ marginBottom: '20px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '12px'
          }}>
            <span style={{ color: themeColors.hint, fontSize: '15px' }}>Товары:</span>
            <span style={{ color: themeColors.text, fontWeight: '500' }}>{totalPrice} ₽</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '12px'
          }}>
            <span style={{ color: themeColors.hint, fontSize: '15px' }}>Скидка:</span>
            <span style={{ color: '#10B981', fontWeight: '500' }}>-{discount} ₽</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '16px'
          }}>
            <span style={{ color: themeColors.hint, fontSize: '15px' }}>
              Доставка: {totalPrice > 1000 && <span style={{color: '#10B981', fontSize: '12px'}}>БЕСПЛАТНО</span>}
            </span>
            <span style={{ color: totalPrice > 1000 ? '#10B981' : themeColors.text, fontWeight: '500' }}>
              {deliveryFee} ₽
            </span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '20px',
            fontWeight: '700',
            borderTop: `2px solid ${isDarkMode ? '#3A3A3A' : '#E5E7EB'}`,
            paddingTop: '16px'
          }}>
            <span style={{ color: themeColors.text }}>К оплате:</span>
            <span style={{ 
              background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              {finalPrice} ₽
            </span>
          </div>
        </div>
      </div>

      {/* Premium Checkout Button */}
      <div style={{ padding: '0 20px 20px 20px' }}>
        <button
          onClick={() => {
            webApp?.HapticFeedback?.impactOccurred('medium');
            webApp?.showAlert(`Оформление заказа на сумму ${finalPrice} ₽`);
          }}
          style={{
            width: '100%',
            background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
            color: themeColors.primaryText,
            border: 'none',
            borderRadius: '16px',
            padding: '18px',
            fontSize: '16px',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            boxShadow: `0 10px 30px ${themeColors.primary}40`,
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = `0 15px 40px ${themeColors.primary}50`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0px)';
            e.currentTarget.style.boxShadow = `0 10px 30px ${themeColors.primary}40`;
          }}
        >
          <InterfaceIcons.Check size={20} color={themeColors.primaryText} />
          Оформить заказ премиум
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
            borderRadius: '12px',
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

export default CartV2;