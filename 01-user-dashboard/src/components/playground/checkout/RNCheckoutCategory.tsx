'use client';

import React from 'react';
import { InterfaceIcons } from '../icons';

export interface RNCheckoutCategoryProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  mapPinIcon?: React.ReactNode;
  price?: string;
  onPress?: () => void;
  showBorder?: boolean;
  marginTop?: number;
  titleColor?: string;
  descriptionColor?: string;
  priceColor?: string;
  borderColor?: string;
}

const RNCheckoutCategory: React.FC<RNCheckoutCategoryProps> = ({
  icon,
  title,
  description,
  mapPinIcon,
  price,
  onPress,
  showBorder = true,
  marginTop = 20,
  titleColor = "#000000",
  descriptionColor = "#7D849A", // COLORS.gray
  priceColor = "#FD5252", // COLORS.carrot
  borderColor = "#E2E2E2"
}) => {
  const handleClick = () => {
    if (onPress) {
      onPress();
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        marginTop: `${marginTop}px`,
        padding: 0,
        border: 'none',
        outline: 'none',
        cursor: onPress ? 'pointer' : 'default',
        backgroundColor: 'transparent',
        textAlign: 'left' as const,
        transition: 'opacity 0.2s ease',
        fontFamily: '"Lato", system-ui, sans-serif'
      }}
      className="rn-checkout-category"
      disabled={!onPress}
    >
      {/* Icon */}
      <div
        style={{
          width: '24px',
          height: '24px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: '16px',
          flexShrink: 0
        }}
      >
        {React.isValidElement(icon) 
          ? React.cloneElement(icon as React.ReactElement<any>, {
              size: 24,
              color: descriptionColor
            })
          : icon
        }
      </div>

      {/* Content */}
      <div
        style={{
          borderBottom: showBorder ? `1px solid ${borderColor}` : 'none',
          width: '100%',
          paddingBottom: '15px',
          flex: 1
        }}
      >
        {/* Title */}
        <h4
          style={{
            fontSize: '16px',
            fontWeight: '700', // Lato_700Bold
            marginBottom: '4px',
            textTransform: 'capitalize' as const,
            lineHeight: '19.2px', // 16 * 1.2
            color: titleColor,
            margin: '0 0 4px 0',
            fontFamily: '"Lato", system-ui, sans-serif'
          }}
        >
          {title}
        </h4>

        {/* Description Row */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center'
          }}
        >
          {/* Map Pin Icon */}
          {mapPinIcon && (
            <div style={{ marginRight: '8px', display: 'flex', alignItems: 'center' }}>
              {React.isValidElement(mapPinIcon) 
                ? React.cloneElement(mapPinIcon as React.ReactElement<any>, {
                    size: 16,
                    color: descriptionColor
                  })
                : mapPinIcon
              }
            </div>
          )}

          {/* Description Text */}
          <span
            style={{
              flex: 1,
              fontSize: '14px',
              fontWeight: '400', // Lato_400Regular
              color: descriptionColor,
              paddingRight: '25px',
              lineHeight: '21px', // 14 * 1.5
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap' as const,
              fontFamily: '"Lato", system-ui, sans-serif'
            }}
          >
            {description}
          </span>

          {/* Price */}
          {price && (
            <span
              style={{
                fontSize: '16px',
                fontWeight: '400', // Lato_400Regular
                color: priceColor,
                lineHeight: '19.2px', // 16 * 1.2
                fontFamily: '"Lato", system-ui, sans-serif'
              }}
            >
              ${price}
            </span>
          )}
        </div>
      </div>

      <style jsx>{`
        .rn-checkout-category:hover:not(:disabled) {
          opacity: 0.7 !important;
        }
        .rn-checkout-category:active:not(:disabled) {
          opacity: 0.5 !important;
        }
        .rn-checkout-category:disabled {
          cursor: default;
        }
      `}</style>
    </button>
  );
};

export default RNCheckoutCategory;