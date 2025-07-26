'use client'

import { 
  Bars3Icon,
  MagnifyingGlassIcon,
  UserIcon,
  HeartIcon,
  ShoppingCartIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline'

// Домашние товары - точная копия из примера
export const HomeLayout = () => (
  <div className="bg-gray-50 h-full overflow-y-auto">
    {/* Хедер */}
    <div className="bg-white px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <Bars3Icon className="w-6 h-6 text-gray-900" />
        <span className="text-lg font-bold text-gray-900">Home</span>
        <UserIcon className="w-6 h-6 text-gray-900" />
      </div>
      
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Unique Style</h2>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Home Product</h3>
        <p className="text-sm text-gray-500">Customized your favourite product</p>
      </div>

      <div className="flex gap-3 mb-4">
        {['All Product', 'Chair', 'Table', 'Lamp'].map((category, i) => (
          <button
            key={i}
            className={`px-4 py-2 rounded-xl text-sm font-medium ${
              i === 0 ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>

    {/* Товары */}
    <div className="px-4 pb-6">
      <div className="space-y-4">
        {[
          { 
            name: 'Oscillating Fans', 
            description: 'The user-friendly front operation panel and remote control system.',
            price: '$26.00', 
            image: '🌀'
          },
          { 
            name: 'Chrome Lamp', 
            description: 'Perfect for living room, office, and kitchen.',
            price: '$18.00', 
            image: '💡'
          },
          { 
            name: 'Alarm Clock', 
            description: 'Digital display with multiple alarm settings.',
            price: '$15.00', 
            image: '⏰'
          }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-2xl">
              {item.image}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.name}</h3>
              <p className="text-xs text-gray-500 mb-2 line-clamp-2">{item.description}</p>
              <span className="font-bold text-gray-900">{item.price}</span>
            </div>
            <button className="w-10 h-10 bg-amber-500 rounded-2xl flex items-center justify-center text-white">
              <ShoppingCartIcon className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      {/* Детальная карточка лампы */}
      <div className="mt-6 bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute top-4 right-4">
          <HeartIcon className="w-6 h-6 text-gray-600" />
        </div>
        
        <div className="text-center mb-6">
          <div className="w-32 h-32 bg-white/50 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-4 relative">
            💡
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/30 to-orange-200/30 rounded-3xl"></div>
          </div>
          
          <div className="bg-white/70 rounded-2xl p-4 mb-4">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Chrome Lamp</h2>
            
            {/* Характеристики */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-xs text-gray-600">Height</div>
                <div className="font-bold text-gray-900">24 w</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-600">Width</div>
                <div className="font-bold text-gray-900">26 cm</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-600">Material</div>
                <div className="font-bold text-gray-900">Metal</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-600">Watt</div>
                <div className="font-bold text-gray-900">15 W</div>
              </div>
            </div>

            {/* Цвета */}
            <div className="flex justify-center gap-2 mb-4">
              {['bg-yellow-400', 'bg-gray-400', 'bg-orange-400', 'bg-red-400'].map((color, i) => (
                <button key={i} className={`w-4 h-4 rounded-full ${color} border-2 ${i === 0 ? 'border-gray-900' : 'border-transparent'}`}></button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Chrome</h3>
              <h4 className="font-bold text-gray-900 text-lg">Table Lamp</h4>
              <p className="text-xs text-gray-500 mt-1">Perfect lighting solution for your home workspace</p>
            </div>
            <div className="text-right">
              <span className="text-sm text-gray-500">Total</span>
              <div className="text-xl font-bold text-gray-900">$18.99</div>
              <span className="text-xs text-gray-500">Total Payable</span>
            </div>
          </div>
          
          <button className="w-full bg-amber-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
            <ShoppingCartIcon className="w-5 h-5" />
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  </div>
)

// Спорт - точная копия из примера  
export const SportsLayout = () => (
  <div className="bg-gray-900 h-full overflow-y-auto text-white">
    {/* Хедер */}
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-6">
        <div className="text-white text-2xl font-bold">Nike</div>
        <div className="flex items-center gap-4">
          <Bars3Icon className="w-6 h-6" />
          <ShoppingCartIcon className="w-6 h-6" />
        </div>
      </div>

      {/* Категории */}
      <div className="flex gap-6 mb-6">
        {['Basketball', 'Running', 'Training'].map((category, i) => (
          <button
            key={i}
            className={`text-sm font-medium ${
              i === 0 ? 'text-yellow-400 border-b-2 border-yellow-400 pb-1' : 'text-gray-400'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>

    {/* Карточки товаров */}
    <div className="px-4 pb-6">
      <div className="grid grid-cols-2 gap-4 mb-6">
        {[
          { name: 'Nike AIR', model: 'Nike Air Force 1 \'07', image: '👟' },
          { name: 'Nike Classic', model: 'Nike Air Max 90', image: '👟' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-3xl p-4 relative">
            <div className="text-center text-6xl mb-4 text-gray-400">{item.image}</div>
            <button className="absolute bottom-4 right-4 w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
              <span className="text-gray-900 text-lg font-bold">+</span>
            </button>
          </div>
        ))}
      </div>

      {/* Детальная карточка */}
      <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl p-6 relative overflow-hidden">
        <button className="absolute top-4 left-4 w-8 h-8 bg-black/20 rounded-full flex items-center justify-center">
          <span className="text-white">‹</span>
        </button>
        <button className="absolute top-4 right-4 w-8 h-8 bg-black/20 rounded-full flex items-center justify-center">
          <HeartIcon className="w-4 h-4 text-white" />
        </button>

        <div className="text-center mb-8">
          <div className="text-6xl mb-4">👟</div>
          <div className="text-4xl font-bold text-gray-900 mb-2">NIKE</div>
          <div className="text-4xl font-bold text-gray-900">AIR</div>
        </div>

        <div className="bg-gray-900 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-bold text-lg">Nike AIR</h3>
              <h4 className="text-white font-bold text-lg">Nike Air Force 1 '07</h4>
            </div>
            <div className="text-white text-xl font-bold">$125.99</div>
          </div>

          {/* Рейтинг */}
          <div className="flex items-center gap-1 mb-4">
            <span className="text-yellow-400">★★★★</span>
            <span className="text-gray-400">★</span>
          </div>

          {/* Размеры */}
          <div className="mb-4">
            <p className="text-white text-sm mb-2">Size</p>
            <div className="flex gap-2">
              {['7', '7.5', '8', '9'].map((size, i) => (
                <button
                  key={i}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium ${
                    i === 0 ? 'bg-yellow-400 text-gray-900' : 'bg-gray-800 text-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Цвета */}
          <div className="mb-6">
            <p className="text-white text-sm mb-2">COLOR</p>
            <div className="flex gap-2">
              {['bg-yellow-400', 'bg-green-400', 'bg-blue-400'].map((color, i) => (
                <button key={i} className={`w-4 h-4 rounded-full ${color} border-2 ${i === 0 ? 'border-white' : 'border-transparent'}`}></button>
              ))}
            </div>
          </div>

          <button className="w-full bg-yellow-400 text-gray-900 py-3 rounded-xl font-bold">
            Buy
          </button>
        </div>
      </div>
    </div>
  </div>
) 