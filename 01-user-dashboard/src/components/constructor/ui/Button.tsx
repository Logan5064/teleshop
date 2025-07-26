/**
 * 🎨 CONSTRUCTOR BUTTON SYSTEM
 * Единая система кнопок для конструктора
 */

import React from 'react'
import { motion } from 'framer-motion'
import { ConstructorIcon, IconName } from '../icons'

// Варианты кнопок
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost' | 'outline'

// Размеры кнопок  
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

// Состояния кнопок
export type ButtonState = 'default' | 'loading' | 'disabled'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  state?: ButtonState
  icon?: IconName
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  children?: React.ReactNode
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

// Стили для вариантов (как в дашборде)
const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-gray-200/80 hover:bg-gray-300/80 text-gray-900 border border-gray-300/60 shadow-sm hover:shadow-md',
  secondary: 'bg-gray-100/60 hover:bg-gray-200/60 text-gray-700 border border-gray-200/50 shadow-sm hover:shadow-md',
  success: 'bg-green-500 hover:bg-green-600 text-white border-green-500 shadow-sm hover:shadow-md',
  warning: 'bg-yellow-500 hover:bg-yellow-600 text-white border-yellow-500 shadow-sm hover:shadow-md',
  danger: 'bg-red-500 hover:bg-red-600 text-white border-red-500 shadow-sm hover:shadow-md',
  ghost: 'bg-transparent hover:bg-gray-100/60 text-gray-600 border-transparent hover:text-gray-900',
  outline: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md'
}

// Стили для размеров (как в дашборде)
const SIZE_STYLES: Record<ButtonSize, { button: string; icon: 'sm' | 'md' | 'lg'; text: string }> = {
  xs: { 
    button: 'px-2 py-1 text-xs rounded-lg', 
    icon: 'sm', 
    text: 'text-xs' 
  },
  sm: { 
    button: 'px-3 py-1.5 text-sm rounded-xl', 
    icon: 'sm', 
    text: 'text-sm' 
  },
  md: { 
    button: 'px-4 py-2 text-sm rounded-xl', 
    icon: 'md', 
    text: 'text-sm' 
  },
  lg: { 
    button: 'px-6 py-3 text-base rounded-xl', 
    icon: 'lg', 
    text: 'text-base' 
  }
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  state = 'default',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  children,
  onClick,
  className = '',
  type = 'button',
  disabled = false
}) => {
  const isDisabled = disabled || state === 'disabled'
  const isLoading = state === 'loading'
  
  const variantClass = VARIANT_STYLES[variant]
  const sizeConfig = SIZE_STYLES[size]
  
  const baseClasses = `
    inline-flex items-center justify-center
    border font-medium
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
    ${sizeConfig.button}
    ${variantClass}
    ${fullWidth ? 'w-full' : ''}
    ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${isLoading ? 'cursor-wait' : ''}
  `.trim().replace(/\s+/g, ' ')

  const handleClick = () => {
    if (!isDisabled && !isLoading && onClick) {
      onClick()
    }
  }

  return (
    <motion.button
      type={type}
      onClick={handleClick}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      className={`${baseClasses} ${className}`}
    >
      {/* Левая иконка */}
      {icon && iconPosition === 'left' && (
        <ConstructorIcon 
          name={icon} 
          size={sizeConfig.icon}
          className={children ? 'mr-2' : ''}
        />
      )}
      
      {/* Индикатор загрузки */}
      {isLoading && (
        <div className={`animate-spin rounded-full border-2 border-current border-t-transparent ${
          size === 'xs' ? 'w-3 h-3' : 
          size === 'sm' ? 'w-4 h-4' : 
          size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'
        } ${children ? 'mr-2' : ''}`} />
      )}
      
      {/* Текст */}
      {children && (
        <span className={sizeConfig.text}>
          {children}
        </span>
      )}
      
      {/* Правая иконка */}
      {icon && iconPosition === 'right' && (
        <ConstructorIcon 
          name={icon} 
          size={sizeConfig.icon}
          className={children ? 'ml-2' : ''}
        />
      )}
    </motion.button>
  )
}

// Предустановленные кнопки для частых случаев
export const PrimaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="primary" {...props} />
)

export const SecondaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="secondary" {...props} />
)

export const DangerButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="danger" {...props} />
)

export const SuccessButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="success" {...props} />
)

export const GhostButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="ghost" {...props} />
)

export const OutlineButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="outline" {...props} />
)

// Специальные кнопки для конструктора
export const AddBlockButton: React.FC<{ onClick: () => void; children?: React.ReactNode }> = ({ onClick, children }) => (
  <PrimaryButton 
    icon="blocks-panel" 
    size="sm" 
    onClick={onClick}
  >
    {children || 'Добавить блок'}
  </PrimaryButton>
)

export const DeleteButton: React.FC<{ onClick: () => void; children?: React.ReactNode }> = ({ onClick, children }) => (
  <DangerButton 
    icon="warning" 
    size="sm" 
    onClick={onClick}
  >
    {children || 'Удалить'}
  </DangerButton>
)

export const SaveButton: React.FC<{ onClick: () => void; loading?: boolean; children?: React.ReactNode }> = ({ onClick, loading, children }) => (
  <SuccessButton 
    size="md" 
    onClick={onClick}
    state={loading ? 'loading' : 'default'}
  >
    {children || 'Сохранить'}
  </SuccessButton>
) 