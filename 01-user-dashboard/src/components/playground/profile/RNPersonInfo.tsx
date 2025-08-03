'use client';

import React from 'react';
import { InterfaceIcons } from '../icons';
import { useTelegram } from '../TelegramProvider';

export interface PersonInfo {
  name: string;
  email: string;
  avatar?: string;
}

export interface RNPersonInfoProps {
  person: PersonInfo;
  onEditPress?: () => void;
  backgroundColor?: string;
  borderRadius?: number;
  shadowColor?: string;
  topOffset?: number;
}

const RNPersonInfo: React.FC<RNPersonInfoProps> = ({
  person,
  onEditPress,
  backgroundColor,
  borderRadius = 20,
  shadowColor,
  topOffset = -40
}) => {
  const { themeColors, isDarkMode, webApp, user } = useTelegram();
  
  // Используем Telegram цвета если не переданы
  const finalBackgroundColor = backgroundColor || themeColors.background;
  const finalShadowColor = shadowColor || (isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)');
  
  // Используем данные пользователя Telegram если доступны
  const displayName = user ? `${user.first_name}${user.last_name ? ' ' + user.last_name : ''}` : person.name;
  const displayEmail = user?.username ? `@${user.username}` : person.email;
  
  const handleEditClick = () => {
    webApp?.HapticFeedback?.selectionChanged();
    if (onEditPress) {
      onEditPress();
    }
  };

  return (
    <div
      style={{
        padding: '0 16px',
        marginTop: `${topOffset}px`,
        width: '100%'
      }}
    >
      <div
        style={{
          width: '100%',
          filter: `drop-shadow(0px 4px 15px ${finalShadowColor})`,
          fontFamily: '"Roboto", system-ui, sans-serif'
        }}
      >
        <button
          onClick={handleEditClick}
          style={{
            width: '100%',
            height: '100px',
            backgroundColor: finalBackgroundColor,
            borderRadius: `${borderRadius}px`,
            padding: '16px',
            border: isDarkMode ? `1px solid ${themeColors.hint}40` : 'none',
            outline: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            position: 'relative' as const,
            transition: 'all 0.2s ease',
            fontFamily: '"Roboto", system-ui, sans-serif',
            boxShadow: isDarkMode ? 'none' : '0 2px 8px rgba(0,0,0,0.08)'
          }}
          className="rn-person-info"
        >
          {/* Avatar */}
          <div
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '35px',
              marginRight: '16px',
              backgroundImage: person.avatar ? `url(${person.avatar})` : 'linear-gradient(135deg, #E9ECEF 0%, #DEE2E6 100%)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}
          >
            {!person.avatar && (
              <InterfaceIcons.Camera size={28} color={themeColors.hint} />
            )}
          </div>

          {/* Person Details */}
          <div style={{ flex: 1, textAlign: 'left' as const }}>
            <h4
              style={{
                fontSize: '18px', // Telegram-подходящий размер
                fontWeight: '600',
                color: themeColors.text,
                lineHeight: '24px',
                margin: '0 0 4px 0',
                fontFamily: '"Roboto", system-ui, sans-serif'
              }}
            >
              {displayName}
            </h4>
            <p
              style={{
                fontSize: '14px',
                fontWeight: '400',
                color: themeColors.hint,
                lineHeight: '20px',
                margin: 0,
                fontFamily: '"Roboto", system-ui, sans-serif'
              }}
            >
              {displayEmail}
            </p>
          </div>

          {/* Edit Icon */}
          <div
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px'
            }}
          >
            <InterfaceIcons.Check size={20} color={themeColors.primary} />
          </div>
        </button>
      </div>
      
      <style jsx>{`
        .rn-person-info:hover {
          transform: translateY(-2px) !important;
          filter: drop-shadow(0px 8px 24px rgba(6, 38, 100, 0.12)) !important;
        }
        .rn-person-info:active {
          transform: translateY(0px) !important;
        }
      `}</style>
    </div>
  );
};

export default RNPersonInfo;