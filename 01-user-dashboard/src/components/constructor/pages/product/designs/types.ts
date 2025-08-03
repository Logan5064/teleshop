export interface DesignStyles {
  container: string
  content: string
  title: string
  price: string
  oldPrice: string
  section: string
  sectionTitle: string
  text: string
  button: string
  characteristic: string
}

export type DesignStyleType = 'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern'

export interface DesignConfig {
  id: DesignStyleType
  name: string
  description: string
  icon: string
  styles: DesignStyles
} 