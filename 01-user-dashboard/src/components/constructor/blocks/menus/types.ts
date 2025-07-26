/**
 * 📱 Menu Types - типы для меню компонентов (портировано из Flutter)
 */

import React from 'react';

// Модель пункта меню точно как в Flutter
export interface MenuItemModel {
  id: string;
  title: string;
  icon: string | React.ReactNode; // Поддержка как эмодзи так и React иконок
  activeIcon?: string | React.ReactNode; // Активная иконка (опционально)
  badge?: number; // Бэдж с числом
}

// Базовые пропсы для всех меню
export interface BaseMenuProps {
  items: MenuItemModel[];
  selectedIndex: number;
  onItemSelected: (index: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

// Пропсы для анимированных меню (с animation параметром)
export interface AnimatedMenuProps extends BaseMenuProps {
  animation?: number; // 0.0 - 1.0 для анимаций
}

export interface MenuConfiguration {
  id: string
  name: string
  description: string
  component: string // Название компонента 
  icon: string
  category: 'menus'
  hasAnimation: boolean
  previewImage: string
}

// Состояния меню
export type MenuState = 'idle' | 'hover' | 'active' | 'disabled'

// Размеры меню
export type MenuSize = 'small' | 'medium' | 'large'

// Стили меню
export type MenuStyle = 'floating' | 'wave' | 'segmented' | 'animated' | 'shadow' | 'glow'

// Ориентация меню
export type MenuOrientation = 'horizontal' | 'vertical' 