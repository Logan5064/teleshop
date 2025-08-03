'use client';

import React, { useState } from 'react';
import { FoodIcons } from '../icons';

export interface CategoryItem {
  id: string;
  title: string;
  icon: React.ReactNode;
}

export interface RNHorizontalCategoriesProps {
  categories: CategoryItem[];
  selectedId?: string;
  onCategorySelect?: (categoryId: string) => void;
  primaryColor?: string;
  backgroundColor?: string;
}

const RNHorizontalCategories: React.FC<RNHorizontalCategoriesProps> = ({
  categories,
  selectedId,
  onCategorySelect,
  primaryColor = '#00824B', // COLORS.green из RN шаблона
  backgroundColor = '#FFFFFF'
}) => {
  const [activeCategory, setActiveCategory] = useState(selectedId || categories[0]?.id);

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (onCategorySelect) {
      onCategorySelect(categoryId);
    }
  };

  return (
    <div 
      style={{
        padding: '0 16px 15px 16px',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          display: 'flex',
          overflowX: 'auto',
          gap: '10px',
          scrollbarWidth: 'none', // Firefox
          msOverflowStyle: 'none', // IE
          WebkitScrollbarWidth: 'none' // Safari/Chrome
        }}
        className="rn-categories-scroll"
      >
        {categories.map((category) => (
          <div key={category.id} style={{ minWidth: '73px' }}>
            {/* Shadow wrapper */}
            <div
              style={{
                filter: 'drop-shadow(0px 2px 8px rgba(6, 38, 100, 0.08))',
                marginBottom: '8px'
              }}
            >
              <button
                onClick={() => handleCategoryClick(category.id)}
                style={{
                  width: '73px',
                  height: '73px',
                  backgroundColor: backgroundColor,
                  borderRadius: '20px',
                  border: 'none',
                  outline: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  transition: 'all 0.2s ease',
                  transform: activeCategory === category.id ? 'scale(1.02)' : 'scale(1)',
                  boxShadow: activeCategory === category.id 
                    ? `0 4px 12px ${primaryColor}20` 
                    : '0 2px 8px rgba(6, 38, 100, 0.08)'
                }}
                className="rn-category-button"
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  {/* Клон иконки с цветом в зависимости от активности */}
                  {React.isValidElement(category.icon) 
                    ? React.cloneElement(category.icon as React.ReactElement<any>, {
                        size: 36,
                        color: activeCategory === category.id ? primaryColor : '#374151'
                      })
                    : category.icon
                  }
                </div>
              </button>
            </div>
            
            {/* Подпись */}
            <div
              style={{
                textAlign: 'center' as const,
                fontSize: '14px',
                lineHeight: '21px', // 14 * 1.5
                color: activeCategory === category.id ? primaryColor : '#7D849A', // COLORS.gray
                fontFamily: '"Lato", system-ui, sans-serif',
                fontWeight: '400',
                textTransform: 'capitalize' as const,
                transition: 'color 0.2s ease'
              }}
            >
              {category.title}
            </div>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        .rn-categories-scroll::-webkit-scrollbar {
          display: none;
        }
        .rn-category-button:hover {
          transform: scale(1.02) !important;
        }
        .rn-category-button:active {
          transform: scale(0.98) !important;
        }
      `}</style>
    </div>
  );
};

export default RNHorizontalCategories;