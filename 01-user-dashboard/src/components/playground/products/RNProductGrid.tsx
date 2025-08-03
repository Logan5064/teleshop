'use client';

import React from 'react';
import RNProductCard, { ProductItem } from './RNProductCard';

export interface RNProductGridProps {
  products: ProductItem[];
  onProductClick?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  onRemoveFromCart?: (productId: string) => void;
  columns?: number;
  gap?: number;
  containerWidth?: number;
  showWeight?: boolean;
  showDiscount?: boolean;
  primaryColor?: string;
  backgroundColor?: string;
}

const RNProductGrid: React.FC<RNProductGridProps> = ({
  products,
  onProductClick,
  onAddToCart,
  onRemoveFromCart,
  columns = 2,
  gap = 16,
  containerWidth = 400,
  showWeight = true,
  showDiscount = true,
  primaryColor = '#00824B',
  backgroundColor = '#FFFFFF'
}) => {
  // Вычисляем ширину карточки на основе контейнера и количества колонок
  // Формула из RN: (SIZES.width - paddingHorizontal) * percentage
  const cardWidth = Math.floor((containerWidth - (gap * (columns + 1))) / columns);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: `${gap}px`,
        padding: `0 ${gap}px`,
        marginTop: '20px'
      }}
    >
      {products.map((product, index) => (
        <div
          key={product.id}
          style={{
            flexBasis: `calc(${100 / columns}% - ${gap * (columns - 1) / columns}px)`,
            maxWidth: `${cardWidth}px`
          }}
        >
          <RNProductCard
            product={product}
            onProductClick={onProductClick}
            onAddToCart={onAddToCart}
            onRemoveFromCart={onRemoveFromCart}
            cardWidth={cardWidth}
            showWeight={showWeight}
            showDiscount={showDiscount}
            primaryColor={primaryColor}
            backgroundColor={backgroundColor}
          />
        </div>
      ))}
    </div>
  );
};

export default RNProductGrid;