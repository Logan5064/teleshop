'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../icons';

interface CategoryV2Props {
  className?: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
  description: string;
  trending?: boolean;
  color: string;
}

const CategoryV2: React.FC<CategoryV2Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories: Category[] = [
    { 
      id: '1', 
      name: 'Премиум бургеры', 
      icon: <FoodIcons.Burger size={28} color="white" />, 
      count: 8, 
      description: 'Авторские бургеры от шеф-повара',
      trending: true,
      color: '#FF6B35'
    },
    { 
      id: '2', 
      name: 'Артизанская пицца', 
      icon: <FoodIcons.Pizza size={28} color="white" />, 
      count: 12, 
      description: 'Пицца на тонком тесте',
      trending: true,
      color: '#F7931E'
    },
    { 
      id: '3', 
      name: 'Японская кухня', 
      icon: <FoodIcons.Sushi size={28} color="white" />, 
      count: 24, 
      description: 'Суши, роллы, сашими',
      trending: true,
      color: '#1E88E5'
    },
    { 
      id: '4', 
      name: 'Авторские десерты', 
      icon: <FoodIcons.Cake size={28} color="white" />, 
      count: 16, 
      description: 'Торты и пирожные от кондитера',
      color: '#E91E63'
    },
    { 
      id: '5', 
      name: 'Кофе & Напитки', 
      icon: <FoodIcons.Coffee size={28} color="white" />, 
      count: 20, 
      description: 'Кофе от бариста, чаи, смузи',
      color: '#8E24AA'
    },
    { 
      id: '6', 
      name: 'Здоровое питание', 
      icon: <FoodIcons.Apple size={28} color="white" />, 
      count: 14, 
      description: 'Салаты, боулы, фреши',
      color: '#43A047'
    },
    { 
      id: '7', 
      name: 'Европейские закуски', 
      icon: <FoodIcons.Croissant size={28} color="white" />, 
      count: 18, 
      description: 'Брускетты, тартины, круассаны',
      color: '#FB8C00'
    },
    { 
      id: '8', 
      name: 'Мороженое премиум', 
      icon: <FoodIcons.IceCream size={28} color="white" />, 
      count: 10, 
      description: 'Джелато, сорбеты, милкшейки',
      color: '#00ACC1'
    }
  ];

  const trendingCategories = categories.filter(cat => cat.trending);

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '150px',
          height: '150px',
          background: 'rgba(255,255,255,0.12)',
          borderRadius: '50%',
          filter: 'blur(2px)'
        }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{
            margin: '0 0 20px 0',
            fontSize: '28px',
            fontWeight: '700',
            color: themeColors.primaryText,
            textAlign: 'center'
          }}>
            Гастрономия
          </h1>
          
          {/* Premium Search */}
          <div style={{
            position: 'relative',
            marginBottom: '8px'
          }}>
            <input
              type="text"
              placeholder="Найти изысканные блюда..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '16px 20px 16px 52px',
                borderRadius: '16px',
                border: 'none',
                background: 'rgba(255,255,255,0.2)',
                color: themeColors.primaryText,
                fontSize: '16px',
                outline: 'none',
                backdropFilter: 'blur(20px)',
                '::placeholder': {
                  color: 'rgba(255,255,255,0.8)'
                }
              }}
              onFocus={() => webApp?.HapticFeedback?.selectionChanged()}
            />
            <div style={{
              position: 'absolute',
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)'
            }}>
              <InterfaceIcons.Search size={20} color="rgba(255,255,255,0.9)" />
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 20px' }}>
        {/* Trending Categories */}
        {!searchQuery && (
          <div style={{ marginBottom: '40px' }}>
            <h3 style={{
              margin: '0 0 20px 0',
              fontSize: '20px',
              fontWeight: '700',
              color: themeColors.text
            }}>
              🌟 Тренды сезона
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '16px'
            }}>
              {trendingCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    webApp?.HapticFeedback?.impactOccurred('medium');
                    webApp?.showAlert(`Открыта категория: ${category.name}`);
                  }}
                  style={{
                    position: 'relative',
                    height: '120px',
                    background: `linear-gradient(135deg, ${category.color}, ${category.color}CC)`,
                    borderRadius: '20px',
                    border: selectedCategory === category.id ? `3px solid ${themeColors.primary}` : 'none',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 12px 48px rgba(0,0,0,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0px)';
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.15)';
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: '-20px',
                    right: '-20px',
                    width: '60px',
                    height: '60px',
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '50%',
                    filter: 'blur(1px)'
                  }} />
                  
                  <div style={{
                    position: 'relative',
                    zIndex: 1,
                    padding: '16px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}>
                      {category.icon}
                      <div style={{
                        backgroundColor: 'rgba(255,255,255,0.25)',
                        borderRadius: '12px',
                        padding: '4px 8px',
                        fontSize: '10px',
                        color: 'white',
                        fontWeight: '600',
                        textTransform: 'uppercase'
                      }}>
                        Trending
                      </div>
                    </div>
                    
                    <div>
                      <div style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'white',
                        marginBottom: '4px',
                        lineHeight: '1.2'
                      }}>
                        {category.name}
                      </div>
                      <div style={{
                        fontSize: '11px',
                        color: 'rgba(255,255,255,0.9)'
                      }}>
                        {category.count} позиций
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* All Categories */}
        <div>
          <h3 style={{
            margin: '0 0 20px 0',
            fontSize: '20px',
            fontWeight: '700',
            color: themeColors.text
          }}>
            {searchQuery ? `Найдено категорий: ${filteredCategories.length}` : 'Все категории'}
          </h3>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {filteredCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  webApp?.HapticFeedback?.selectionChanged();
                  webApp?.showAlert(`Открыта категория: ${category.name}`);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '20px',
                  background: selectedCategory === category.id
                    ? `linear-gradient(135deg, ${themeColors.primary}25, ${themeColors.primary}10)`
                    : (isDarkMode 
                      ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
                      : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)'),
                  border: `2px solid ${selectedCategory === category.id 
                    ? themeColors.primary 
                    : (isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)')}`,
                  borderRadius: '20px',
                  cursor: 'pointer',
                  boxShadow: selectedCategory === category.id
                    ? `0 8px 32px ${themeColors.primary}20`
                    : (isDarkMode 
                      ? '0 8px 32px rgba(0,0,0,0.3)' 
                      : '0 8px 32px rgba(0,0,0,0.08)'),
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== category.id) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0px)';
                }}
              >
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: `linear-gradient(135deg, ${category.color}, ${category.color}CC)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '20px',
                  boxShadow: `0 4px 16px ${category.color}40`
                }}>
                  {React.cloneElement(category.icon as React.ReactElement, { 
                    size: 32, 
                    color: 'white' 
                  })}
                </div>
                
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '4px'
                  }}>
                    <span style={{
                      fontSize: '18px',
                      fontWeight: '600',
                      color: themeColors.text,
                      marginRight: '8px'
                    }}>
                      {category.name}
                    </span>
                    {category.trending && (
                      <div style={{
                        backgroundColor: '#EF4444',
                        color: 'white',
                        fontSize: '10px',
                        fontWeight: '600',
                        padding: '3px 6px',
                        borderRadius: '8px',
                        textTransform: 'uppercase'
                      }}>
                        Hot
                      </div>
                    )}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: themeColors.hint,
                    marginBottom: '4px',
                    lineHeight: '1.3'
                  }}>
                    {category.description}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    color: themeColors.primary,
                    fontWeight: '500'
                  }}>
                    {category.count} позиций
                  </div>
                </div>
                
                <div style={{
                  color: themeColors.hint,
                  marginLeft: '12px'
                }}>
                  <InterfaceIcons.Arrow size={20} color={themeColors.hint} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {filteredCategories.length === 0 && searchQuery && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: themeColors.hint
          }}>
            <div style={{
              fontSize: '64px',
              marginBottom: '20px'
            }}>
              🔍
            </div>
            <div style={{
              fontSize: '20px',
              fontWeight: '600',
              marginBottom: '12px',
              color: themeColors.text
            }}>
              Категория не найдена
            </div>
            <div style={{
              fontSize: '16px',
              lineHeight: '1.5'
            }}>
              Попробуйте изменить поисковый запрос<br />
              или выберите из предложенных категорий
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryV2;