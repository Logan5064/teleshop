'use client';

import React from 'react';
import { InterfaceIcons } from '../icons';

export interface ProductItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  weight?: string;
  imageUrl?: string;
  addedToCart?: boolean;
  discount?: string;
  rating?: string;
  originalPrice?: string;
}

export interface RNProductCardProps {
  product: ProductItem;
  onProductClick?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  onRemoveFromCart?: (productId: string) => void;
  cardWidth?: number;
  showWeight?: boolean;
  showDiscount?: boolean;
  primaryColor?: string;
  backgroundColor?: string;
}

const RNProductCard: React.FC<RNProductCardProps> = ({
  product,
  onProductClick,
  onAddToCart,
  onRemoveFromCart,
  cardWidth = 180, // Default width из RN шаблона (SIZES.width - 28) * 0.445
  showWeight = true,
  showDiscount = true,
  primaryColor = '#00824B', // COLORS.green
  backgroundColor = '#FFFFFF'
}) => {
  const handleCardClick = () => {
    if (onProductClick) {
      onProductClick(product.id);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.addedToCart && onRemoveFromCart) {
      onRemoveFromCart(product.id);
    } else if (!product.addedToCart && onAddToCart) {
      onAddToCart(product.id);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      style={{
        width: cardWidth,
        height: '196px',
        backgroundColor: backgroundColor,
        marginBottom: '8px',
        borderRadius: '20px',
        padding: '4px',
        paddingBottom: '15px',
        cursor: 'pointer',
        position: 'relative' as const,
        transition: 'all 0.2s ease',
        filter: 'drop-shadow(0px 2px 15px rgba(6, 38, 100, 0.08))',
        fontFamily: '"Lato", system-ui, sans-serif'
      }}
      className="rn-product-card"
    >
      {/* Product Image */}
      <div
        style={{
          width: '100%',
          height: '100px',
          borderRadius: '20px',
          marginBottom: '14px',
          backgroundImage: product.imageUrl ? `url(${product.imageUrl})` : 'linear-gradient(135deg, #F8F9FA 0%, #E9ECEF 100%)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative' as const,
          overflow: 'hidden'
        }}
      >
        {/* Discount Badge */}
        {showDiscount && product.discount && (
          <div
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              backgroundColor: '#FF4757',
              color: '#FFFFFF',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '10px',
              fontWeight: '600',
              fontFamily: '"Lato", system-ui, sans-serif'
            }}
          >
            {product.discount}
          </div>
        )}

        {/* Rating Badge */}
        {product.rating && (
          <div
            style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              backgroundColor: '#FD5252', // COLORS.carrot
              color: '#FFFFFF',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '10px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontFamily: '"Lato", system-ui, sans-serif'
            }}
          >
            <InterfaceIcons.Star size={10} color="#FFFFFF" />
            {product.rating}
          </div>
        )}

        {/* Placeholder icon if no image */}
        {!product.imageUrl && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              opacity: 0.3
            }}
          >
            <InterfaceIcons.Camera size={32} color="#6C757D" />
          </div>
        )}
      </div>

      {/* Product Details */}
      <div
        style={{
          flex: 1,
          marginHorizontal: '12px',
          position: 'relative' as const
        }}
      >
        {/* Product Name */}
        <h4
          style={{
            fontSize: '14px',
            fontWeight: '700',
            lineHeight: '18.2px', // 14 * 1.3
            color: '#000000',
            margin: '0 0 8px 0',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            fontFamily: '"Lato", system-ui, sans-serif'
          }}
          title={product.name}
        >
          {product.name}
        </h4>

        {/* Price and Weight */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <div>
            {product.originalPrice && (
              <span
                style={{
                  color: '#7D849A', // COLORS.gray
                  fontSize: '10px',
                  textDecoration: 'line-through',
                  marginRight: '4px',
                  fontFamily: '"Lato", system-ui, sans-serif'
                }}
              >
                ${product.originalPrice}
              </span>
            )}
            <span
              style={{
                color: '#7D849A', // COLORS.gray
                fontSize: '12px',
                fontWeight: '400',
                fontFamily: '"Lato", system-ui, sans-serif'
              }}
            >
              ${product.price}
            </span>
          </div>
          
          {showWeight && product.weight && (
            <span
              style={{
                color: '#7D849A',
                fontSize: '10px',
                fontWeight: '400',
                opacity: 0.7,
                fontFamily: '"Lato", system-ui, sans-serif'
              }}
            >
              {product.weight}g
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          style={{
            position: 'absolute',
            width: '36px',
            height: '36px',
            backgroundColor: product.addedToCart ? '#F3F7FF' : primaryColor, // lightBlue : green
            border: 'none',
            outline: 'none',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '20px',
            right: '-12px',
            bottom: '-10px',
            transition: 'all 0.2s ease',
            zIndex: 1
          }}
          className="rn-add-to-cart-btn"
          title={product.addedToCart ? 'Remove from cart' : 'Add to cart'}
        >
          {product.addedToCart ? (
            <InterfaceIcons.Check size={18} color={primaryColor} />
          ) : (
            <InterfaceIcons.Plus size={18} color="#FFFFFF" />
          )}
        </button>
      </div>

      <style jsx>{`
        .rn-product-card:hover {
          transform: translateY(-2px) !important;
          filter: drop-shadow(0px 8px 24px rgba(6, 38, 100, 0.12)) !important;
        }
        .rn-add-to-cart-btn:hover {
          transform: scale(1.1) !important;
        }
        .rn-add-to-cart-btn:active {
          transform: scale(0.95) !important;
        }
      `}</style>
    </div>
  );
};

export default RNProductCard;