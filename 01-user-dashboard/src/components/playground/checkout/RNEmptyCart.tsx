'use client';

import React from 'react';
import { InterfaceIcons } from '../icons';

export interface RNEmptyCartProps {
  title?: string;
  subtitle?: string;
  titleColor?: string;
  subtitleColor?: string;
  iconSize?: number;
  iconColor?: string;
  onActionPress?: () => void;
  actionText?: string;
  showAction?: boolean;
}

const RNEmptyCart: React.FC<RNEmptyCartProps> = ({
  title = "Your cart is empty!",
  subtitle = "Please find the restaurant and choose your favorite food.",
  titleColor = "#000000",
  subtitleColor = "#7D849A", // COLORS.gray
  iconSize = 120,
  iconColor = "#E9ECEF",
  onActionPress,
  actionText = "Browse Restaurants",
  showAction = true
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 20px',
        textAlign: 'center' as const,
        minHeight: '400px',
        fontFamily: '"Lato", system-ui, sans-serif'
      }}
    >
      {/* Empty Cart Icon */}
      <div
        style={{
          marginBottom: '40px',
          opacity: 0.6
        }}
      >
        <InterfaceIcons.Basket size={iconSize} color={iconColor} />
      </div>

      {/* Title */}
      <h2
        style={{
          fontSize: '40px', // FONTS.H1
          fontWeight: '600',
          color: titleColor,
          lineHeight: '40px', // 40 * 1
          marginBottom: '10px',
          margin: '0 0 10px 0',
          fontFamily: '"Lato", system-ui, sans-serif'
        }}
      >
        {title}
      </h2>

      {/* Subtitle */}
      <p
        style={{
          fontSize: '16px',
          fontWeight: '400',
          color: subtitleColor,
          lineHeight: '24px', // 16 * 1.5
          margin: '0 0 30px 0',
          maxWidth: '300px',
          fontFamily: '"Lato", system-ui, sans-serif'
        }}
      >
        {subtitle}
      </p>

      {/* Action Button */}
      {showAction && (
        <button
          onClick={onActionPress}
          style={{
            backgroundColor: '#00824B', // COLORS.green
            color: '#FFFFFF',
            border: 'none',
            outline: 'none',
            borderRadius: '25px',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: '600',
            textTransform: 'uppercase' as const,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            fontFamily: '"Lato", system-ui, sans-serif',
            boxShadow: '0 4px 12px rgba(0, 130, 75, 0.3)'
          }}
          className="rn-empty-cart-action"
        >
          {actionText}
        </button>
      )}

      <style jsx>{`
        .rn-empty-cart-action:hover {
          background-color: #006d3f !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 16px rgba(0, 130, 75, 0.4) !important;
        }
        .rn-empty-cart-action:active {
          transform: translateY(0px) !important;
        }
      `}</style>
    </div>
  );
};

export default RNEmptyCart;