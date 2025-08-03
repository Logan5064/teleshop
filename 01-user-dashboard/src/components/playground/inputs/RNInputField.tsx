'use client';

import React, { useState } from 'react';

export interface RNInputFieldProps {
  placeholder?: string;
  containerStyle?: React.CSSProperties;
  title?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  value?: string;
  onChange?: (value: string) => void;
  icon?: React.ReactNode;
  disabled?: boolean;
  error?: string;
}

const RNInputField: React.FC<RNInputFieldProps> = ({
  placeholder,
  containerStyle,
  title,
  type = 'text',
  value,
  onChange,
  icon,
  disabled = false,
  error
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div
      style={{
        width: '100%',
        minHeight: 53,
        ...containerStyle
      }}
    >
      {title && (
        <label
          style={{
            display: 'block',
            marginBottom: 2,
            textTransform: 'uppercase',
            color: error ? '#FD5252' : '#7D849A', // COLORS.carrot : COLORS.gray
            fontSize: 12,
            lineHeight: '12px',
            fontWeight: '600',
            fontFamily: '"Lato", system-ui, sans-serif'
          }}
        >
          {title}
        </label>
      )}
      
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${error ? '#FD5252' : isFocused ? '#00824B' : '#E2E2E2'}`,
          transition: 'border-color 0.2s ease',
          paddingBottom: 4
        }}
      >
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          style={{
            flex: 1,
            paddingRight: icon ? 15 : 0,
            paddingVertical: 4,
            fontSize: 16,
            fontFamily: '"Lato", system-ui, sans-serif',
            border: 'none',
            outline: 'none',
            backgroundColor: 'transparent',
            color: disabled ? '#7D849A' : '#000000',
            cursor: disabled ? 'not-allowed' : 'text'
          }}
          className="rn-input-field"
        />
        {icon && (
          <div style={{ marginLeft: 8 }}>
            {icon}
          </div>
        )}
      </div>
      
      {error && (
        <div
          style={{
            marginTop: 4,
            color: '#FD5252', // COLORS.carrot
            fontSize: 12,
            fontFamily: '"Lato", system-ui, sans-serif'
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
};

export default RNInputField;