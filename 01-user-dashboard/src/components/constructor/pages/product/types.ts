export interface Product {
  id: number
  name: string
  description?: string
  price: number
  old_price?: number
  currency: string
  image_url?: string
  images?: string[]
  all_images?: string[] // Добавляем поле all_images
  in_stock: boolean
  stock_quantity: number
  
  // Дополнительные поля из БД
  brand?: string
  product_type?: string
  tags?: string[]
  unit?: string
  sku?: string
  is_active?: boolean
  is_available?: boolean
  
  // Физические товары
  weight?: number
  weight_unit?: string
  dimensions_length?: number
  dimensions_width?: number
  dimensions_height?: number
  dimensions_unit?: string
  condition?: string
  warranty_months?: number
  material?: string
  clothing_sizes?: string[]
  shoe_sizes?: number[]
  color?: string
  
  // Цифровые товары
  file_size?: number
  file_size_unit?: string
  file_format?: string
  access_duration?: number
  system_requirements?: string
  
  // Еда
  calories?: number
  spiciness?: string
  cooking_time?: number
  ingredients?: string[]
  allergens?: string[]
  portion_weight?: string
  
  // Услуги
  service_duration?: number
  service_duration_unit?: string
  requirements?: string
  included?: string
  venue?: string
  duration?: string
  age_restrictions?: string
  
  // Статистика
  views_count?: number
  orders_count?: number
  created_at?: string
  updated_at?: string
}

export interface ProductInfo {
  title?: string
  description?: string
  price?: number
  oldPrice?: number
  currency?: string
  images?: string[]
  inStock?: boolean
  rating?: number
  reviewsCount?: number
  characteristics?: Array<{
    name: string
    value: string
  }>
}

export interface ProductPagePreviewProps {
  showGallery: boolean
  showDescription: boolean
  showCharacteristics: boolean
  showReviews: boolean
  showRelated: boolean
  buttonText: string
  buttonStyle: 'primary' | 'secondary' | 'outline'
  designStyle?: 'classic' | 'minimal' | 'card' | 'premium'
  product?: Product | null
  botName?: string
}

export type DesignStyleType = 'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern'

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