'use client';

import React from 'react';

export interface IconProps {
  size?: number;
  color?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

const FoodIcons = {
  Burger: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={Math.round(size * 0.86)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 44 38"
    >
      <path
        d="M40.75 29.938H3.25a3.125 3.125 0 0 0-3.125 3.125 4.687 4.687 0 0 0 4.688 4.687h34.374a4.687 4.687 0 0 0 4.688-4.688c0-1.725-1.4-3.124-3.125-3.124Z"
        fill="#FAA01E"
      />
      <path
        d="M32.938 29.938c0 1.725-1.4 3.125-3.126 3.125H.125a4.687 4.687 0 0 0 4.688 4.687h34.374a4.687 4.687 0 0 0 4.688-4.688c0-1.725-1.4-3.124-3.125-3.124h-7.813Z"
        fill="#F5871E"
      />
      <path
        d="M40.75 22.125H3.25c-1.725 0-3.125 1.4-3.125 3.125s1.4 3.125 3.125 3.125h37.5c1.725 0 3.125-1.4 3.125-3.125s-1.4-3.125-3.125-3.125Z"
        fill="#CBAA88"
      />
      <path
        d="M4.813 26.813h34.374c0-1.725-1.4-3.126-3.125-3.126H7.938c-1.725 0-3.125 1.4-3.125 3.126Z"
        fill="#C7A572"
      />
      <path
        d="M40.75 20.563H3.25c-1.725 0-3.125 1.4-3.125 3.125v1.562c0-1.725 1.4-3.125 3.125-3.125h37.5c1.725 0 3.125 1.4 3.125 3.125v-1.562c0-1.725-1.4-3.125-3.125-3.125Z"
        fill="#E8C574"
      />
      <path
        d="M37.625 17.438c1.725 0 3.125-1.4 3.125-3.125C40.75 7.8 34.95 2 28.438 2c-3.907 0-7.344 1.913-9.5 4.844C16.78 3.913 13.344 2 9.438 2 2.925 2 -2.875 7.8-2.875 14.313c0 1.725 1.4 3.125 3.125 3.125h37.375Z"
        fill="#6AB33F"
      />
      <path
        d="M9.438 2C2.925 2 -2.875 7.8-2.875 14.313c0 1.725 1.4 3.125 3.125 3.125H22c2.156-2.931 5.593-4.844 9.5-4.844.313 0 .625.025.937.063-1.4-6.032-6.75-10.657-13.5-10.657H9.437Z"
        fill="#5E9E33"
      />
    </svg>
  ),

  Pizza: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
    >
      <path
        d="M20 40C8.954 40 0 31.046 0 20S8.954 0 20 0s20 8.954 20 20-8.954 20-20 20Z"
        fill="#FAA01E"
      />
      <path
        d="M20 36c-8.837 0-16-7.163-16-16S11.163 4 20 4s16 7.163 16 16-7.163 16-16 16Z"
        fill="#F5871E"
      />
      <circle cx="15" cy="15" r="2.5" fill="#FF4757"/>
      <circle cx="25" cy="20" r="2" fill="#2ED573"/>
      <circle cx="18" cy="25" r="2" fill="#FF4757"/>
      <circle cx="28" cy="12" r="1.5" fill="#2ED573"/>
    </svg>
  ),

  Sushi: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={Math.round(size * 0.8)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 32"
    >
      <ellipse cx="20" cy="16" rx="20" ry="16" fill="#2ED573"/>
      <ellipse cx="20" cy="14" rx="18" ry="14" fill="#26de81"/>
      <rect x="8" y="12" width="24" height="8" rx="4" fill="#FF4757"/>
      <rect x="10" y="14" width="20" height="4" rx="2" fill="#ff3838"/>
    </svg>
  ),

  Doughnut: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
    >
      <circle cx="20" cy="20" r="20" fill="#FAA01E"/>
      <circle cx="20" cy="20" r="18" fill="#F5871E"/>
      <circle cx="20" cy="20" r="8" fill="#FFFFFF"/>
      <circle cx="20" cy="20" r="6" fill="#E8C574"/>
      <circle cx="15" cy="12" r="1.5" fill="#FF4757"/>
      <circle cx="25" cy="15" r="1" fill="#2ED573"/>
      <circle cx="28" cy="25" r="1.5" fill="#FFD93D"/>
      <circle cx="12" cy="28" r="1" fill="#FF6B9D"/>
    </svg>
  ),

  Guacamole: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={Math.round(size * 1.2)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 30 36"
    >
      <path
        d="M15 0C6.716 0 0 6.716 0 15c0 8.284 6.716 15 15 15s15-6.716 15-15C30 6.716 23.284 0 15 0Z"
        fill="#2ED573"
      />
      <path
        d="M15 2C7.82 2 2 7.82 2 15c0 7.18 5.82 13 13 13s13-5.82 13-13C28 7.82 22.18 2 15 2Z"
        fill="#26de81"
      />
      <circle cx="12" cy="12" r="1.5" fill="#1dd1a1"/>
      <circle cx="18" cy="18" r="2" fill="#1dd1a1"/>
      <path
        d="M5 30h20c2.76 0 5 2.24 5 5v1H0v-1c0-2.76 2.24-5 5-5Z"
        fill="#8B4513"
      />
      <path
        d="M5 30h20c2.76 0 5 2.24 5 5H0c0-2.76 2.24-5 5-5Z"
        fill="#654321"
      />
    </svg>
  ),

  Croissant: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={Math.round(size * 0.75)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 36"
    >
      <path
        d="M40 20c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8Z"
        fill="#FAA01E"
      />
      <path
        d="M8 28c0-4.4-3.6-8-8-8v8h8Z"
        fill="#F5871E"
      />
      <path
        d="M40 4c-4.4 0-8 3.6-8 8 0 2.2.9 4.2 2.3 5.7L8 34c-2.2 0-4-1.8-4-4L40 4Z"
        fill="#E8C574"
      />
    </svg>
  ),

  Coffee: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={Math.round(size * 1.2)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 30 36"
    >
      <rect x="4" y="8" width="18" height="20" rx="2" fill="#8B4513"/>
      <rect x="5" y="9" width="16" height="18" rx="1" fill="#654321"/>
      <rect x="6" y="10" width="14" height="16" rx="1" fill="#3C2415"/>
      <path d="M22 14h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4v-8Z" fill="#8B4513"/>
      <rect x="2" y="28" width="22" height="4" rx="2" fill="#654321"/>
      <path d="M10 4c0-2 2-4 4-4s4 2 4 4" stroke="#8B4513" strokeWidth="2" fill="none"/>
    </svg>
  ),

  IceCream: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={Math.round(size * 1.5)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 36"
    >
      <path
        d="M12 24L8 36h8l-4-12Z"
        fill="#E8C574"
      />
      <circle cx="12" cy="18" r="6" fill="#FFD93D"/>
      <circle cx="12" cy="12" r="6" fill="#FF6B9D"/>
      <circle cx="12" cy="6" r="6" fill="#26de81"/>
    </svg>
  ),

  Cake: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}
      height={Math.round(size * 0.9)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 36"
    >
      <rect x="4" y="20" width="32" height="12" rx="2" fill="#8B4513"/>
      <rect x="4" y="18" width="32" height="4" fill="#FFD93D"/>
      <rect x="6" y="10" width="28" height="8" rx="2" fill="#FF6B9D"/>
      <rect x="6" y="8" width="28" height="4" fill="#FFD93D"/>
      <path d="M12 6c0-2 2-4 4-4s4 2 4 4" stroke="#FF4757" strokeWidth="2" fill="none"/>
      <path d="M20 6c0-2 2-4 4-4s4 2 4 4" stroke="#FF4757" strokeWidth="2" fill="none"/>
      <circle cx="15" cy="25" r="1" fill="#FF4757"/>
      <circle cx="25" cy="27" r="1" fill="#2ED573"/>
    </svg>
  ),

  Apple: ({ size = 24, color = "currentColor" }: IconProps) => (
    <svg
      width={size}  
      height={Math.round(size * 1.2)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 30 36"
    >
      <path
        d="M15 8C8.4 8 3 13.4 3 20s5.4 12 12 12 12-5.4 12-12S21.6 8 15 8Z"
        fill="#FF4757"
      />
      <path
        d="M15 6C8.9 6 4 10.9 4 17s4.9 11 11 11 11-4.9 11-11S21.1 6 15 6Z"
        fill="#ff3838"
      />
      <path
        d="M15 4c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2Z"
        fill="#2ED573"
      />
      <path
        d="M17 2c2.2 0 4 1.8 4 4v2c0 1.1-.9 2-2 2s-2-.9-2-2V4c0-1.1-.9-2-2-2Z"
        fill="#26de81"
      />
    </svg>
  )
};

// Экспорт списка всех иконок для отображения в UI
export const FoodIconsList = [
  { name: 'Burger', component: FoodIcons.Burger, category: 'Fast Food' },
  { name: 'Pizza', component: FoodIcons.Pizza, category: 'Fast Food' },
  { name: 'Sushi', component: FoodIcons.Sushi, category: 'Asian' },
  { name: 'Doughnut', component: FoodIcons.Doughnut, category: 'Desserts' },
  { name: 'Guacamole', component: FoodIcons.Guacamole, category: 'Healthy' },
  { name: 'Croissant', component: FoodIcons.Croissant, category: 'Bakery' },
  { name: 'Coffee', component: FoodIcons.Coffee, category: 'Drinks' },
  { name: 'IceCream', component: FoodIcons.IceCream, category: 'Desserts' },
  { name: 'Cake', component: FoodIcons.Cake, category: 'Desserts' },
  { name: 'Apple', component: FoodIcons.Apple, category: 'Healthy' }
];

export default FoodIcons;