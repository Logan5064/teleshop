'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons } from '../icons';

interface OrderV2Props {
  className?: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

const OrderV2: React.FC<OrderV2Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [selectedDelivery, setSelectedDelivery] = useState('express');

  const orderItems: OrderItem[] = [
    { id: '1', name: 'Бургер делюкс премиум', price: 750, quantity: 1, category: 'Основные блюда' },
    { id: '2', name: 'Трюфельный картофель', price: 450, quantity: 1, category: 'Гарниры' },
    { id: '3', name: 'Авторский лимонад', price: 320, quantity: 2, category: 'Напитки' },
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = Math.floor(subtotal * 0.1); // 10% премиум скидка
  const deliveryFee = selectedDelivery === 'express' ? 199 : 149;
  const serviceFee = 0; // Без сервисного сбора для премиум заказов
  const total = subtotal - discount + deliveryFee + serviceFee;

  const paymentMethods = [
    { 
      id: 'card', 
      name: 'Премиум карта', 
      subtitle: 'Visa/MasterCard',
      icon: <InterfaceIcons.Camera size={24} color={themeColors.primary} />,
      badge: 'Рекомендуем'
    },
    { 
      id: 'apple', 
      name: 'Apple Pay', 
      subtitle: 'Быстрая оплата',
      icon: <InterfaceIcons.Phone size={24} color={themeColors.primary} /> 
    },
    { 
      id: 'crypto', 
      name: 'Криптовалюта', 
      subtitle: 'Bitcoin, Ethereum',
      icon: <InterfaceIcons.Star size={24} color={themeColors.primary} />,
      badge: 'Новинка'
    }
  ];

  const deliveryOptions = [
    { 
      id: 'express', 
      name: 'Экспресс доставка', 
      price: 199, 
      time: '15-25 мин',
      description: 'Приоритетная доставка премиум курьером'
    },
    { 
      id: 'standard', 
      name: 'Стандартная доставка', 
      price: 149, 
      time: '30-45 мин',
      description: 'Обычная доставка нашим курьером'
    }
  ];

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
        padding: '20px 20px 32px 20px',
        position: 'relative',
        overflow: 'hidden'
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <button
              onClick={() => webApp?.HapticFeedback?.impactOccurred('light')}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '8px',
                padding: '8px',
                color: themeColors.primaryText,
                cursor: 'pointer',
                backdropFilter: 'blur(10px)'
              }}
            >
              <InterfaceIcons.Arrow size={20} color={themeColors.primaryText} />
            </button>
            <h1 style={{
              margin: 0,
              fontSize: '22px',
              fontWeight: '700',
              color: themeColors.primaryText
            }}>
              Премиум заказ
            </h1>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              borderRadius: '20px',
              padding: '6px 12px',
              fontSize: '12px',
              color: themeColors.primaryText,
              fontWeight: '500'
            }}>
              VIP статус
            </div>
            <div style={{
              fontSize: '14px',
              color: 'rgba(255,255,255,0.9)'
            }}>
              Заказ на {total} ₽
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 20px' }}>
        {/* Premium Order Items */}
        <div style={{
          background: isDarkMode 
            ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
            : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
          borderRadius: '20px',
          padding: '20px',
          marginBottom: '24px',
          boxShadow: isDarkMode 
            ? '0 12px 48px rgba(0,0,0,0.4)' 
            : '0 12px 48px rgba(0,0,0,0.1)',
          border: isDarkMode 
            ? '1px solid rgba(255,255,255,0.1)' 
            : '1px solid rgba(0,0,0,0.05)'
        }}>
          <h3 style={{
            margin: '0 0 20px 0',
            fontSize: '18px',
            fontWeight: '700',
            color: themeColors.text
          }}>
            Состав заказа
          </h3>
          
          {orderItems.map((item, index) => (
            <div key={item.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              paddingBottom: '16px',
              marginBottom: index < orderItems.length - 1 ? '16px' : '0',
              borderBottom: index < orderItems.length - 1 
                ? `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}` 
                : 'none'
            }}>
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
                <div style={{
                  fontSize: '15px',
                  fontWeight: '600',
                  color: themeColors.text,
                  marginBottom: '4px',
                  lineHeight: '1.3'
                }}>
                  {item.name}
                </div>
                <div style={{
                  fontSize: '13px',
                  color: themeColors.hint
                }}>
                  {item.quantity} шт × {item.price.toLocaleString()} ₽
                </div>
              </div>
              <div style={{
                fontSize: '16px',
                fontWeight: '700',
                color: themeColors.primary,
                marginLeft: '16px'
              }}>
                {(item.price * item.quantity).toLocaleString()} ₽
              </div>
            </div>
          ))}
        </div>

        {/* Premium Delivery Options */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{
            margin: '0 0 16px 0',
            fontSize: '18px',
            fontWeight: '700',
            color: themeColors.text
          }}>
            Способ доставки
          </h3>
          
          {deliveryOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => {
                setSelectedDelivery(option.id);
                webApp?.HapticFeedback?.selectionChanged();
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px',
                marginBottom: '12px',
                background: selectedDelivery === option.id
                  ? `linear-gradient(135deg, ${themeColors.primary}20, ${themeColors.primary}10)`
                  : (isDarkMode 
                    ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
                    : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)'),
                border: `2px solid ${selectedDelivery === option.id 
                  ? themeColors.primary 
                  : (isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)')}`,
                borderRadius: '16px',
                cursor: 'pointer',
                boxShadow: selectedDelivery === option.id
                  ? `0 8px 32px ${themeColors.primary}20`
                  : (isDarkMode 
                    ? '0 8px 32px rgba(0,0,0,0.3)' 
                    : '0 8px 32px rgba(0,0,0,0.08)'),
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (selectedDelivery !== option.id) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
              }}
            >
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: themeColors.text,
                  marginBottom: '4px'
                }}>
                  {option.name}
                </div>
                <div style={{
                  fontSize: '13px',
                  color: themeColors.hint,
                  marginBottom: '6px'
                }}>
                  {option.description}
                </div>
                <div style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: themeColors.primary
                }}>
                  {option.time} • {option.price.toLocaleString()} ₽
                </div>
              </div>
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: `3px solid ${selectedDelivery === option.id ? themeColors.primary : themeColors.hint}`,
                backgroundColor: selectedDelivery === option.id ? themeColors.primary : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: '16px'
              }}>
                {selectedDelivery === option.id && (
                  <InterfaceIcons.Check size={12} color={themeColors.primaryText} />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Premium Address */}
        <div style={{
          background: isDarkMode 
            ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
            : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '24px',
          boxShadow: isDarkMode 
            ? '0 8px 32px rgba(0,0,0,0.3)' 
            : '0 8px 32px rgba(0,0,0,0.08)',
          border: isDarkMode 
            ? '1px solid rgba(255,255,255,0.1)' 
            : '1px solid rgba(0,0,0,0.05)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px'
          }}>
            <h4 style={{
              margin: 0,
              fontSize: '16px',
              fontWeight: '600',
              color: themeColors.text
            }}>
              Адрес доставки
            </h4>
            <button
              onClick={() => {
                webApp?.HapticFeedback?.selectionChanged();
                webApp?.showAlert('Изменение адреса доставки');
              }}
              style={{
                background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
                border: 'none',
                borderRadius: '8px',
                padding: '6px 12px',
                color: themeColors.primaryText,
                fontSize: '12px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Изменить
            </button>
          </div>
          <div style={{
            fontSize: '15px',
            color: themeColors.text,
            lineHeight: '1.5',
            marginBottom: '8px'
          }}>
            ул. Тверская, д. 25, кв. 42<br />
            Москва, 125009
          </div>
          <div style={{
            fontSize: '13px',
            color: themeColors.hint
          }}>
            Подъезд 2, этаж 7, домофон 42
          </div>
        </div>

        {/* Premium Payment Methods */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{
            margin: '0 0 16px 0',
            fontSize: '18px',
            fontWeight: '700',
            color: themeColors.text
          }}>
            Способ оплаты
          </h3>
          
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => {
                setSelectedPayment(method.id);
                webApp?.HapticFeedback?.selectionChanged();
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px',
                marginBottom: '12px',
                background: selectedPayment === method.id
                  ? `linear-gradient(135deg, ${themeColors.primary}20, ${themeColors.primary}10)`
                  : (isDarkMode 
                    ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
                    : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)'),
                border: `2px solid ${selectedPayment === method.id 
                  ? themeColors.primary 
                  : (isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)')}`,
                borderRadius: '16px',
                cursor: 'pointer',
                boxShadow: selectedPayment === method.id
                  ? `0 8px 32px ${themeColors.primary}20`
                  : (isDarkMode 
                    ? '0 8px 32px rgba(0,0,0,0.3)' 
                    : '0 8px 32px rgba(0,0,0,0.08)'),
                transition: 'all 0.3s ease',
                position: 'relative'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                flex: 1
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: `linear-gradient(135deg, ${themeColors.primary}25, ${themeColors.primary}10)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: `1px solid ${themeColors.primary}20`
                }}>
                  {method.icon}
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: themeColors.text,
                    marginBottom: '2px'
                  }}>
                    {method.name}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    color: themeColors.hint
                  }}>
                    {method.subtitle}
                  </div>
                </div>
              </div>
              
              {method.badge && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  backgroundColor: themeColors.primary,
                  color: themeColors.primaryText,
                  fontSize: '10px',
                  fontWeight: '600',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {method.badge}
                </div>
              )}
              
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: `3px solid ${selectedPayment === method.id ? themeColors.primary : themeColors.hint}`,
                backgroundColor: selectedPayment === method.id ? themeColors.primary : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {selectedPayment === method.id && (
                  <InterfaceIcons.Check size={12} color={themeColors.primaryText} />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Premium Order Summary */}
        <div style={{
          background: isDarkMode 
            ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
            : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '24px',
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
            Детали оплаты
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '15px'
            }}>
              <span style={{ color: themeColors.hint }}>Сумма заказа:</span>
              <span style={{ color: themeColors.text, fontWeight: '500' }}>
                {subtotal.toLocaleString()} ₽
              </span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '15px'
            }}>
              <span style={{ color: themeColors.hint }}>Премиум скидка:</span>
              <span style={{ color: '#10B981', fontWeight: '600' }}>
                -{discount.toLocaleString()} ₽
              </span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '15px'
            }}>
              <span style={{ color: themeColors.hint }}>Доставка:</span>
              <span style={{ color: themeColors.text, fontWeight: '500' }}>
                {deliveryFee.toLocaleString()} ₽
              </span>
            </div>
            <div style={{
              height: '2px',
              background: `linear-gradient(90deg, ${themeColors.primary}40, transparent)`,
              margin: '12px 0'
            }} />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '20px',
              fontWeight: '700'
            }}>
              <span style={{ color: themeColors.text }}>К оплате:</span>
              <span style={{ 
                background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                {total.toLocaleString()} ₽
              </span>
            </div>
          </div>
        </div>

        {/* Premium Order Button */}
        <button
          onClick={() => {
            webApp?.HapticFeedback?.impactOccurred('heavy');
            webApp?.showAlert(`Премиум заказ оформлен! Сумма: ${total.toLocaleString()} ₽`);
          }}
          style={{
            width: '100%',
            background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
            color: themeColors.primaryText,
            border: 'none',
            borderRadius: '16px',
            padding: '20px',
            fontSize: '18px',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '40px',
            boxShadow: `0 12px 40px ${themeColors.primary}40`,
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)';
            e.currentTarget.style.boxShadow = `0 20px 60px ${themeColors.primary}50`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0px)';
            e.currentTarget.style.boxShadow = `0 12px 40px ${themeColors.primary}40`;
          }}
        >
          <InterfaceIcons.Check size={24} color={themeColors.primaryText} />
          Оформить премиум заказ
        </button>
      </div>
    </div>
  );
};

export default OrderV2;