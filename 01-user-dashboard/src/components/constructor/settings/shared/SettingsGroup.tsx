'use client'

import React from 'react'

export interface SettingsGroupProps {
  title: string
  icon?: string
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'content' | 'appearance' | 'layout' | 'effects' | 'animation'
}

const VARIANT_STYLES = {
  default: {
    background: 'bg-white',
    border: 'border-gray-200',
    badge: 'bg-gray-100 text-gray-700',
    dot: 'bg-gray-400'
  },
  content: {
    background: 'bg-gray-50',
    border: 'border-gray-200',
    badge: 'bg-blue-100 text-blue-700',
    dot: 'bg-blue-400'
  },
  appearance: {
    background: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
    dot: 'bg-blue-400'
  },
  layout: {
    background: 'bg-purple-50',
    border: 'border-purple-200',
    badge: 'bg-purple-100 text-purple-700',
    dot: 'bg-purple-400'
  },
  effects: {
    background: 'bg-green-50',
    border: 'border-green-200',
    badge: 'bg-green-100 text-green-700',
    dot: 'bg-green-400'
  },
  animation: {
    background: 'bg-orange-50',
    border: 'border-orange-200',
    badge: 'bg-orange-100 text-orange-700',
    dot: 'bg-orange-400'
  }
}

export default function SettingsGroup({ 
  title, 
  icon, 
  children, 
  className = '',
  variant = 'default'
}: SettingsGroupProps) {
  const styles = VARIANT_STYLES[variant]
  
  return (
    <div className={`${styles.background} ${styles.border} border rounded-lg p-3 space-y-3 ${className}`}>
      <h6 className={`text-xs font-semibold uppercase tracking-wide flex items-center gap-1`}>
        <span className={`w-2 h-2 ${styles.dot} rounded-full`}></span>
        {icon && <span>{icon}</span>}
        {title}
      </h6>
      {children}
    </div>
  )
} 