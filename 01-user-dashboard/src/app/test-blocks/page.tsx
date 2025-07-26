'use client'

/**
 * 🧪 ТЕСТ НОВОЙ СИСТЕМЫ БЛОКОВ
 * Проверяем что новая модульная структура работает
 */

import React from 'react'
import { BLOCKS_REGISTRY, getCategoriesWithBlocks, getBlocksByCategory } from '@blocks/registry'
import { SpringSale, SaleTimer } from '@blocks/discounts'

export default function TestBlocksPage() {
  const categories = getCategoriesWithBlocks()
  const discountBlocks = getBlocksByCategory('discounts')
  
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          🧪 Тест новой системы блоков
        </h1>
        
        {/* Информация о реестре */}
        <div className="bg-white rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">📋 Реестр блоков</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Всего блоков:</p>
              <p className="text-2xl font-bold text-blue-600">
                {Object.keys(BLOCKS_REGISTRY).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Активных категорий:</p>
              <p className="text-2xl font-bold text-green-600">
                {categories.filter(cat => cat.count > 0).length}
              </p>
            </div>
          </div>
        </div>

        {/* Категории */}
        <div className="bg-white rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">📂 Категории</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(category => (
              <div 
                key={category.id} 
                className={`p-4 rounded-lg bg-gradient-to-r ${category.gradient} text-white`}
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <div className="font-semibold">{category.name}</div>
                <div className="text-sm opacity-80">{category.count} блоков</div>
              </div>
            ))}
          </div>
        </div>

        {/* Блоки категории скидок */}
        <div className="bg-white rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">💰 Блоки скидок</h2>
          <div className="space-y-4">
            {discountBlocks.map(block => (
              <div key={block.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{block.icon}</span>
                  <div>
                    <h3 className="font-semibold">{block.name}</h3>
                    <p className="text-sm text-gray-600">{block.description}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                      v{block.version}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 mt-2">
                  {block.tags?.map(tag => (
                    <span key={tag} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Демонстрация блоков */}
        <div className="space-y-8">
          <h2 className="text-xl font-semibold text-center">🎨 Демонстрация блоков</h2>
          
          {/* SpringSale */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold mb-4">☀️ Spring Sale (Новая система)</h3>
            <div className="flex justify-center">
              <div className="w-80">
                <SpringSale 
                  data={BLOCKS_REGISTRY['spring-sale'].defaultData}
                />
              </div>
            </div>
          </div>

          {/* SaleTimer */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold mb-4">⏰ Sale Timer (Новая система)</h3>
            <div className="flex justify-center">
              <div className="w-80">
                <SaleTimer 
                  data={BLOCKS_REGISTRY['sale-timer'].defaultData}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Статус миграции */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mt-8">
          <h2 className="text-xl font-semibold mb-4 text-yellow-800">
            📊 Статус миграции
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>✅ Новая структура:</span>
              <span className="font-mono">src/blocks/</span>
            </div>
            <div className="flex justify-between">
              <span>✅ Реестр блоков:</span>
              <span className="font-mono">registry.ts</span>
            </div>
            <div className="flex justify-between">
              <span>✅ Перенесенные блоки:</span>
              <span className="font-mono">spring-sale, sale-timer</span>
            </div>
            <div className="flex justify-between">
              <span>⏳ Интеграция с конструктором:</span>
              <span className="font-mono">следующий шаг</span>
            </div>
            <div className="flex justify-between">
              <span>⏳ Оставшиеся блоки:</span>
              <span className="font-mono">19 блоков</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 