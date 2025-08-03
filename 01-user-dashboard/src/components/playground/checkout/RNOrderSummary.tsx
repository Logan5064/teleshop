'use client';

import React from 'react';

export interface OrderSummaryItem {
  label: string;
  value: string;
  isTotal?: boolean;
}

export interface RNOrderSummaryProps {
  items: OrderSummaryItem[];
  backgroundColor?: string;
  borderRadius?: number;
  padding?: number;
  marginTop?: number;
  labelColor?: string;
  valueColor?: string;
  totalColor?: string;
  borderColor?: string;
}

const RNOrderSummary: React.FC<RNOrderSummaryProps> = ({
  items,
  backgroundColor = '#FFFFFF',
  borderRadius = 20,
  padding = 20,
  marginTop = 20,
  labelColor = '#7D849A', // COLORS.gray
  valueColor = '#000000',
  totalColor = '#00824B', // COLORS.green
  borderColor = '#E2E2E2'
}) => {
  return (
    <div
      style={{
        backgroundColor: backgroundColor,
        borderRadius: `${borderRadius}px`,
        padding: `${padding}px`,
        marginTop: `${marginTop}px`,
        border: `1px solid ${borderColor}`,
        fontFamily: '"Lato", system-ui, sans-serif'
      }}
    >
      {items.map((item, index) => (
        <div key={index}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: index === items.length - 1 ? '0px' : '12px'
            }}
          >
            <span
              style={{
                fontSize: item.isTotal ? '18px' : '16px',
                fontWeight: item.isTotal ? '700' : '400',
                color: item.isTotal ? valueColor : labelColor,
                fontFamily: '"Lato", system-ui, sans-serif'
              }}
            >
              {item.label}
            </span>
            <span
              style={{
                fontSize: item.isTotal ? '18px' : '16px',
                fontWeight: item.isTotal ? '700' : '400',
                color: item.isTotal ? totalColor : valueColor,
                fontFamily: '"Lato", system-ui, sans-serif'
              }}
            >
              {item.value}
            </span>
          </div>
          
          {/* Divider before total */}
          {item.isTotal && index > 0 && (
            <div
              style={{
                width: '100%',
                height: '1px',
                backgroundColor: borderColor,
                margin: '12px 0'
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default RNOrderSummary;