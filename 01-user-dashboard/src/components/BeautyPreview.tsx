'use client'

import { 
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  PlusIcon,
  MinusIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

// Косметика - точная копия из примера
export const BeautyLayout = () => (
  <div className="bg-gray-50 h-full overflow-y-auto">
    {/* Хедер поиска */}
    <div className="bg-white px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <span className="text-lg font-bold text-gray-900">Search Product</span>
        <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
      </div>
      
      <div className="relative mb-4">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input 
          type="text" 
          placeholder="Cleansers"
          className="w-full pl-10 pr-10 py-3 bg-gray-100 rounded-xl text-sm"
        />
        <AdjustmentsHorizontalIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Found</h2>
        <h3 className="text-2xl font-bold text-gray-900">10 Results</h3>
      </div>
    </div>

    {/* Список товаров */}
    <div className="px-4 pb-6">
      <div className="space-y-4">
        {[
          { 
            name: 'Facial Cleanser', 
            description: 'Oil Balancing Cleanser',
            price: '$9.99', 
            image: '🧴',
            inStock: true
          },
          { 
            name: 'Moisturizer', 
            description: 'Oil Balancing Moisturizer',
            price: '$11.99', 
            image: '🧴',
            inStock: true
          },
          { 
            name: 'Cleansing Oil', 
            description: 'Deep Cleansing Oil',
            price: '$12.99', 
            image: '🧴',
            inStock: true
          },
          { 
            name: 'Micellar Cleansing', 
            description: 'Gentle Micellar Water',
            price: '$10.99', 
            image: '🧴',
            inStock: false
          }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-2xl">
              {item.image}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.name}</h3>
              <p className="text-xs text-gray-500 mb-2">{item.description}</p>
              <span className="font-bold text-gray-900">{item.price}</span>
            </div>
            <button className={`w-8 h-8 rounded-full flex items-center justify-center ${
              item.inStock ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-400'
            }`}>
              <PlusIcon className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Детальная карточка товара */}
      <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm">
        <div className="text-center mb-6">
          <div className="w-32 h-32 bg-green-100 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-4">
            🧴
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Facial Cleanser</h2>
          <p className="text-sm text-gray-500 mb-4">Size: 1 unit oz / 25ml</p>
          
          {/* Рейтинг */}
          <div className="flex items-center justify-center gap-1 mb-4">
            <span className="text-yellow-500">★★★★</span>
            <span className="text-gray-300">★</span>
            <span className="text-sm text-gray-600 ml-2">(24 Reviews)</span>
          </div>
        </div>

        {/* Характеристики */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: '🌿', label: 'Natural' },
            { icon: '💧', label: 'Hydrating' },
            { icon: '🌸', label: 'Gentle' }
          ].map((feature, i) => (
            <div key={i} className="text-center p-3 bg-gray-50 rounded-xl">
              <div className="text-2xl mb-1">{feature.icon}</div>
              <span className="text-xs text-gray-600">{feature.label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <span className="text-2xl font-bold text-gray-900">$9.99</span>
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
              <MinusIcon className="w-4 h-4" />
            </button>
            <span className="font-medium">01</span>
            <button className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
              <PlusIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium">
          Cart
        </button>
      </div>
    </div>

    {/* Корзина покупок */}
    <div className="bg-white border-t border-gray-200 p-4">
      <h3 className="font-bold text-gray-900 mb-4">Shopping Bag</h3>
      
      <div className="space-y-3 mb-4">
        {[
          { name: 'Facial Cleanser', price: '$19.98', qty: '2x', image: '🧴' },
          { name: 'Cream Cleanser', price: '$12.99', qty: '1x', image: '🧴' },
          { name: 'Cleansing Oil', price: '$12.99', qty: '1x', image: '🧴' }
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-sm">
                {item.image}
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
                <span className="text-xs text-gray-500">{item.qty}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-medium text-gray-900">{item.price}</span>
              <button className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                <XMarkIcon className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-4">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">$45.99</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Shipping</span>
          <span className="font-medium">$4.99</span>
        </div>
        <div className="flex justify-between mb-4">
          <span className="font-bold">Bag Total</span>
          <span className="font-bold">$50.98</span>
          <span className="text-xs text-gray-500">14 items</span>
        </div>
        
        <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold">
          Proceed To Checkout
        </button>
      </div>
    </div>
  </div>
) 