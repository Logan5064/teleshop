'use client';

import React from 'react';

export interface IconProps {
  size?: number;
  color?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

const InterfaceIcons = {
  Basket: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z"
        fill={color}
      />
      <path d="M9 8V17H11V8H9ZM13 8V17H15V8H13Z" fill={color}/>
    </svg>
  ),

  Search: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3S3 5.91 3 9.5S5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14Z"
        fill={color}
      />
    </svg>
  ),

  Filter: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M10 18H14V16H10V18ZM3 6V8H21V6H3ZM6 13H18V11H6V13Z"
        fill={color}
      />
    </svg>
  ),

  Clock: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12S7.59 4 12 4S20 7.59 20 12S16.41 20 12 20Z"
        fill={color}
      />
      <path d="M12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z" fill={color}/>
    </svg>
  ),

  Truck: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M20 8H17V4H3C1.9 4 1 4.9 1 6V17H3C3 18.66 4.34 20 6 20S9 18.66 9 17H15C15 18.66 16.34 20 18 20S21 18.66 21 17H23V12L20 8ZM6 18.5C5.17 18.5 4.5 17.83 4.5 17S5.17 15.5 6 15.5S7.5 16.17 7.5 17S6.83 18.5 6 18.5ZM19 10V17H17.5C17.5 16.17 16.83 15.5 16 15.5H10.5C10.5 16.17 9.83 17 9 17H3V6H15V10H19ZM18 18.5C17.17 18.5 16.5 17.83 16.5 17S17.17 15.5 18 15.5S19.5 16.17 19.5 17S18.83 18.5 18 18.5Z"
        fill={color}
      />
    </svg>
  ),

  MapPin: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22S19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9S10.62 6.5 12 6.5S14.5 7.62 14.5 9S13.38 11.5 12 11.5Z"
        fill={color}
      />
    </svg>
  ),

  Star: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"
        fill={color}
      />
    </svg>
  ),

  Phone: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"
        fill={color}
      />
    </svg>
  ),

  Mail: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"
        fill={color}
      />
    </svg>
  ),

  Info: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM13 17H11V11H13V17ZM13 9H11V7H13V9Z"
        fill={color}
      />
    </svg>
  ),

  Check: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z"
        fill={color}
      />
    </svg>
  ),

  Cross: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
        fill={color}
      />
    </svg>
  ),

  Plus: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z"
        fill={color}
      />
    </svg>
  ),

  Minus: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M19 13H5V11H19V13Z"
        fill={color}
      />
    </svg>
  ),

  Arrow: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
        fill={color}
      />
    </svg>
  ),

  ViewAll: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M3 13H11V3H3V13ZM3 21H11V15H3V21ZM13 21H21V11H13V21ZM13 3V9H21V3H13Z"
        fill={color}
      />
    </svg>
  ),

  Clipboard: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M19 3H14.82C14.4 1.84 13.3 1 12 1S9.6 1.84 9.18 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM12 3C12.55 3 13 3.45 13 4S12.55 5 12 5S11 4.55 11 4S11.45 3 12 3ZM19 19H5V5H7V7H17V5H19V19Z"
        fill={color}
      />
    </svg>
  ),

  Camera: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 15C13.66 15 15 13.66 15 12S13.66 9 12 9S9 10.34 9 12S10.34 15 12 15ZM9 2L7.17 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4H16.83L15 2H9ZM20 18H4V6H8.05L9.88 4H14.12L15.95 6H20V18Z"
        fill={color}
      />
    </svg>
  ),

  Gift: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M20 6H17.82C17.93 5.69 18 5.35 18 5C18 3.34 16.66 2 15 2C13.95 2 13.04 2.54 12.5 3.35C11.96 2.54 11.05 2 10 2C8.34 2 7 3.34 7 5C7 5.35 7.07 5.69 7.18 6H4C2.9 6 2 6.9 2 8V10C2 10.55 2.45 11 3 11H4V19C4 20.1 4.9 21 6 21H18C19.1 21 20 20.1 20 19V11H21C21.55 11 22 10.55 22 10V8C22 6.9 21.1 6 20 6ZM15 4C15.55 4 16 4.45 16 5S15.55 6 15 6H13.5C13.5 4.9 14.4 4 15 4ZM10 4C10.6 4 11 4.4 11 5C11 5.6 10.6 6 10 6H9C8.45 6 8 5.55 8 5S8.45 4 9 4H10ZM18 19H6V11H11V13H13V11H18V19ZM4 8V10H11V8H4ZM20 10V8H13V10H20Z"
        fill={color}
      />
    </svg>
  ),

  FreeDelivery: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M20 8H17V4H3C1.9 4 1 4.9 1 6V17H3C3 18.66 4.34 20 6 20S9 18.66 9 17H15C15 18.66 16.34 20 18 20S21 18.66 21 17H23V12L20 8ZM6 18.5C5.17 18.5 4.5 17.83 4.5 17S5.17 15.5 6 15.5S7.5 16.17 7.5 17S6.83 18.5 6 18.5ZM19 10V17H17.5C17.5 16.17 16.83 15.5 16 15.5H10.5C10.5 16.17 9.83 17 9 17H3V6H15V10H19ZM18 18.5C17.17 18.5 16.5 17.83 16.5 17S17.17 15.5 18 15.5S19.5 16.17 19.5 17S18.83 18.5 18 18.5Z"
        fill="#2ED573"
      />
      <circle cx="20" cy="4" r="4" fill="#FF4757"/>
      <path d="M18 2H22V6H18V2Z" fill="#FF4757"/>
      <path d="M19 1V3M21 1V3" stroke="#FFF" strokeWidth="1"/>
    </svg>
  ),

  Home: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M10 20V14H14V20H19V12H22L12 3L2 12H5V20H10Z"
        fill={color}
      />
    </svg>
  ),

  User: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"
        fill={color}
      />
    </svg>
  )
};

// Экспорт списка всех иконок для отображения в UI
export const InterfaceIconsList = [
  { name: 'Basket', component: InterfaceIcons.Basket, category: 'Shopping' },
  { name: 'Search', component: InterfaceIcons.Search, category: 'Navigation' },
  { name: 'Filter', component: InterfaceIcons.Filter, category: 'Navigation' },
  { name: 'Clock', component: InterfaceIcons.Clock, category: 'Time' },
  { name: 'Truck', component: InterfaceIcons.Truck, category: 'Delivery' },
  { name: 'MapPin', component: InterfaceIcons.MapPin, category: 'Location' },
  { name: 'Star', component: InterfaceIcons.Star, category: 'Rating' },
  { name: 'Phone', component: InterfaceIcons.Phone, category: 'Contact' },
  { name: 'Mail', component: InterfaceIcons.Mail, category: 'Contact' },
  { name: 'Info', component: InterfaceIcons.Info, category: 'System' },
  { name: 'Check', component: InterfaceIcons.Check, category: 'System' },
  { name: 'Cross', component: InterfaceIcons.Cross, category: 'System' },
  { name: 'Plus', component: InterfaceIcons.Plus, category: 'Actions' },
  { name: 'Minus', component: InterfaceIcons.Minus, category: 'Actions' },
  { name: 'Arrow', component: InterfaceIcons.Arrow, category: 'Navigation' },
  { name: 'ViewAll', component: InterfaceIcons.ViewAll, category: 'Navigation' },
  { name: 'Clipboard', component: InterfaceIcons.Clipboard, category: 'Office' },
  { name: 'Camera', component: InterfaceIcons.Camera, category: 'Media' },
  { name: 'Gift', component: InterfaceIcons.Gift, category: 'Shopping' },
  { name: 'FreeDelivery', component: InterfaceIcons.FreeDelivery, category: 'Delivery' },
  { name: 'Home', component: InterfaceIcons.Home, category: 'Navigation' },
  { name: 'User', component: InterfaceIcons.User, category: 'User' }
];

export default InterfaceIcons;