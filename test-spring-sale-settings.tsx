// ТЕСТ КОМПОНЕНТА SpringSaleSettings

import React, { useState } from 'react'
import SpringSaleSettings, { SpringSaleData } from './01-user-dashboard/src/components/constructor/settings/blocks/spring-sale/SpringSaleSettings'

export default function TestSpringSettings() {
  const [data, setData] = useState<SpringSaleData>({
    title: 'Весенняя акция',
    description: 'Встречаем весну со скидками',
    discount: '50%',
    primaryColor: '#10B981',
    secondaryColor: '#34D399',
    buttonText: 'Подробнее'
  })

  const handleUpdate = (updates: Partial<SpringSaleData>) => {
    setData(prev => ({ ...prev, ...updates }))
  }

  return (
    <div className="p-4">
      <h1>🌸 Тест настроек SpringSale</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Панель настроек */}
        <div className="w-96">
          <SpringSaleSettings
            data={data}
            onUpdate={handleUpdate}
            onDelete={() => console.log('Удалить блок')}
          />
        </div>
        
        {/* Превью данных */}
        <div className="bg-gray-100 p-4 rounded-lg">
          <h2>📊 Текущие настройки:</h2>
          <pre className="text-sm">
            {JSON.stringify(data, null, 2)}
          </pre>
          
          <div 
            className="mt-4 p-4 rounded-lg text-white"
            style={{
              background: `linear-gradient(135deg, ${data.primaryColor}, ${data.secondaryColor})`
            }}
          >
            <h3 className="font-bold">{data.title}</h3>
            <p className="text-sm opacity-90">{data.description}</p>
            <div className="flex justify-between items-center mt-2">
              <span className="text-2xl font-bold">{data.discount}</span>
              <button className="bg-white/20 px-4 py-2 rounded">
                {data.buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 