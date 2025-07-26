'use client'

import React from 'react'
import SettingsField from './SettingsField'

export interface TransparencySliderProps {
  value: number
  onChange: (value: number) => void
  label: string
  min?: number
  max?: number
  step?: number
  description?: string
}

export default function TransparencySlider({ 
  value, 
  onChange, 
  label, 
  min = 0, 
  max = 100, 
  step = 1,
  description
}: TransparencySliderProps) {
  return (
    <SettingsField label={label} description={description}>
      <div className="space-y-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>{min}%</span>
          <span className="font-medium">{value}%</span>
          <span>{max}%</span>
        </div>
      </div>
      
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-webkit-slider-track {
          background: linear-gradient(to right, 
            rgba(59, 130, 246, 0.1) 0%, 
            rgba(59, 130, 246, 0.3) ${value}%, 
            #e5e7eb ${value}% 100%);
        }
      `}</style>
    </SettingsField>
  )
} 