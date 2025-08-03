'use client';

import React, { useState } from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons, FoodIcons } from '../icons';

interface CategoryV3Props {
  className?: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
  description: string;
}

const CategoryV3: React.FC<CategoryV3Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories: Category[] = [
    { 
      id: '1', 
      name: 'Мясные', 
      icon: <FoodIcons.Burger size={24} color={themeColors.text} />, 
      count: 6, 
      description: 'Стейки, бургеры'
    },
    { 
      id: '2', 
      name: 'Итальянская', 
      icon: <FoodIcons.Pizza size={24} color={themeColors.text} />, 
      count: 8, 
      description: 'Пицца, паста'
    },
    { 
      id: '3', 
      name: 'Азиатская', 
      icon: <FoodIcons.Sushi size={24} color={themeColors.text} />, 
      count: 12, 
      description: 'Суши, лапша'
    },
    { 
      id: '4', 
      name: 'Десерты', 
      icon: <FoodIcons.Cake size={24} color={themeColors.text} />, 
      count: 4, 
      description: 'Торты, мусс'
    },
    { 
      id: '5', 
      name: 'Напитки', 
      icon: <FoodIcons.Coffee size={24} color={themeColors.text} />, 
      count: 10, 
      description: 'Кофе, чай'
    },
    { 
      id: '6', 
      name: 'Здоровое', 
      icon: <FoodIcons.Apple size={24} color={themeColors.text} />, 
      count: 7, 
      description: 'Салаты, смузи'
    },
    { 
      id: '7', 
      name: 'Французская', 
      icon: <FoodIcons.Croissant size={24} color={themeColors.text} />, 
      count: 5, 
      description: 'Круассаны, суфле'
    },
    { 
      id: '8', 
      name: 'Холодное', 
      icon: <FoodIcons.IceCream size={24} color={themeColors.text} />, 
      count: 3, 
      description: 'Мороженое, сорбеты'
    }
  ];

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          fontSize: '32px',
          fontWeight: '300',
          color: themeColors.text,
          letterSpacing: '-2px',
          marginBottom: '16px'
        }}>
          Меню
        </h1>
        <div style={{
          width: '60px',
          height: '1px',
          backgroundColor: themeColors.primary,
          margin: '0 auto 32px auto'
        }} />
        
        {/* Minimal Search */}
        <div style={{
          position: 'relative',
          maxWidth: '280px',
          margin: '0 auto'
        }}>
          <input
            type="text"
            placeholder="Поиск..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '16px 24px',
              borderRadius: '0px',
              border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
              backgroundColor: 'transparent',
              color: themeColors.text,
              fontSize: '16px',
              outline: 'none',
              fontWeight: '300',
              letterSpacing: '0.5px',
              textAlign: 'center'
            }}
            onFocus={() => webApp?.HapticFeedback?.selectionChanged()}
          />
        </div>
      </div>

      <div style={{ padding: '48px 32px' }}>
        {/* Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px 32px'
        }}>
          {filteredCategories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                webApp?.HapticFeedback?.impactOccurred('light');
                webApp?.showAlert(`Открыта категория: ${category.name}`);
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '32px 16px',
                backgroundColor: 'transparent',
                border: selectedCategory === category.id 
                  ? `1px solid ${themeColors.primary}` 
                  : `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
                borderRadius: '0px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                minHeight: '160px',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== category.id) {
                  e.currentTarget.style.borderColor = themeColors.primary;
                  e.currentTarget.style.backgroundColor = isDarkMode 
                    ? 'rgba(255,255,255,0.02)' 
                    : 'rgba(0,0,0,0.02)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category.id) {
                  e.currentTarget.style.borderColor = isDarkMode ? '#2B2B2B' : '#E0E0E0';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <div style={{
                marginBottom: '16px',
                opacity: selectedCategory === category.id ? 1 : 0.8
              }}>
                {category.icon}
              </div>
              
              <div style={{
                fontSize: '16px',
                fontWeight: '400',
                color: selectedCategory === category.id ? themeColors.primary : themeColors.text,
                marginBottom: '8px',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}>
                {category.name}
              </div>
              
              <div style={{
                fontSize: '13px',
                color: themeColors.hint,
                marginBottom: '12px',
                lineHeight: '1.4',
                fontWeight: '300'
              }}>
                {category.description}
              </div>
              
              <div style={{
                fontSize: '12px',
                color: themeColors.hint,
                fontWeight: '300',
                letterSpacing: '1px',
                textTransform: 'uppercase'
              }}>
                {category.count} позиций
              </div>
            </button>
          ))}
        </div>

        {filteredCategories.length === 0 && searchQuery && (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            color: themeColors.hint
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              border: `1px solid ${isDarkMode ? '#2B2B2B' : '#E0E0E0'}`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px auto'
            }}>
              <InterfaceIcons.Search size={32} color={themeColors.hint} />
            </div>
            <div style={{
              fontSize: '18px',
              fontWeight: '300',
              marginBottom: '12px',
              color: themeColors.text,
              letterSpacing: '-0.5px'
            }}>
              Не найдено
            </div>
            <div style={{
              fontSize: '14px',
              fontWeight: '300',
              lineHeight: '1.5'
            }}>
              Измените запрос или выберите<br />
              из доступных категорий
            </div>
          </div>
        )}

        {/* Minimal Stats */}
        {!searchQuery && (
          <div style={{
            marginTop: '80px',
            padding: '32px 0',
            borderTop: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`,
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '14px',
              color: themeColors.hint,
              fontWeight: '300',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}>
              Всего категорий: {categories.length}
            </div>
            <div style={{
              fontSize: '13px',
              color: themeColors.hint,
              fontWeight: '300',
              marginTop: '8px'
            }}>
              Позиций в меню: {categories.reduce((sum, cat) => sum + cat.count, 0)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryV3;