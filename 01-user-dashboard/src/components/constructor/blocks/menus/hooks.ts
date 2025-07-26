/**
 * 🎨 ХУКИ ДЛЯ АНИМАЦИЙ МЕНЮ
 */

import { useEffect, useState, useRef } from 'react'

// Волновая анимация (2 секунды цикл)
export const useWaveAnimation = () => {
  const [value, setValue] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setValue(prev => (prev + 0.016) % 1) // 60fps approximation
    }, 16)
    
    return () => clearInterval(interval)
  }, [])
  
  return value
}

// Пульсирующая анимация (1 секунда цикл)
export const usePulseAnimation = () => {
  const [value, setValue] = useState(0.9)
  const [direction, setDirection] = useState(1)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setValue(prev => {
        const newValue = prev + (direction * 0.008)
        if (newValue >= 1.1) {
          setDirection(-1)
          return 1.1
        }
        if (newValue <= 0.9) {
          setDirection(1)
          return 0.9
        }
        return newValue
      })
    }, 16)
    
    return () => clearInterval(interval)
  }, [direction])
  
  return value
}

// Свечение анимация (3 секунды цикл)
export const useGlowAnimation = () => {
  const [value, setValue] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setValue(prev => (prev + 0.0055) % 1) // 3 second cycle
    }, 16)
    
    return () => clearInterval(interval)
  }, [])
  
  return value
}

// Хук для отслеживания размеров элемента
export const useElementSize = () => {
  const [size, setSize] = useState({ width: 0, height: 0 })
  const ref = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const updateSize = () => {
      if (ref.current) {
        const { offsetWidth, offsetHeight } = ref.current
        setSize({ width: offsetWidth, height: offsetHeight })
      }
    }
    
    updateSize()
    window.addEventListener('resize', updateSize)
    
    return () => window.removeEventListener('resize', updateSize)
  }, [])
  
  return [ref, size] as const
} 