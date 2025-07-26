'use client'

import React from 'react'

export interface SettingsFieldProps {
  label: string
  children: React.ReactNode
  description?: string
  className?: string
}

export default function SettingsField({ 
  label, 
  children, 
  description, 
  className = '' 
}: SettingsFieldProps) {
  return (
    <div className={`space-y-1 ${className}`}>
      <label className="block text-xs font-medium text-gray-600">
        {label}
      </label>
      {children}
      {description && (
        <p className="text-xs text-gray-500 mt-1">
          {description}
        </p>
      )}
    </div>
  )
} 