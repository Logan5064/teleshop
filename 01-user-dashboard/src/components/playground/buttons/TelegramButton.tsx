'use client';

import React from 'react';
import { useTelegram } from '../TelegramProvider';

export interface TelegramButtonProps {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  useMainButton?: boolean;
  hapticFeedback?: 'light' | 'medium' | 'heavy' | 'selection';
  containerStyle?: React.CSSProperties;
  textStyle?: React.CSSProperties;
}

const TelegramButton: React.FC<TelegramButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  useMainButton = false,
  hapticFeedback = 'light',
  containerStyle,
  textStyle
}) => {
  const { themeColors, webApp } = useTelegram();

  // Если используем MainButton Telegram
  React.useEffect(() => {
    if (useMainButton && webApp?.MainButton) {
      webApp.MainButton.setText(title);
      webApp.MainButton.show();
      
      const handleMainButtonClick = () => {
        if (hapticFeedback) {
          webApp.HapticFeedback?.impactOccurred(hapticFeedback);
        }
        if (onPress) {
          onPress();
        }
      };

      webApp.MainButton.onClick(handleMainButtonClick);

      // Cleanup
      return () => {
        webApp.MainButton.offClick(handleMainButtonClick);
        webApp.MainButton.hide();
      };
    }
  }, [useMainButton, title, onPress, webApp, hapticFeedback]);

  // Если используем MainButton, не рендерим обычную кнопку
  if (useMainButton) {
    return null;
  }

  // Базовые стили адаптированные под Telegram
  const getBaseStyles = () => {
    const baseHeight = size === 'small' ? 40 : size === 'large' ? 60 : 50;
    const baseFontSize = size === 'small' ? 12 : size === 'large' ? 16 : 14;
    const basePadding = size === 'small' ? '0 16px' : size === 'large' ? '0 32px' : '0 24px';

    return {
      height: baseHeight,
      borderRadius: baseHeight / 2,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      cursor: disabled ? 'not-allowed' : 'pointer',
      border: 'none',
      outline: 'none',
      display: 'flex',
      padding: basePadding,
      fontSize: baseFontSize,
      fontWeight: '500',
      textTransform: 'none' as const, // Telegram не использует uppercase
      transition: 'all 0.2s ease',
      opacity: disabled ? 0.6 : 1,
      fontFamily: '"Roboto", system-ui, sans-serif' // Telegram font
    };
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: themeColors.primary,
          color: themeColors.primaryText,
          boxShadow: `0 2px 8px ${themeColors.primary}40`
        };
      case 'secondary':
        return {
          backgroundColor: themeColors.secondaryBackground,
          color: themeColors.text,
          border: `1px solid ${themeColors.hint}40`
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: themeColors.primary,
          border: `2px solid ${themeColors.primary}`
        };
      case 'text':
        return {
          backgroundColor: 'transparent',  
          color: themeColors.link,
          border: 'none'
        };
      default:
        return {};
    }
  };

  const handleClick = () => {
    if (!disabled) {
      // Telegram Haptic Feedback
      if (hapticFeedback && webApp?.HapticFeedback) {
        if (hapticFeedback === 'selection') {
          webApp.HapticFeedback.selectionChanged();
        } else {
          webApp.HapticFeedback.impactOccurred(hapticFeedback);
        }
      }
      
      if (onPress) {
        onPress();
      }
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
      className="telegram-button"
    >
      <span style={textStyle}>
        {title}
      </span>
    </button>
  );
};

export default TelegramButton;