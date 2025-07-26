/**
 * 📖 ПРИМЕР ИСПОЛЬЗОВАНИЯ НОВОЙ СИСТЕМЫ БЛОКОВ
 * Демонстрация как работать с новой модульной структурой
 */

import React from 'react'
import { BLOCKS_REGISTRY, getCategoriesWithBlocks, getBlocksByCategory } from './registry'
import { SpringSale } from './discounts/spring-sale'

// Пример 1: Автоматическое отображение категорий
export const CategoriesExample = () => {
  const categories = getCategoriesWithBlocks()
  
  return (
    <div>
      <h2>📂 Категории блоков:</h2>
      {categories.map(category => (
        <div key={category.id}>
          <h3>{category.icon} {category.name} ({category.count} блоков)</h3>
          <p>{category.description}</p>
        </div>
      ))}
    </div>
  )
}

// Пример 2: Рендер блока по конфигурации
export const BlockExample = () => {
  const springSaleConfig = BLOCKS_REGISTRY['spring-sale']
  
  return (
    <div>
      <h2>🎯 Блок по конфигурации:</h2>
      <p>Блок: {springSaleConfig.name}</p>
      <p>Описание: {springSaleConfig.description}</p>
      
      {/* Рендер компонента с дефолтными данными */}
      <SpringSale data={springSaleConfig.defaultData} />
    </div>
  )
}

// Пример 3: Динамическое создание блоков по категории
export const DynamicBlocksExample = () => {
  const discountBlocks = getBlocksByCategory('discounts')
  
  return (
    <div>
      <h2>💰 Блоки скидок:</h2>
      {discountBlocks.map(block => (
        <div key={block.id}>
          <h4>{block.icon} {block.name}</h4>
          <p>{block.description}</p>
          <small>v{block.version}</small>
        </div>
      ))}
    </div>
  )
}

// Пример 4: Как будет выглядеть интеграция в PreviewPanel
export const PreviewPanelIntegration = ({ blockType, blockData }: { blockType: string, blockData: any }) => {
  const config = BLOCKS_REGISTRY[blockType]
  
  if (!config) {
    return <div>❌ Блок {blockType} не найден</div>
  }
  
  // Динамический рендер компонента (упрощенно)
  switch (config.component) {
    case 'SpringSale':
      return <SpringSale data={{ ...config.defaultData, ...blockData }} />
      
    // TODO: добавить остальные компоненты
    
    default:
      return <div>⚠️ Компонент {config.component} не реализован</div>
  }
} 