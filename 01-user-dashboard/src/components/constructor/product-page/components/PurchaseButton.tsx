'use client'

import React from 'react'
import { Product } from '../types'
import { DesignStyles } from '../designs/types'

interface PurchaseButtonProps {
  product: Product
  styles: DesignStyles
  buttonText: string
  buttonStyle: 'primary' | 'secondary' | 'outline'
  designStyle: string
}

export default function PurchaseButton({ 
  product, 
  styles, 
  buttonText, 
  buttonStyle, 
  designStyle 
}: PurchaseButtonProps) {
  const buttonStyles = {
    primary: 'bg-blue-500 hover:bg-blue-600 text-white',
    secondary: 'bg-gray-500 hover:bg-gray-600 text-white', 
    outline: 'border-2 border-blue-500 text-blue-500 hover:bg-blue-50'
  }

  return (
    <div className="p-4 bg-white border-t border-gray-200">
      <button 
        className={`${designStyle === 'premium' ? styles.button : `${styles.button} ${buttonStyles[buttonStyle]}`} ${
          !product.is_available ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        disabled={!product.is_available}
      >
        {product.is_available ? buttonText : 'Нет в наличии'}
      </button>
    </div>
  )
} 