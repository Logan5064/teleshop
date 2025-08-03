'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons } from '../icons';

interface OrderV3Props {
  className?: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  description: string;
}

const OrderV3: React.FC<OrderV3Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [selectedDelivery, setSelectedDelivery] = useState('courier');

  const orderItems: OrderItem[] = [
    { 
      id: '1', 
      name: 'Омакасе сет', 
      price: 2800, 
      quantity: 1,
      description: 'Авторский набор шеф-повара'
    },
    { 
      id: '2', 
      name: 'Саке Дайгиндзё', 
      price: 1200, 
      quantity: 1,
      description: 'Премиальный рисовый алкоголь'
    }
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceFee = Math.floor(subtotal * 0.05); // 5% сервисный сбор
  const total = subtotal + serviceFee;

  const paymentMethods = [
    { id: 'card', name: 'Карта', icon: <InterfaceIcons.Camera size={18} color={themeColors.text} /> },
    { id: 'cash', name: 'Наличные', icon: <InterfaceIcons.Check size={18} color={themeColors.text} /> },
    { id: 'transfer', name: 'Перевод', icon: <InterfaceIcons.Phone size={18} color={themeColors.text} /> }
  ];

  const deliveryOptions = [
    { id: 'courier', name: 'Курьер', time: '45 мин' },
    { id: 'pickup', name: 'Самовывоз', time: '20 мин' }
  ];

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
        <button
          onClick={() => webApp?.HapticFeedback?.impactOccurred('light')}
          style={{
            position: 'absolute',
            left: '32px',
            top: '40px',
            background: 'none',
            border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            color: themeColors.text,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = themeColors.primary;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = isDarkMode ? '#2B2B2B' : '#E0E0E0';
          }}
        >
          <InterfaceIcons.Arrow size={16} color={themeColors.text} />
        </button>
        
        <h1 style={{
          margin: 0,
          fontSize: '24px',
          fontWeight: '300',
          color: themeColors.text,
          letterSpacing: '-1px'
        }}>
          Заказ
        </h1>
        <div style={{
          width: '40px',
          height: '1px',
          backgroundColor: themeColors.primary,
          margin: '16px auto 0 auto'
        }} />
      </div>

      <div style={{ padding: '32px' }}>
        {/* Minimal Order Items */}
        <div style={{ marginBottom: '48px' }}>
          <h3 style={{
            margin: '0 0 24px 0',
            fontSize: '16px',
            fontWeight: '400',
            color: themeColors.text,
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            Состав
          </h3>
          
          {orderItems.map((item, index) => (
            <div key={item.id} style={{
              borderBottom: index < orderItems.length - 1 
                ? `1px solid ${isDarkMode ? '#1A1A1A' : '#F0F0F0'}` 
                : 'none',
              paddingBottom: '24px',
              marginBottom: '24px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '8px'
              }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{
                    margin: '0 0 6px 0',
                    fontSize: '18px',
                    fontWeight: '400',
                    color: themeColors.text,
                    letterSpacing: '-0.5px'
                  }}>
                    {item.name}
                  </h4>
                  <p style={{
                    margin: 0,
                    fontSize: '14px',
                    color: themeColors.hint,
                    lineHeight: '1.4',
                    fontWeight: '300'
                  }}>
                    {item.description}
                  </p>
                </div>
                
                <div style={{
                  fontSize: '18px',
                  fontWeight: '300',
                  color: themeColors.text,
                  letterSpacing: '-0.5px',
                  marginLeft: '24px'
                }}>
                  {item.price.toLocaleString()}
                </div>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{
                  fontSize: '13px',
                  color: themeColors.hint,
                  fontWeight: '300'
                }}>
                  Количество: {item.quantity}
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

        {/* Minimal Delivery */}
        <div style={{ marginBottom: '48px' }}>
          <h3 style={{
            margin: '0 0 24px 0',
            fontSize: '16px',
            fontWeight: '400',
            color: themeColors.text,
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            Получение
          </h3>
          
          <div style={{
            display: 'flex',
            gap: '1px',
            border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
            borderRadius: '0px'
          }}>
            {deliveryOptions.map((option, index) => (
              <button
                key={option.id}
                onClick={() => {
                  setSelectedDelivery(option.id);
                  webApp?.HapticFeedback?.selectionChanged();
                }}
                style={{
                  flex: 1,
                  padding: '20px 16px',
                  backgroundColor: selectedDelivery === option.id ? themeColors.primary : 'transparent',
                  color: selectedDelivery === option.id ? themeColors.primaryText : themeColors.text,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '400',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  transition: 'all 0.3s ease',
                  borderRadius: index === 0 ? '0px' : '0px'
                }}
                onMouseEnter={(e) => {
                  if (selectedDelivery !== option.id) {
                    e.currentTarget.style.backgroundColor = isDarkMode ? '#1A1A1A' : '#F8F8F8';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedDelivery !== option.id) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <div style={{ marginBottom: '4px' }}>{option.name}</div>
                <div style={{ 
                  fontSize: '12px', 
                  opacity: 0.7,
                  fontWeight: '300'
                }}>
                  {option.time}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Minimal Address */}
        <div style={{
          padding: '24px 0',
          borderTop: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`,
          borderBottom: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`,
          marginBottom: '48px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '12px'
          }}>
            <h4 style={{
              margin: 0,
              fontSize: '16px',
              fontWeight: '400',
              color: themeColors.text,
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}>
              Адрес
            </h4>
            <button
              onClick={() => {
                webApp?.HapticFeedback?.selectionChanged();
                webApp?.showAlert('Изменение адреса');
              }}
              style={{
                background: 'none',
                border: 'none',
                color: themeColors.primary,
                fontSize: '12px',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: '400'
              }}
            >
              Изменить
            </button>
          </div>
          <div style={{
            fontSize: '15px',
            color: themeColors.text,
            lineHeight: '1.6',
            fontWeight: '300'
          }}>
            Патриаршие пруды, 15<br />
            Москва, 125009
          </div>
        </div>

        {/* Minimal Payment */}
        <div style={{ marginBottom: '48px' }}>
          <h3 style={{
            margin: '0 0 24px 0',
            fontSize: '16px',
            fontWeight: '400',
            color: themeColors.text,
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            Оплата
          </h3>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1px',
            border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
            borderRadius: '0px'
          }}>
            {paymentMethods.map((method, index) => (
              <button
                key={method.id}
                onClick={() => {
                  setSelectedPayment(method.id);
                  webApp?.HapticFeedback?.selectionChanged();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '20px 24px',
                  backgroundColor: selectedPayment === method.id ? themeColors.primary : 'transparent',
                  color: selectedPayment === method.id ? themeColors.primaryText : themeColors.text,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '400',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (selectedPayment !== method.id) {
                    e.currentTarget.style.backgroundColor = isDarkMode ? '#1A1A1A' : '#F8F8F8';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedPayment !== method.id) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px'
                }}>
                  {method.icon}
                  <span>{method.name}</span>
                </div>
                <div style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  border: `1px solid ${selectedPayment === method.id 
                    ? themeColors.primaryText 
                    : themeColors.hint}`,
                  backgroundColor: selectedPayment === method.id 
                    ? themeColors.primaryText 
                    : 'transparent'
                }}>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Minimal Summary */}
        <div style={{
          padding: '32px 0',
          borderTop: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`,
          marginBottom: '32px'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '14px',
              color: themeColors.hint,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: '300'
            }}>
              <span>Сумма</span>
              <span>{subtotal.toLocaleString()}</span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '14px',
              color: themeColors.hint,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: '300'
            }}>
              <span>Сервис</span>
              <span>{serviceFee.toLocaleString()}</span>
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
              fontSize: '18px',
              fontWeight: '400',
              color: themeColors.text,
              letterSpacing: '-0.5px'
            }}>
              <span>Итого</span>
              <span>{total.toLocaleString()} ₽</span>
            </div>
          </div>
        </div>

        {/* Minimal Order Button */}
        <button
          onClick={() => {
            webApp?.HapticFeedback?.impactOccurred('light');
            webApp?.showAlert(`Заказ оформлен на сумму ${total.toLocaleString()} ₽`);
          }}
          style={{
            width: '100%',
            backgroundColor: 'transparent',
            color: themeColors.primary,
            border: `1px solid ${themeColors.primary}`,
            borderRadius: '0px',
            padding: '24px',
            fontSize: '14px',
            fontWeight: '400',
            cursor: 'pointer',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginBottom: '60px'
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
    </div>
  );
};

export default OrderV3;