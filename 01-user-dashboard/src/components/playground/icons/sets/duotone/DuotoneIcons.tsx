import React from 'react';

interface IconProps {
  size?: number;
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
}

// DUOTONE ICONS SET - Двухцветные иконки
export const DuotoneIcons = {
  Home: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M3 9.5L12 2L21 9.5V21.5H15.5V15.5H8.5V21.5H3V9.5Z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M3 9.5L12 2L21 9.5V21.5H15.5V15.5H8.5V21.5H3V9.5Z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Search: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="11" cy="11" r="8" fill={secondaryColor} fillOpacity="0.3"/>
      <circle cx="11" cy="11" r="8" stroke={primaryColor} strokeWidth={1.5}/>
      <path d="m21 21-4.35-4.35" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Heart: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  User: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="7" r="4" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="7" r="4" stroke={primaryColor} strokeWidth={1.5}/>
    </svg>
  ),

  ShoppingBag: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 6h18" stroke={primaryColor} strokeWidth={1.5}/>
      <path d="M16 10a4 4 0 0 1-8 0" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Phone: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Mail: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="m22 6-10 7L2 6" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  MapPin: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="10" r="3" stroke={primaryColor} strokeWidth={1.5}/>
    </svg>
  ),

  Calendar: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" fill={secondaryColor} fillOpacity="0.3"/>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke={primaryColor} strokeWidth={1.5}/>
      <path d="M16 2v4M8 2v4M3 10h18" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Star: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Settings: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="3" fill={secondaryColor} fillOpacity="0.3"/>
      <circle cx="12" cy="12" r="3" stroke={primaryColor} strokeWidth={1.5}/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Bell: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Camera: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="13" r="4" stroke={primaryColor} strokeWidth={1.5}/>
    </svg>
  ),

  Gift: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="8" width="18" height="4" rx="1" fill={secondaryColor} fillOpacity="0.3"/>
      <rect x="3" y="8" width="18" height="4" rx="1" stroke={primaryColor} strokeWidth={1.5}/>
      <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8.8 0 0 1 12 8a4.8 8.8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Coffee: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 1v3M10 1v3M14 1v3" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Bookmark: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Download: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 10l5 5 5-5" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 15V3" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Archive: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2" y="3" width="20" height="5" rx="1" fill={secondaryColor} fillOpacity="0.3"/>
      <rect x="2" y="3" width="20" height="5" rx="1" stroke={primaryColor} strokeWidth={1.5}/>
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 12h4" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Folder: ({ size = 24, primaryColor = 'currentColor', secondaryColor = 'currentColor', className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill={secondaryColor} fillOpacity="0.3"/>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" stroke={primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
};

export const DuotoneIconsList = Object.keys(DuotoneIcons) as Array<keyof typeof DuotoneIcons>;