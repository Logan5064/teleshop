'use client';

import React from 'react';
import { InterfaceIcons } from '../icons';
import { useTelegram } from '../TelegramProvider';

export interface RNProfileCategoryProps {
  icon: React.ReactNode;
  title: string;
  onPress?: () => void;
  showBorder?: boolean;
  iconColor?: string;
  textColor?: string;
  borderColor?: string;
  isLast?: boolean;
}

const RNProfileCategory: React.FC<RNProfileCategoryProps> = ({
  icon,
  title,
  onPress,
  showBorder = true,
  iconColor,
  textColor,
  borderColor,
  isLast = false
}) => {
  const { webApp } = useTelegram();
  
  const handleClick = () => {
    webApp?.HapticFeedback?.selectionChanged();  
    if (onPress) {
      onPress();
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        marginTop: '20px',
        padding: 0,
        border: 'none',
        outline: 'none',
        cursor: 'pointer',
        backgroundColor: 'transparent',
        textAlign: 'left' as const,
        transition: 'opacity 0.2s ease',
        fontFamily: '"Roboto", system-ui, sans-serif'
      }}
      className="rn-profile-category"
    >
      {/* Icon */}
      <div style={{ marginRight: '16px', display: 'flex', alignItems: 'center' }}>
        {React.isValidElement(icon) 
          ? React.cloneElement(icon as React.ReactElement<any>, {
              size: 24,
              color: iconColor
            })
          : icon
        }
      </div>

      {/* Content */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          borderBottom: showBorder && !isLast ? `1px solid ${borderColor}` : 'none',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '20px',
          flex: 1
        }}
      >
        <span
          style={{
            fontFamily: '"Roboto", system-ui, sans-serif',
            fontSize: '16px',
            lineHeight: '24px', // 16 * 1.5
            fontWeight: '600', // bold in RN
            color: textColor
          }}
        >
          {title}
        </span>
        
        {/* Arrow */}
        <InterfaceIcons.Arrow size={20} color={iconColor} />
      </div>
      
      <style jsx>{`
        .rn-profile-category:hover {
          opacity: 0.7 !important;
        }
        .rn-profile-category:active {
          opacity: 0.5 !important;
        }
      `}</style>
    </button>
  );
};

export default RNProfileCategory;