'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../icons';

interface ProductV1Props {
  className?: string;
}

const ProductV1: React.FC<ProductV1Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [isFavorite, setIsFavorite] = useState(false);

  const product = {
    id: '1',
    name: 'Классический бургер',
    price: 450,
    oldPrice: 520,
    description: 'Сочная котлета из мраморной говядины, свежие овощи, фирменный соус на булочке бриошь',
    rating: 4.8,
    reviews: 124,
    image: '/placeholder-burger.jpg',
    category: 'Бургеры',
    cookingTime: 15,
    calories: 680,
    weight: 280
  };

  const sizes = [
    { id: 'small', name: 'Маленький', price: 350, weight: 200 },
    { id: 'medium', name: 'Средний', price: 450, weight: 280 },
    { id: 'large', name: 'Большой', price: 550, weight: 350 }
  ];

  const ingredients = [
    'Котлета из говядины 120г',
    'Булочка бриошь',
    'Салат айсберг',
    'Помидоры',
    'Огурцы маринованные',
    'Фирменный соус'
  ];

  const getCurrentPrice = () => {
    const sizeData = sizes.find(s => s.id === selectedSize);
    return sizeData ? sizeData.price : product.price;
  };

  const addToCart = () => {
    webApp?.HapticFeedback?.impactOccurred('medium');
    webApp?.showAlert(`Добавлено в корзину: ${product.name} (${quantity} шт.) - ${getCurrentPrice() * quantity} ₽`);
  };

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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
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
            fontSize: '18px',
            fontWeight: '600',
            color: themeColors.text
          }}>
            {product.category}
          </h1>
          <button
            onClick={() => {
              setIsFavorite(!isFavorite);
              webApp?.HapticFeedback?.selectionChanged();
            }}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <InterfaceIcons.Star 
              size={20} 
              color={isFavorite ? '#EF4444' : themeColors.hint} 
            />
          </button>
        </div>
      </div>

      <div style={{ paddingBottom: '100px' }}>
        {/* Product Image */}
        <div style={{
          width: '100%',
          height: '280px',
          backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <FoodIcons.Burger size={80} color={themeColors.primary} />
          
          {/* Discount Badge */}
          <div style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            backgroundColor: '#EF4444',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600'
          }}>
            -13% скидка
          </div>
        </div>

        <div style={{ padding: '20px' }}>
          {/* Product Info */}
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{
              margin: '0 0 8px 0',
              fontSize: '24px',
              fontWeight: '600',
              color: themeColors.text
            }}>
              {product.name}
            </h2>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <InterfaceIcons.Star size={16} color="#F59E0B" />
                <span style={{ fontSize: '14px', color: themeColors.text, fontWeight: '500' }}>
                  {product.rating}
                </span>
                <span style={{ fontSize: '14px', color: themeColors.hint }}>
                  ({product.reviews} отзывов)
                </span>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <InterfaceIcons.Clock size={16} color={themeColors.hint} />
                <span style={{ fontSize: '14px', color: themeColors.hint }}>
                  {product.cookingTime} мин
                </span>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '12px'
            }}>
              <span style={{
                fontSize: '24px',
                fontWeight: '700',
                color: themeColors.primary
              }}>
                {getCurrentPrice()} ₽
              </span>
              {product.oldPrice && (
                <span style={{
                  fontSize: '18px',
                  color: themeColors.hint,
                  textDecoration: 'line-through'
                }}>
                  {product.oldPrice} ₽
                </span>
              )}
            </div>

            <p style={{
              margin: 0,
              fontSize: '16px',
              color: themeColors.text,
              lineHeight: '1.5'
            }}>
              {product.description}
            </p>
          </div>

          {/* Size Selection */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{
              margin: '0 0 12px 0',
              fontSize: '16px',
              fontWeight: '600',
              color: themeColors.text
            }}>
              Размер
            </h3>
            
            <div style={{
              display: 'flex',
              gap: '8px'
            }}>
              {sizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => {
                    setSelectedSize(size.id);
                    webApp?.HapticFeedback?.selectionChanged();
                  }}
                  style={{
                    flex: 1,
                    padding: '12px 8px',
                    backgroundColor: selectedSize === size.id
                      ? `${themeColors.primary}15`
                      : (isDarkMode ? '#2A2A2A' : '#F8F9FA'),
                    border: `1px solid ${selectedSize === size.id 
                      ? themeColors.primary 
                      : (isDarkMode ? '#3A3A3A' : '#E5E7EB')}`,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                >
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    color: themeColors.text,
                    marginBottom: '2px'
                  }}>
                    {size.name}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: themeColors.hint
                  }}>
                    {size.weight}г • +{size.price - sizes[0].price} ₽
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Ingredients */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{
              margin: '0 0 12px 0',
              fontSize: '16px',
              fontWeight: '600',
              color: themeColors.text
            }}>
              Состав
            </h3>
            
            <div style={{
              backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
              borderRadius: '12px',
              padding: '16px'
            }}>
              {ingredients.map((ingredient, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingBottom: index < ingredients.length - 1 ? '8px' : '0',
                  marginBottom: index < ingredients.length - 1 ? '8px' : '0',
                  borderBottom: index < ingredients.length - 1 
                    ? `1px solid ${isDarkMode ? '#3A3A3A' : '#E5E7EB'}` 
                    : 'none'
                }}>
                  <div style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: themeColors.primary,
                    marginRight: '12px'
                  }} />
                  <span style={{
                    fontSize: '14px',
                    color: themeColors.text
                  }}>
                    {ingredient}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Nutrition Info */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{
              margin: '0 0 12px 0',
              fontSize: '16px',
              fontWeight: '600',
              color: themeColors.text
            }}>
              Пищевая ценность
            </h3>
            
            <div style={{
              display: 'flex',
              gap: '16px',
              backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
              borderRadius: '12px',
              padding: '16px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: themeColors.primary
                }}>
                  {product.calories}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: themeColors.hint
                }}>
                  ккал
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: themeColors.primary
                }}>
                  {sizes.find(s => s.id === selectedSize)?.weight || product.weight}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: themeColors.hint
                }}>
                  грамм
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '390px',
        backgroundColor: themeColors.background,
        borderTop: `1px solid ${isDarkMode ? '#2B2B2B' : '#E5E7EB'}`,
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        {/* Quantity */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
          borderRadius: '12px',
          padding: '8px'
        }}>
          <button
            onClick={() => {
              if (quantity > 1) {
                setQuantity(quantity - 1);
                webApp?.HapticFeedback?.selectionChanged();
              }
            }}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: quantity > 1 ? themeColors.primary : themeColors.hint,
              color: themeColors.primaryText,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <InterfaceIcons.Minus size={16} color={themeColors.primaryText} />
          </button>
          
          <span style={{
            fontSize: '16px',
            fontWeight: '600',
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
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: themeColors.primary,
              color: themeColors.primaryText,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <InterfaceIcons.Plus size={16} color={themeColors.primaryText} />
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={addToCart}
          style={{
            flex: 1,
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
          <InterfaceIcons.Basket size={20} color={themeColors.primaryText} />
          Добавить {getCurrentPrice() * quantity} ₽
        </button>
      </div>
    </div>
  );
};

export default ProductV1;