'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../icons';

interface CategoryV1Props {
  className?: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
  isPopular?: boolean;
}

const CategoryV1: React.FC<CategoryV1Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories: Category[] = [
    { id: '1', name: 'Бургеры', icon: <FoodIcons.Burger size={24} color={themeColors.primary} />, count: 12, isPopular: true },
    { id: '2', name: 'Пицца', icon: <FoodIcons.Pizza size={24} color={themeColors.primary} />, count: 18, isPopular: true },
    { id: '3', name: 'Суши', icon: <FoodIcons.Sushi size={24} color={themeColors.primary} />, count: 24, isPopular: true },
    { id: '4', name: 'Десерты', icon: <FoodIcons.Cake size={24} color={themeColors.primary} />, count: 15 },
    { id: '5', name: 'Напитки', icon: <FoodIcons.Coffee size={24} color={themeColors.primary} />, count: 28 },
    { id: '6', name: 'Салаты', icon: <FoodIcons.Apple size={24} color={themeColors.primary} />, count: 9 },
    { id: '7', name: 'Закуски', icon: <FoodIcons.Croissant size={24} color={themeColors.primary} />, count: 14 },
    { id: '8', name: 'Супы', icon: <FoodIcons.Doughnut size={24} color={themeColors.primary} />, count: 8 },
    { id: '9', name: 'Мороженое', icon: <FoodIcons.IceCream size={24} color={themeColors.primary} />, count: 6 },
    { id: '10', name: 'Выпечка', icon: <FoodIcons.Guacamole size={24} color={themeColors.primary} />, count: 11 }
  ];

  const popularCategories = categories.filter(cat => cat.isPopular);

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          margin: '0 0 16px 0',
          fontSize: '24px',
          fontWeight: '600',
          color: themeColors.text,
          textAlign: 'center'
        }}>
          Категории
        </h1>
        
        {/* Search */}
        <div style={{
          position: 'relative',
          marginBottom: '8px'
        }}>
          <input
            type="text"
            placeholder="Поиск категорий..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px 12px 44px',
              borderRadius: '12px',
              border: `1px solid ${isDarkMode ? '#3A3A3A' : '#E5E7EB'}`,
              backgroundColor: isDarkMode ? '#2A2A2A' : '#F8F9FA',
              color: themeColors.text,
              fontSize: '16px',
              outline: 'none'
            }}
            onFocus={() => webApp?.HapticFeedback?.selectionChanged()}
          />
          <div style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)'
          }}>
            <InterfaceIcons.Search size={20} color={themeColors.hint} />
          </div>
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Popular Categories */}
        {!searchQuery && (
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{
              margin: '0 0 16px 0',
              fontSize: '18px',
              fontWeight: '600',
              color: themeColors.text
            }}>
              🔥 Популярные
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px'
            }}>
              {popularCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    webApp?.HapticFeedback?.selectionChanged();
                    webApp?.showAlert(`Открыта категория: ${category.name}`);
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '16px 8px',
                    backgroundColor: selectedCategory === category.id
                      ? `${themeColors.primary}15`
                      : (isDarkMode ? '#2A2A2A' : '#F8F9FA'),
                    border: `1px solid ${selectedCategory === category.id 
                      ? themeColors.primary 
                      : (isDarkMode ? '#3A3A3A' : '#E5E7EB')}`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ marginBottom: '8px' }}>
                    {category.icon}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: '500',
                    color: themeColors.text,
                    textAlign: 'center',
                    marginBottom: '4px'
                  }}>
                    {category.name}
                  </div>
                  <div style={{
                    fontSize: '11px',
                    color: themeColors.hint
                  }}>
                    {category.count} товара
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* All Categories */}
        <div>
          <h3 style={{
            margin: '0 0 16px 0',
            fontSize: '18px',
            fontWeight: '600',
            color: themeColors.text
          }}>
            {searchQuery ? `Результаты поиска (${filteredCategories.length})` : 'Все категории'}
          </h3>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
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
                  padding: '16px',
                  backgroundColor: selectedCategory === category.id
                    ? `${themeColors.primary}15`
                    : (isDarkMode ? '#2A2A2A' : '#F8F9FA'),
                  border: `1px solid ${selectedCategory === category.id 
                    ? themeColors.primary 
                    : (isDarkMode ? '#3A3A3A' : '#E5E7EB')}`,
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: `${themeColors.primary}10`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '16px'
                }}>
                  {category.icon}
                </div>
                
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '500',
                    color: themeColors.text,
                    marginBottom: '2px'
                  }}>
                    {category.name}
                    {category.isPopular && (
                      <span style={{
                        marginLeft: '8px',
                        fontSize: '12px',
                        backgroundColor: '#EF4444',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '8px',
                        fontWeight: '600'
                      }}>
                        HOT
                      </span>
                    )}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: themeColors.hint
                  }}>
                    {category.count} товара
                  </div>
                </div>
                
                <div style={{
                  color: themeColors.hint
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
            padding: '40px 20px',
            color: themeColors.hint
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '16px'
            }}>
              🔍
            </div>
            <div style={{
              fontSize: '18px',
              fontWeight: '500',
              marginBottom: '8px'
            }}>
              Ничего не найдено
            </div>
            <div style={{
              fontSize: '14px'
            }}>
              Попробуйте изменить поисковый запрос
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryV1;