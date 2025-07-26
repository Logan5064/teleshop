// Главный экспорт компонента
export { default } from './ProductPagePreview'

// Экспорт типов
export type { 
  Product, 
  ProductInfo as ProductInfoType, 
  ProductPagePreviewProps,
  DesignStyleType,
  DesignStyles 
} from './types'

// Экспорт дизайнов
export { 
  designs, 
  designsList, 
  getDesignStyles, 
  getDesignConfig,
  classicDesign,
  minimalDesign,
  cardDesign,
  premiumDesign
} from './designs'

// Экспорт хуков
export { useProductImages } from './hooks/useProductImages'
export { useDesignStyles } from './hooks/useDesignStyles'

// Экспорт компонентов
export { default as ImageGallery } from './components/ImageGallery'
export { default as ProductInfo } from './components/ProductInfo'
export { default as Characteristics } from './components/Characteristics'
export { default as PurchaseButton } from './components/PurchaseButton' 