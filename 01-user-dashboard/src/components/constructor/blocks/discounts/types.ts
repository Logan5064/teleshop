import React from 'react';

/**
 * 💰 DISCOUNT TYPES - типы для дисконт блоков (портировано из Flutter)
 */

export interface DiscountData {
  title: string;
  discount: string;
  description: string;
  primaryColor?: string;
  secondaryColor?: string;
  onTap?: () => void;
}

export interface DiscountProps {
  data: DiscountData;
  className?: string;
  style?: React.CSSProperties;
}

// Типы скидок из Flutter enum DiscountType
export enum DiscountType {
  PERCENTAGE_BANNER = 'percentage-banner',
  LIMITED_OFFER = 'limited-offer', 
  SEASONAL_SALE = 'seasonal-sale',
  FREE_SHIPPING = 'free-shipping',
  BUNDLE_OFFER = 'bundle-offer',
  MEMBER_DISCOUNT = 'member-discount'
} 