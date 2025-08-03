'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../icons';

interface ProductV2Props {
  className?: string;
}

const ProductV2: React.FC<ProductV2Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const product = {
    id: '1',
    name: 'Трюфельный бургер премиум',
    price: 1200,
    oldPrice: 1450,
    description: 'Эксклюзивный бургер с котлетой из мраморной говядины Wagyu, черным трюфелем, артизанским сыром и фирменным соусом на золотистой булочке',
    rating: 4.9,
    reviews: 89,
    category: 'Премиум коллекция',
    cookingTime: 25,
    calories: 850,
    weight: 320,
    chef: 'Шеф Михаил Кравцов',
    images: 4
  };

  const sizes = [
    { id: 'regular', name: 'Классик', price: 1200, weight: 320, description: 'Стандартная порция' },
    { id: 'large', name: 'Макси', price: 1450, weight: 420, description: 'Увеличенная порция' },
    { id: 'xl', name: 'XXL', price: 1650, weight: 520, description: 'Максимальная порция' }
  ];

  const ingredients = [
    { name: 'Котлета Wagyu A5', premium: true, weight: '150г' },
    { name: 'Черный трюфель', premium: true, weight: '5г' },
    { name: 'Сыр Gruyère выдержанный', premium: true, weight: '40г' },
    { name: 'Булочка бриошь с золотом', premium: true, weight: '80г' },
    { name: 'Фирменный трюфельный соус', premium: false, weight: '25г' },
    { name: 'Микрозелень аргула', premium: false, weight: '10г' }
  ];

  const nutritionInfo = [
    { label: 'Калории', value: product.calories, unit: 'ккал', color: '#EF4444' },
    { label: 'Белки', value: 42, unit: 'г', color: '#10B981' },
    { label: 'Жиры', value: 38, unit: 'г', color: '#F59E0B' },
    { label: 'Углеводы', value: 25, unit: 'г', color: '#8B5CF6' }
  ];

  const getCurrentPrice = () => {
    const sizeData = sizes.find(s => s.id === selectedSize);
    return sizeData ? sizeData.price : product.price;
  };

  const addToCart = () => {
    webApp?.HapticFeedback?.impactOccurred('heavy');
    webApp?.showAlert(`Добавлено в корзину: ${product.name} (${quantity} шт.) - ${getCurrentPrice() * quantity} ₽`);
  };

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
        padding: '20px',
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
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button
              onClick={() => webApp?.HapticFeedback?.impactOccurred('light')}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '12px',
                padding: '12px',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)'
              }}
            >
              <InterfaceIcons.Arrow size={20} color={themeColors.primaryText} />
            </button>
            
            <div style={{ textAlign: 'center' }}>
              <h1 style={{
                margin: 0,
                fontSize: '16px',
                fontWeight: '600',
                color: themeColors.primaryText,
                opacity: 0.9
              }}>
                {product.category}
              </h1>
            </div>
            
            <button
              onClick={() => {
                setIsFavorite(!isFavorite);
                webApp?.HapticFeedback?.selectionChanged();
              }}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '12px',
                padding: '12px',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)'
              }}
            >
              <InterfaceIcons.Star 
                size={20} 
                color={isFavorite ? '#FFD700' : 'rgba(255,255,255,0.8)'} 
              />
            </button>
          </div>
        </div>
      </div>

      <div style={{ paddingBottom: '120px' }}>
        {/* Premium Product Gallery */}
        <div style={{
          position: 'relative',
          height: '320px',
          background: isDarkMode 
            ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
            : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
          margin: '0 20px 24px 20px',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: isDarkMode 
            ? '0 12px 48px rgba(0,0,0,0.4)' 
            : '0 12px 48px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <FoodIcons.Burger size={120} color={themeColors.primary} />
          </div>

          {/* Premium Badge */}
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            background: 'linear-gradient(135deg, #FFD700, #FFA500)',
            color: '#1A1A1A',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            boxShadow: '0 4px 16px rgba(255,215,0,0.3)'
          }}>
            ⭐ Premium
          </div>

          {/* Discount Badge */}
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'linear-gradient(135deg, #EF4444, #DC2626)',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '700'
          }}>
            -17% OFF
          </div>

          {/* Image Indicators */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '8px'
          }}>
            {Array.from({ length: product.images }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveImageIndex(index);
                  webApp?.HapticFeedback?.selectionChanged();
                }}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: activeImageIndex === index 
                    ? themeColors.primary 
                    : 'rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ padding: '0 20px' }}>
          {/* Premium Product Info */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{
              margin: '0 0 12px 0',
              fontSize: '28px',
              fontWeight: '700',
              background: `linear-gradient(135deg, ${themeColors.text}, ${themeColors.primary})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: '1.2'
            }}>
              {product.name}
            </h2>
            
            <div style={{
              fontSize: '14px',
              color: themeColors.primary,
              fontWeight: '500',
              marginBottom: '16px'
            }}>
              От {product.chef}
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <InterfaceIcons.Star size={18} color="#FFD700" />
                <span style={{ fontSize: '16px', color: themeColors.text, fontWeight: '600' }}>
                  {product.rating}
                </span>
                <span style={{ fontSize: '14px', color: themeColors.hint }}>
                  ({product.reviews})
                </span>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <InterfaceIcons.Clock size={18} color={themeColors.hint} />
                <span style={{ fontSize: '14px', color: themeColors.hint }}>
                  {product.cookingTime} мин
                </span>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '16px'
            }}>
              <span style={{
                fontSize: '32px',
                fontWeight: '800',
                background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                {getCurrentPrice().toLocaleString()} ₽
              </span>
              {product.oldPrice && (
                <span style={{
                  fontSize: '20px',
                  color: themeColors.hint,
                  textDecoration: 'line-through',
                  fontWeight: '500'
                }}>
                  {product.oldPrice.toLocaleString()} ₽
                </span>
              )}
            </div>

            <p style={{
              margin: 0,
              fontSize: '16px',
              color: themeColors.text,
              lineHeight: '1.6',
              fontWeight: '400'
            }}>
              {product.description}
            </p>
          </div>

          {/* Premium Size Selection */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{
              margin: '0 0 16px 0',
              fontSize: '18px',
              fontWeight: '700',
              color: themeColors.text
            }}>
              Выберите размер
            </h3>
            
            {sizes.map((size) => (
              <button
                key={size.id}
                onClick={() => {
                  setSelectedSize(size.id);
                  webApp?.HapticFeedback?.selectionChanged();
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '20px',
                  marginBottom: '12px',
                  background: selectedSize === size.id
                    ? `linear-gradient(135deg, ${themeColors.primary}25, ${themeColors.primary}10)`
                    : (isDarkMode 
                      ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
                      : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)'),
                  border: `2px solid ${selectedSize === size.id 
                    ? themeColors.primary 
                    : (isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)')}`,
                  borderRadius: '16px',
                  cursor: 'pointer',
                  boxShadow: selectedSize === size.id
                    ? `0 8px 32px ${themeColors.primary}20`
                    : (isDarkMode 
                      ? '0 8px 32px rgba(0,0,0,0.3)' 
                      : '0 8px 32px rgba(0,0,0,0.08)'),
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ textAlign: 'left' }}>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: themeColors.text,
                    marginBottom: '4px'
                  }}>
                    {size.name}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    color: themeColors.hint,
                    marginBottom: '2px'
                  }}>
                    {size.description} • {size.weight}г
                  </div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: themeColors.primary
                  }}>
                    {size.price.toLocaleString()} ₽
                  </div>
                </div>
                
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: `3px solid ${selectedSize === size.id ? themeColors.primary : themeColors.hint}`,
                  backgroundColor: selectedSize === size.id ? themeColors.primary : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {selectedSize === size.id && (
                    <InterfaceIcons.Check size={12} color={themeColors.primaryText} />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Premium Ingredients */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{
              margin: '0 0 16px 0',
              fontSize: '18px',
              fontWeight: '700',
              color: themeColors.text
            }}>
              Премиальные ингредиенты
            </h3>
            
            <div style={{
              background: isDarkMode 
                ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
                : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
              borderRadius: '20px',
              padding: '20px',
              boxShadow: isDarkMode 
                ? '0 8px 32px rgba(0,0,0,0.3)' 
                : '0 8px 32px rgba(0,0,0,0.08)'
            }}>
              {ingredients.map((ingredient, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: index < ingredients.length - 1 ? '16px' : '0',
                  marginBottom: index < ingredients.length - 1 ? '16px' : '0',
                  borderBottom: index < ingredients.length - 1 
                    ? `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}` 
                    : 'none'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: ingredient.premium 
                        ? `linear-gradient(135deg, #FFD700, #FFA500)`
                        : themeColors.primary,
                      marginRight: '12px'
                    }} />
                    <div>
                      <span style={{
                        fontSize: '15px',
                        color: themeColors.text,
                        fontWeight: ingredient.premium ? '600' : '500'
                      }}>
                        {ingredient.name}
                      </span>
                      {ingredient.premium && (
                        <span style={{
                          marginLeft: '8px',
                          fontSize: '10px',
                          backgroundColor: '#FFD700',
                          color: '#1A1A1A',
                          padding: '2px 6px',
                          borderRadius: '8px',
                          fontWeight: '700'
                        }}>
                          PREMIUM
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <span style={{
                    fontSize: '13px',
                    color: themeColors.hint,
                    fontWeight: '500'
                  }}>
                    {ingredient.weight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Premium Nutrition */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{
              margin: '0 0 16px 0',
              fontSize: '18px',
              fontWeight: '700',
              color: themeColors.text
            }}>
              Пищевая ценность
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px'
            }}>
              {nutritionInfo.map((info, index) => (
                <div key={index} style={{
                  background: isDarkMode 
                    ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
                    : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
                  borderRadius: '16px',
                  padding: '20px',
                  textAlign: 'center',
                  boxShadow: isDarkMode 
                    ? '0 8px 32px rgba(0,0,0,0.3)' 
                    : '0 8px 32px rgba(0,0,0,0.08)',
                  border: `2px solid ${info.color}20`
                }}>
                  <div style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    color: info.color,
                    marginBottom: '4px'
                  }}>
                    {info.value}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: themeColors.hint,
                    marginBottom: '2px'
                  }}>
                    {info.unit}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: themeColors.text,
                    fontWeight: '500'
                  }}>
                    {info.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Premium Fixed Bottom Bar */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '390px',
        background: isDarkMode 
          ? 'linear-gradient(180deg, rgba(26,26,26,0.95) 0%, rgba(26,26,26,1) 100%)'
          : 'linear-gradient(180deg, rgba(248,250,252,0.95) 0%, rgba(248,250,252,1) 100%)',
        backdropFilter: 'blur(20px)',
        borderTop: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`,
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        {/* Premium Quantity */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          background: isDarkMode 
            ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
            : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
          borderRadius: '16px',
          padding: '12px',
          boxShadow: isDarkMode 
            ? '0 8px 32px rgba(0,0,0,0.3)' 
            : '0 8px 32px rgba(0,0,0,0.08)'
        }}>
          <button
            onClick={() => {
              if (quantity > 1) {
                setQuantity(quantity - 1);
                webApp?.HapticFeedback?.selectionChanged();
              }
            }}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              border: 'none',
              background: quantity > 1 
                ? `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`
                : themeColors.hint,
              color: themeColors.primaryText,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: quantity > 1 ? `0 4px 16px ${themeColors.primary}40` : 'none'
            }}
          >
            <InterfaceIcons.Minus size={18} color={themeColors.primaryText} />
          </button>
          
          <span style={{
            fontSize: '18px',
            fontWeight: '700',
            color: themeColors.text,
            minWidth: '32px',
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
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              border: 'none',
              background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.link})`,
              color: themeColors.primaryText,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: `0 4px 16px ${themeColors.primary}40`
            }}
          >
            <InterfaceIcons.Plus size={18} color={themeColors.primaryText} />
          </button>
        </div>

        {/* Premium Add to Cart Button */}
        <button
          onClick={addToCart}
          style={{
            flex: 1,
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
            boxShadow: `0 8px 32px ${themeColors.primary}40`,
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = `0 12px 48px ${themeColors.primary}50`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0px)';
            e.currentTarget.style.boxShadow = `0 8px 32px ${themeColors.primary}40`;
          }}
        >
          <InterfaceIcons.Basket size={20} color={themeColors.primaryText} />
          Добавить {(getCurrentPrice() * quantity).toLocaleString()} ₽
        </button>
      </div>
    </div>
  );
};

export default ProductV2;