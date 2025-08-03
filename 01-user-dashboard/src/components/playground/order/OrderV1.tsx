'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons } from '../icons';

interface OrderV1Props {
  className?: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const OrderV1: React.FC<OrderV1Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [selectedDelivery, setSelectedDelivery] = useState('delivery');

  const orderItems: OrderItem[] = [
    { id: '1', name: 'Бургер классический', price: 350, quantity: 2 },
    { id: '2', name: 'Картофель фри', price: 150, quantity: 1 },
    { id: '3', name: 'Кока-кола 0.5л', price: 120, quantity: 1 },
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = selectedDelivery === 'delivery' ? 99 : 0;
  const serviceFee = 29;
  const total = subtotal + deliveryFee + serviceFee;

  const paymentMethods = [
    { id: 'card', name: 'Банковская карта', icon: <InterfaceIcons.Camera size={20} color={themeColors.primary} /> },
    { id: 'cash', name: 'Наличными курьеру', icon: <InterfaceIcons.Check size={20} color={themeColors.primary} /> },
    { id: 'sbp', name: 'СБП (Быстрый платеж)', icon: <InterfaceIcons.Phone size={20} color={themeColors.primary} /> }
  ];

  const deliveryOptions = [
    { id: 'delivery', name: 'Доставка', price: 99, time: '30-45 мин' },
    { id: 'pickup', name: 'Самовывоз', price: 0, time: '15-20 мин' }
  ];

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
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => webApp?.HapticFeedback?.impactOccurred('light')}
            style={{
              background: 'none',
              border: 'none',
              color: themeColors.primary,
              cursor: 'pointer'
            }}
          >
            <InterfaceIcons.Arrow size={20} color={themeColors.primary} />
          </button>
          <h1 style={{
            margin: 0,
            fontSize: '20px',
            fontWeight: '600',
            color: themeColors.text
          }}>
            Оформление заказа
          </h1>
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Order Items */}
        <div style={{
          backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px'
        }}>
          <h3 style={{
            margin: '0 0 16px 0',
            fontSize: '16px',
            fontWeight: '600',
            color: themeColors.text
          }}>
            Ваш заказ
          </h3>
          
          {orderItems.map((item, index) => (
            <div key={item.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: '12px',
              marginBottom: index < orderItems.length - 1 ? '12px' : '0',
              borderBottom: index < orderItems.length - 1 
                ? `1px solid ${isDarkMode ? '#3A3A3A' : '#E5E7EB'}` 
                : 'none'
            }}>
              <div>
                <div style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: themeColors.text,
                  marginBottom: '2px'
                }}>
                  {item.name}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: themeColors.hint
                }}>
                  {item.quantity} шт × {item.price} ₽
                </div>
              </div>
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: themeColors.primary
              }}>
                {item.price * item.quantity} ₽
              </div>
            </div>
          ))}
        </div>

        {/* Delivery Options */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{
            margin: '0 0 12px 0',
            fontSize: '16px',
            fontWeight: '600',
            color: themeColors.text
          }}>
            Способ получения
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
                padding: '16px',
                marginBottom: '8px',
                backgroundColor: selectedDelivery === option.id
                  ? `${themeColors.primary}15`
                  : (isDarkMode ? '#2A2A2A' : '#F8F9FA'),
                border: `1px solid ${selectedDelivery === option.id 
                  ? themeColors.primary 
                  : (isDarkMode ? '#3A3A3A' : '#E5E7EB')}`,
                borderRadius: '12px',
                cursor: 'pointer'
              }}
            >
              <div style={{ textAlign: 'left' }}>
                <div style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: themeColors.text,
                  marginBottom: '2px'
                }}>
                  {option.name}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: themeColors.hint
                }}>
                  {option.time} • {option.price === 0 ? 'Бесплатно' : `${option.price} ₽`}
                </div>
              </div>
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                border: `2px solid ${selectedDelivery === option.id ? themeColors.primary : themeColors.hint}`,
                backgroundColor: selectedDelivery === option.id ? themeColors.primary : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {selectedDelivery === option.id && (
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: themeColors.primaryText
                  }} />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Delivery Address */}
        {selectedDelivery === 'delivery' && (
          <div style={{
            backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '8px'
            }}>
              <h4 style={{
                margin: 0,
                fontSize: '14px',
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
                  background: 'none',
                  border: 'none',
                  color: themeColors.primary,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Изменить
              </button>
            </div>
            <div style={{
              fontSize: '14px',
              color: themeColors.text,
              lineHeight: '1.4'
            }}>
              ул. Пушкина, д. 10, кв. 15<br />
              Москва, 125009
            </div>
          </div>
        )}

        {/* Payment Methods */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{
            margin: '0 0 12px 0',
            fontSize: '16px',
            fontWeight: '600',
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
                padding: '16px',
                marginBottom: '8px',
                backgroundColor: selectedPayment === method.id
                  ? `${themeColors.primary}15`
                  : (isDarkMode ? '#2A2A2A' : '#F8F9FA'),
                border: `1px solid ${selectedPayment === method.id 
                  ? themeColors.primary 
                  : (isDarkMode ? '#3A3A3A' : '#E5E7EB')}`,
                borderRadius: '12px',
                cursor: 'pointer'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                {method.icon}
                <span style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: themeColors.text
                }}>
                  {method.name}
                </span>
              </div>
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                border: `2px solid ${selectedPayment === method.id ? themeColors.primary : themeColors.hint}`,
                backgroundColor: selectedPayment === method.id ? themeColors.primary : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {selectedPayment === method.id && (
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: themeColors.primaryText
                  }} />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{
          backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px'
        }}>
          <h3 style={{
            margin: '0 0 16px 0',
            fontSize: '16px',
            fontWeight: '600',
            color: themeColors.text
          }}>
            Итого
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '14px'
            }}>
              <span style={{ color: themeColors.hint }}>Товары:</span>
              <span style={{ color: themeColors.text }}>{subtotal} ₽</span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '14px'
            }}>
              <span style={{ color: themeColors.hint }}>Доставка:</span>
              <span style={{ color: themeColors.text }}>
                {deliveryFee === 0 ? 'Бесплатно' : `${deliveryFee} ₽`}
              </span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '14px'
            }}>
              <span style={{ color: themeColors.hint }}>Сервисный сбор:</span>
              <span style={{ color: themeColors.text }}>{serviceFee} ₽</span>
            </div>
            <div style={{
              height: '1px',
              backgroundColor: isDarkMode ? '#3A3A3A' : '#E5E7EB',
              margin: '8px 0'
            }} />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              <span style={{ color: themeColors.text }}>К оплате:</span>
              <span style={{ color: themeColors.primary }}>{total} ₽</span>
            </div>
          </div>
        </div>

        {/* Order Button */}
        <button
          onClick={() => {
            webApp?.HapticFeedback?.impactOccurred('medium');
            webApp?.showAlert(`Заказ оформлен! Сумма: ${total} ₽`);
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
            gap: '8px',
            marginBottom: '40px'
          }}
        >
          <InterfaceIcons.Check size={20} color={themeColors.primaryText} />
          Оформить заказ
        </button>
      </div>
    </div>
  );
};

export default OrderV1;