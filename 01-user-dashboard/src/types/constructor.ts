export interface GlobalBackgroundSettings {
  enabled: boolean
  backgroundType: 'solid' | 'gradient' | 'image'
  backgroundColor: string
  gradientFrom?: string
  gradientTo?: string
  backgroundImage?: string
} 