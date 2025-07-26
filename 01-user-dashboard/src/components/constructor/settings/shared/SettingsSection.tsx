'use client'

import React from 'react'

export interface SettingsSectionProps {
  title: string
  icon?: string | React.ReactNode
  theme?: 'blue' | 'green' | 'orange' | 'purple' | 'gray'
  children: React.ReactNode
  className?: string
}

const THEME_STYLES = {
  blue: {
    background: 'bg-blue-50',
    border: 'border-blue-200',
    dot: 'bg-blue-500',
    text: 'text-blue-900'
  },
  green: {
    background: 'bg-green-50',
    border: 'border-green-200',
    dot: 'bg-green-500',
    text: 'text-green-900'
  },
  orange: {
    background: 'bg-orange-50',
    border: 'border-orange-200',
    dot: 'bg-orange-500',
    text: 'text-orange-900'
  },
  purple: {
    background: 'bg-purple-50',
    border: 'border-purple-200',
    dot: 'bg-purple-500',
    text: 'text-purple-900'
  },
  gray: {
    background: 'bg-gray-50',
    border: 'border-gray-200',
    dot: 'bg-gray-500',
    text: 'text-gray-900'
  }
}

export default function SettingsSection({ 
  title, 
  icon, 
  theme = 'gray', 
  children, 
  className = '' 
}: SettingsSectionProps) {
  const styles = THEME_STYLES[theme]
  
  return (
    <div className={`${styles.background} ${styles.border} border rounded-lg p-4 space-y-4 ${className}`}>
      <div className={`flex items-center gap-2 pb-2 border-b ${styles.border}`}>
        <div className={`w-3 h-3 ${styles.dot} rounded-full`}></div>
        <h4 className={`font-semibold ${styles.text} text-base flex items-center gap-2`}>
          {icon && (
            <span className="flex items-center">
              {typeof icon === 'string' ? icon : icon}
            </span>
          )}
          {title}
        </h4>
      </div>
      {children}
    </div>
  )
} 