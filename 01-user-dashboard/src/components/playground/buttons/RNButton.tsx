'use client';

import React from 'react';

export interface RNButtonProps {
  title: string;
  containerStyle?: React.CSSProperties;
  textStyle?: React.CSSProperties;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

const RNButton: React.FC<RNButtonProps> = ({
  title,
  containerStyle,
  textStyle,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false
}) => {
  // Базовые стили из RN шаблона
  const getBaseStyles = () => {
    const baseHeight = size === 'small' ? 40 : size === 'large' ? 60 : 50;
    const baseFontSize = size === 'small' ? 12 : size === 'large' ? 16 : 14;
    const basePadding = size === 'small' ? '0 16px' : size === 'large' ? '0 32px' : '0 24px';

    return {
      height: baseHeight,
      borderRadius: baseHeight / 2, // Полностью скругленные углы как в RN
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      cursor: disabled ? 'not-allowed' : 'pointer',
      border: 'none',
      outline: 'none',
      display: 'flex',
      padding: basePadding,
      fontSize: baseFontSize,
      fontWeight: '400',
      textTransform: 'uppercase' as const,
      transition: 'all 0.2s ease',
      opacity: disabled ? 0.6 : 1,
      fontFamily: '"Lato", system-ui, sans-serif'
    };
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: '#00824B', // COLORS.green из RN шаблона
          color: '#FFFFFF',
          boxShadow: '0 2px 8px rgba(0, 130, 75, 0.2)'
        };
      case 'secondary':
        return {
          backgroundColor: '#F3F7FF', // COLORS.lightBlue
          color: '#00824B',
          border: '1px solid #E2E2E2'
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: '#00824B',
          border: '2px solid #00824B'
        };
      case 'text':
        return {
          backgroundColor: 'transparent',  
          color: '#00824B',
          border: 'none'
        };
      default:
        return {};
    }
  };

  const handleClick = () => {
    if (!disabled && onPress) {
      onPress();
    }
  };

  return (
    <button
      style={{
        ...getBaseStyles(),
        ...getVariantStyles(),
        ...containerStyle
      }}
      onClick={handleClick}
      disabled={disabled}
      className="rn-button"
    >
      <span style={textStyle}>
        {title}
      </span>
    </button>
  );
};

export default RNButton;