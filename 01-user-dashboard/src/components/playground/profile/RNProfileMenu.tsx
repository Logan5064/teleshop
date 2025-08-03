'use client';

import React from 'react';
import RNProfileCategory from './RNProfileCategory';
import { useTelegram } from '../TelegramProvider';

export interface ProfileMenuItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  onPress?: () => void;
}

export interface RNProfileMenuProps {
  items: ProfileMenuItem[];
  topOffset?: number;
  showBorders?: boolean;
  iconColor?: string;
  textColor?: string;
  borderColor?: string;
}

const RNProfileMenu: React.FC<RNProfileMenuProps> = ({
  items,
  topOffset = -20,
  showBorders = true,
  iconColor,
  textColor,
  borderColor
}) => {
  const { themeColors, isDarkMode } = useTelegram();
  
  // Используем Telegram цвета если не переданы
  const finalIconColor = iconColor || themeColors.hint;
  const finalTextColor = textColor || themeColors.text;
  const finalBorderColor = borderColor || (isDarkMode ? themeColors.hint + '30' : '#E2E2E2');
  return (
    <div
      style={{
        width: '100%',
        padding: '0 16px',
        marginTop: `${topOffset}px`
      }}
    >
      {items.map((item, index) => (
        <RNProfileCategory
          key={item.id}
          icon={item.icon}
          title={item.title}
          onPress={item.onPress}
          showBorder={showBorders}
          iconColor={finalIconColor}
          textColor={finalTextColor}
          borderColor={finalBorderColor}
          isLast={index === items.length - 1}
        />
      ))}
    </div>
  );
};

export default RNProfileMenu;