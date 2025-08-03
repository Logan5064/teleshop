'use client';

import React from 'react';
import { useTelegram } from '../TelegramProvider';

export interface RNProfileHeaderProps {
  title?: string;
  backgroundImage?: string;
  height?: number;
  titleColor?: string;
  overlayColor?: string;
  borderRadius?: number;
}

const RNProfileHeader: React.FC<RNProfileHeaderProps> = ({
  title = "Мой профиль",
  backgroundImage = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop",
  height = 180,
  titleColor,
  overlayColor,
  borderRadius = 20
}) => {
  const { themeColors, isDarkMode, user } = useTelegram();
  
  // Используем Telegram цвета если не переданы
  const finalTitleColor = titleColor || themeColors.primaryText;
  const finalOverlayColor = overlayColor || (isDarkMode ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)');
  
  // Используем данные пользователя Telegram если доступны
  const displayTitle = user ? `${user.first_name}${user.last_name ? ' ' + user.last_name : ''}` : title;
  return (
    <div
      style={{
        height: `${height}px`,
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomLeftRadius: `${borderRadius}px`,
        borderBottomRightRadius: `${borderRadius}px`,
        position: 'relative' as const,
        overflow: 'hidden',
        fontFamily: '"Roboto", system-ui, sans-serif'
      }}
      className="rn-profile-header"
    >
      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: finalOverlayColor,
          borderBottomLeftRadius: `${borderRadius}px`,
          borderBottomRightRadius: `${borderRadius}px`
        }}
      />
      
      {/* Title */}
      <h1
        style={{
          color: finalTitleColor,
          fontSize: '28px', // Telegram-подходящий размер
          fontWeight: '700',
          margin: 0,
          position: 'relative',
          zIndex: 1,
          textAlign: 'center' as const,
          fontFamily: '"Roboto", system-ui, sans-serif',
          textShadow: '0 2px 8px rgba(0,0,0,0.6)'
        }}
      >
        {displayTitle}
      </h1>
    </div>
  );
};

export default RNProfileHeader;