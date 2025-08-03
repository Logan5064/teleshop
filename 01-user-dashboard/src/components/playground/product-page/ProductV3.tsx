'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../icons';

interface ProductV3Props {
  className?: string;
}

const ProductV3: React.FC<ProductV3Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [isFavorite, setIsFavorite] = useState(false);

  const product = {
    id: '1',
    name: 'Стейк-бургер',
    price: 1800,
    description: 'Минимализм во вкусе. Отборная говядина, выдержанный сыр, свежая зелень.',
    rating: 4.7,
    reviews: 23,
    category: 'Мясное',
    cookingTime: 20,
    weight: 250
  };

  const sizes = [
    { id: 'S', name: 'S', price: 1600, description: '200г' },
    { id: 'M', name: 'M', price: 1800, description: '250г' },
    { id: 'L', name: 'L', price: 2000, description: '300г' }
  ];

  const specs = [
    { label: 'Вес', value: '250г' },
    { label: 'Время', value: '20 мин' },
    { label: 'Калории', value: '420' },
    { label: 'Рейтинг', value: '4.7' }
  ];

  const getCurrentPrice = () => {
    const sizeData = sizes.find(s => s.id === selectedSize);
    return sizeData ? sizeData.price : product.price;
  };

  const addToCart = () => {
    webApp?.HapticFeedback?.impactOccurred('light');
    webApp?.showAlert(`Добавлено: ${product.name} × ${quantity} = ${getCurrentPrice() * quantity} ₽`);
  };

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
        borderBottom: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={() => webApp?.HapticFeedback?.impactOccurred('light')}
            style={{
              background: 'none',
              border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
              borderRadius: '50%',
              width: '40px',
              height: '40px',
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
          
          <div style={{
            fontSize: '14px',
            color: themeColors.hint,
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '2px'
          }}>
            {product.category}
          </div>
          
          <button
            onClick={() => {
              setIsFavorite(!isFavorite);
              webApp?.HapticFeedback?.selectionChanged();
            }}
            style={{
              background: 'none',
              border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
              borderRadius: '50%',
              width: '40px',
              height: '40px',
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
            <InterfaceIcons.Star 
              size={16} 
              color={isFavorite ? themeColors.primary : themeColors.hint} 
            />
          </button>
        </div>
      </div>

      <div style={{ paddingBottom: '120px' }}>
        {/* Minimal Product Image */}
        <div style={{
          padding: '60px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            width: '200px',
            height: '200px',
            border: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <FoodIcons.Burger size={100} color={themeColors.primary} />
          </div>
        </div>

        <div style={{ padding: '0 32px' }}>
          {/* Minimal Product Info */}
          <div style={{ 
            textAlign: 'center',
            marginBottom: '60px',
            borderBottom: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`,
            paddingBottom: '60px'
          }}>
            <h1 style={{
              margin: '0 0 16px 0',
              fontSize: '32px',
              fontWeight: '300',
              color: themeColors.text,
              letterSpacing: '-2px'
            }}>
              {product.name}
            </h1>
            
            <p style={{
              margin: '0 0 32px 0',
              fontSize: '16px',
              color: themeColors.hint,
              lineHeight: '1.6',
              fontWeight: '300',
              maxWidth: '280px',
              margin: '0 auto 32px auto'
            }}>
              {product.description}
            </p>

            <div style={{
              fontSize: '36px',
              fontWeight: '300',
              color: themeColors.text,
              letterSpacing: '-1px',
              marginBottom: '32px'
            }}>
              {getCurrentPrice().toLocaleString()} ₽
            </div>

            {/* Minimal Specs */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '24px',
              marginTop: '40px'
            }}>
              {specs.map((spec, index) => (
                <div key={index} style={{
                  textAlign: 'center',
                  borderTop: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`,
                  paddingTop: '16px'
                }}>
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '400',
                    color: themeColors.text,
                    marginBottom: '8px',
                    letterSpacing: '-0.5px'
                  }}>
                    {spec.value}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: themeColors.hint,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontWeight: '300'
                  }}>
                    {spec.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Minimal Size Selection */}
          <div style={{ marginBottom: '60px' }}>
            <h3 style={{
              margin: '0 0 32px 0',
              fontSize: '16px',
              fontWeight: '400',
              color: themeColors.text,
              textAlign: 'center',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              Размер
            </h3>
            
            <div style={{
              display: 'flex',
              gap: '1px',
              border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
              borderRadius: '0px'
            }}>
              {sizes.map((size, index) => (
                <button
                  key={size.id}
                  onClick={() => {
                    setSelectedSize(size.id);
                    webApp?.HapticFeedback?.selectionChanged();
                  }}
                  style={{
                    flex: 1,
                    padding: '24px 16px',
                    backgroundColor: selectedSize === size.id ? themeColors.primary : 'transparent',
                    color: selectedSize === size.id ? themeColors.primaryText : themeColors.text,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '400',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedSize !== size.id) {
                      e.currentTarget.style.backgroundColor = isDarkMode ? '#1A1A1A' : '#F8F8F8';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedSize !== size.id) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <div style={{ marginBottom: '8px' }}>{size.name}</div>
                  <div style={{ 
                    fontSize: '12px', 
                    opacity: 0.7,
                    fontWeight: '300'
                  }}>
                    {size.description}
                  </div>
                  <div style={{ 
                    fontSize: '12px', 
                    opacity: 0.7,
                    marginTop: '4px'
                  }}>
                    {size.price.toLocaleString()} ₽
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Minimal Ingredients */}
          <div style={{ marginBottom: '60px' }}>
            <h3 style={{
              margin: '0 0 32px 0',
              fontSize: '16px',
              fontWeight: '400',
              color: themeColors.text,
              textAlign: 'center',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              Состав
            </h3>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              {[
                'Говядина премиум',
                'Сыр выдержанный',
                'Зелень свежая',
                'Булочка артизанская'
              ].map((ingredient, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px 0',
                  borderBottom: index < 3 
                    ? `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}` 
                    : 'none'
                }}>
                  <span style={{
                    fontSize: '14px',
                    color: themeColors.text,
                    fontWeight: '300',
                    letterSpacing: '0.5px'
                  }}>
                    {ingredient}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Fixed Bottom Bar */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '390px',
        backgroundColor: themeColors.background,
        borderTop: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`,
        padding: '32px',
        display: 'flex',
        alignItems: 'center',
        gap: '32px'
      }}>
        {/* Minimal Quantity */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
          borderRadius: '0px',
          padding: '16px 24px'
        }}>
          <button
            onClick={() => {
              if (quantity > 1) {
                setQuantity(quantity - 1);
                webApp?.HapticFeedback?.selectionChanged();
              }
            }}
            style={{
              background: 'none',
              border: 'none',
              color: quantity > 1 ? themeColors.text : themeColors.hint,
              cursor: 'pointer',
              fontSize: '18px',
              fontWeight: '300',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <InterfaceIcons.Minus size={16} color={quantity > 1 ? themeColors.text : themeColors.hint} />
          </button>
          
          <span style={{
            fontSize: '18px',
            fontWeight: '300',
            color: themeColors.text,
            minWidth: '24px',
            textAlign: 'center'
          }}>
            {quantity}
          </span>
          
          <button
            onClick={() => {
              setQuantity(quantity + 1);
              webApp?.HapticFeedback?.selectionChanged();
            }}
            style={{
              background: 'none',
              border: 'none',
              color: themeColors.text,
              cursor: 'pointer',
              fontSize: '18px',
              fontWeight: '300',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <InterfaceIcons.Plus size={16} color={themeColors.text} />
          </button>
        </div>

        {/* Minimal Add to Cart Button */}
        <button
          onClick={addToCart}
          style={{
            flex: 1,
            backgroundColor: 'transparent',
            color: themeColors.primary,
            border: `1px solid ${themeColors.primary}`,
            borderRadius: '0px',
            padding: '20px',
            fontSize: '14px',
            fontWeight: '400',
            cursor: 'pointer',
            letterSpacing: '2px',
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
          <InterfaceIcons.Basket size={16} color="currentColor" />
          Добавить
        </button>
      </div>
    </div>
  );
};

export default ProductV3;