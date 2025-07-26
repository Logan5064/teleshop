import React, { useState, useEffect } from 'react';
import { 
  Squares2X2Icon,
  PlusIcon,
  TrashIcon,
  PhotoIcon,
  TagIcon,
  CurrencyDollarIcon,
  ClipboardDocumentCheckIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

interface VariationsPanelProps {
  productForm: any;
  setProductForm: (updater: (prev: any) => any) => void;
  characteristicsLibrary: any[];
  generateId: () => string;
}

export const VariationsPanel = ({ 
  productForm, 
  setProductForm, 
  characteristicsLibrary,
  generateId 
}: VariationsPanelProps) => {
  const [selectedAttributes, setSelectedAttributes] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Получаем активные характеристики (базовые + кастомные)
  const getActiveCharacteristics = () => {
    const activeChars = [];
    
    // Базовые характеристики из модулей
    if (productForm.modules?.clothingSizes && productForm.clothingSizes?.length > 0) {
      activeChars.push({
        id: 'clothing-sizes',
        name: 'Размер одежды',
        values: (productForm.clothingSizes || []).map((size: string) => ({ id: size, name: size }))
      });
    }
    
    if (productForm.modules?.shoeSizes && productForm.shoeSizes?.length > 0) {
      activeChars.push({
        id: 'shoe-sizes',
        name: 'Размер обуви',
        values: (productForm.shoeSizes || []).map((size: number) => ({ id: size.toString(), name: size.toString() }))
      });
    }
    
    if (productForm.modules?.colors && productForm.selectedColors?.length > 0) {
      activeChars.push({
        id: 'colors',
        name: 'Цвет',
        values: (productForm.selectedColors || []).map((color: string) => ({ id: color, name: color }))
      });
    }
    
    if (productForm.modules?.materials && productForm.selectedMaterials?.length > 0) {
      activeChars.push({
        id: 'materials',
        name: 'Материал',
        values: (productForm.selectedMaterials || []).map((material: string) => ({ id: material, name: material }))
      });
    }
    
    // Кастомные характеристики
    characteristicsLibrary.forEach(char => {
      if (productForm.selectedCharacteristics && productForm.selectedCharacteristics[char.id]) {
        activeChars.push(char);
      }
    });
    
    return activeChars;
  };

  // Автоматическое создание всех комбинаций
  const generateAllCombinations = () => {
    setIsGenerating(true);
    
    const activeChars = getActiveCharacteristics();
    if (activeChars.length === 0) {
      setIsGenerating(false);
      return;
    }
    
    // Создаем все возможные комбинации
    const generateCombinations = (chars: any[]): any[][] => {
      if (chars.length === 0) return [[]];
      
      const [first, ...rest] = chars;
      const restCombinations = generateCombinations(rest);
      
      const combinations = [];
      for (const value of first.values) {
        for (const restCombination of restCombinations) {
          combinations.push([
            { attributeId: first.id, valueId: value.id, attributeName: first.name, valueName: value.name },
            ...restCombination
          ]);
        }
      }
      
      return combinations;
    };
    
    const allCombinations = generateCombinations(activeChars);
    
    // Создаем variations для каждой комбинации
    const newVariations = allCombinations.map((combination, index) => {
      // Улучшенная генерация SKU
      const baseSku = productForm.sku || productForm.name?.substring(0, 3).toUpperCase() || 'PROD';
      const timestamp = Date.now().toString().slice(-4);
      const combinationHash = combination.map(c => c.valueName.substring(0, 2).toUpperCase()).join('');
      const uniqueId = (index + 1).toString().padStart(2, '0');
      
      return {
        id: generateId(),
        combination: combination.map(c => ({ attributeId: c.attributeId, valueId: c.valueId })),
        combinationDisplay: combination.map(c => c.valueName).join(' / '),
        sku: `${baseSku}-${combinationHash}-${timestamp}${uniqueId}`,
        price: productForm.price || '0',
        oldPrice: productForm.oldPrice || '0',
        quantity: '10',
        weight: productForm.weight || '0',
        images: [],
        isActive: true
      };
    });
    
    setProductForm(prev => ({
      ...prev,
      hasVariations: true,
      variations: newVariations
    }));
    
    setIsGenerating(false);
  };

  // Добавить одну вариацию вручную
  const addVariation = () => {
    // Улучшенная генерация SKU для ручных вариаций
    const baseSku = productForm.sku || productForm.name?.substring(0, 3).toUpperCase() || 'PROD';
    const timestamp = Date.now().toString().slice(-4);
    const randomId = Math.random().toString(36).substr(2, 3).toUpperCase();
    const variationCount = (productForm.variations || []).length + 1;
    
    const newVariation = {
      id: generateId(),
      combination: [],
      combinationDisplay: 'Новая вариация',
      sku: `${baseSku}-CUSTOM-${timestamp}${randomId}${variationCount.toString().padStart(2, '0')}`,
      price: productForm.price || '0',
      oldPrice: productForm.oldPrice || '0',
      quantity: '10',
      weight: productForm.weight || '0',
      images: [],
      isActive: true
    };
    
    setProductForm(prev => ({
      ...prev,
      hasVariations: true,
      variations: [...(prev.variations || []), newVariation]
    }));
  };

  // Удалить вариацию
  const removeVariation = (id: string) => {
    setProductForm(prev => ({
      ...prev,
      variations: (prev.variations || []).filter((v: any) => v.id !== id)
    }));
  };

  // Обновить вариацию
  const updateVariation = (id: string, field: string, value: any) => {
    setProductForm(prev => ({
      ...prev,
      variations: (prev.variations || []).map((v: any) => 
        v.id === id ? { ...v, [field]: value } : v
      )
    }));
  };

  // Обновить изображение для вариации
  const updateVariationImage = (variationId: string, imageUrl: string) => {
    setProductForm(prev => ({
      ...prev,
      variations: (prev.variations || []).map((v: any) => 
        v.id === variationId ? { ...v, images: [imageUrl] } : v
      )
    }));
  };

  const activeCharacteristics = getActiveCharacteristics();
  const variations = productForm.variations || [];

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
            <Squares2X2Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Вариации товара</h3>
            <p className="text-sm text-gray-600">Создайте варианты товара с разными характеристиками, ценами и изображениями</p>
          </div>
        </div>

        {/* Предупреждение для опытных пользователей */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-yellow-800 mb-1">⚠️ Для опытных пользователей</h4>
              <p className="text-sm text-yellow-700">
                Эта функция предназначена для создания сложных товаров с множеством вариантов (размеры, цвета, материалы). 
                Если у вас простой товар без вариантов, используйте вкладку "Цены и статусы" для настройки обычных цен.
              </p>
            </div>
          </div>
        </div>

        {/* Активные характеристики */}
        {activeCharacteristics.length > 0 && (
          <div className="bg-white/60 rounded-lg p-4 mb-4">
            <h4 className="font-medium text-gray-800 mb-2">Доступные характеристики:</h4>
            <div className="flex flex-wrap gap-2">
              {activeCharacteristics.map(char => (
                <div key={char.id} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  {char.name}: {char.values.map((v: any) => v.name).join(', ')}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Кнопки действий */}
        <div className="flex gap-3">
          <button
            onClick={generateAllCombinations}
            disabled={isGenerating || activeCharacteristics.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? (
              <ArrowPathIcon className="w-4 h-4 animate-spin" />
            ) : (
              <ClipboardDocumentCheckIcon className="w-4 h-4" />
            )}
            Создать все комбинации
          </button>
          
          <button
            onClick={addVariation}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            Добавить вариацию
          </button>
        </div>
      </div>

      {/* Список вариаций */}
      {variations.length > 0 && (
        <div className="space-y-4">
          {variations.map((variation: any) => (
            <div key={variation.id} className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <TagIcon className="w-5 h-5 text-gray-600" />
                  <h4 className="font-medium text-gray-800">
                    {variation.combinationDisplay || 'Новая вариация'}
                  </h4>
                </div>
                <button
                  onClick={() => removeVariation(variation.id)}
                  className="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {/* SKU */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SKU (автоматически)</label>
                  <input
                    type="text"
                    value={variation.sku}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                    placeholder="SKU генерируется автоматически"
                  />
                  <p className="text-xs text-gray-500 mt-1">SKU генерируется автоматически и не может быть изменен</p>
                </div>

                {/* Цена */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Цена</label>
                  <div className="relative">
                    <CurrencyDollarIcon className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      value={variation.price}
                      onChange={(e) => updateVariation(variation.id, 'price', e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Количество */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Количество</label>
                  <input
                    type="number"
                    value={variation.quantity}
                    onChange={(e) => updateVariation(variation.id, 'quantity', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>

                {/* Изображение */}
                <div className="lg:col-span-2 xl:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Изображение для этой вариации</label>
                  <div className="flex items-center gap-4">
                    {variation.images && variation.images.length > 0 ? (
                      <img 
                        src={variation.images[0]} 
                        alt="Вариация"
                        className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                        <PhotoIcon className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1">
                      <input
                        type="url"
                        value={variation.images?.[0] || ''}
                        onChange={(e) => updateVariationImage(variation.id, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Активность */}
              <div className="mt-4 flex items-center gap-2">
                <input
                  type="checkbox"
                  id={`active-${variation.id}`}
                  checked={variation.isActive}
                  onChange={(e) => updateVariation(variation.id, 'isActive', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor={`active-${variation.id}`} className="text-sm text-gray-700">
                  Активная вариация
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Информация */}
      {activeCharacteristics.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <TagIcon className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <h4 className="font-medium text-yellow-800 mb-1">Настройте характеристики</h4>
              <p className="text-sm text-yellow-700">
                Для создания вариаций сначала настройте характеристики в разделе "Базовые свойства" или "Кастомные свойства"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}; 