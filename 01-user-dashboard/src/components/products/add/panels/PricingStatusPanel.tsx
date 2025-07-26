import React, { useState } from 'react';
import { ProductFormProps } from '@/types/product';
import { 
  PlusIcon, 
  TrashIcon, 
  CurrencyDollarIcon, 
  TagIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

interface PricingStatusPanelProps extends ProductFormProps {}

interface CustomPrice {
  id: string;
  label: string;
  price: number;
  quantity: number;
}

export const PricingStatusPanel = ({ productForm, setProductForm }: PricingStatusPanelProps) => {
  // Получаем состояние из формы товара (сохраняется при смене вкладок)
  const useCustomPricing = (productForm as any).useCustomPricing || false;
  const customPrices: CustomPrice[] = (productForm as any).customPrices || [];
  
  // Получаем сохраненные шаблоны из localStorage
  const [priceTemplates, setPriceTemplates] = useState<CustomPrice[][]>(() => {
    try {
      const saved = localStorage.getItem('pricing_templates');
      if (saved) {
        return JSON.parse(saved);
      } else {
        // Создаем стандартные шаблоны при первом запуске
        const defaultTemplates = [
          [
            { id: 'default_1_1', label: '1 штука', price: 0, quantity: 1 },
            { id: 'default_1_5', label: '5 штук', price: 0, quantity: 5 },
            { id: 'default_1_10', label: '10 штук', price: 0, quantity: 10 }
          ],
          [
            { id: 'default_2_1', label: '1 пачка', price: 0, quantity: 1 },
            { id: 'default_2_3', label: '3 пачки', price: 0, quantity: 3 },
            { id: 'default_2_5', label: '5 пачек', price: 0, quantity: 5 }
          ]
        ];
        localStorage.setItem('pricing_templates', JSON.stringify(defaultTemplates));
        return defaultTemplates;
      }
    } catch {
      return [];
    }
  });

  // Функция для обновления основных полей формы
  const updateMainField = (field: string, value: any) => {
    setProductForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Функция для обновления кастомных цен
  const updateCustomPrices = (newPrices: CustomPrice[]) => {
    setProductForm(prev => {
      const newForm = {
        ...prev,
        customPrices: newPrices
      };
      
      // Если используются кастомные цены, устанавливаем основную цену равной первой кастомной цене
      if (useCustomPricing && newPrices.length > 0) {
        newForm.price = newPrices[0].price;
      }
      
      return newForm;
    });
  };

  // Добавить новую кастомную цену
  const addCustomPrice = () => {
    const newPrice: CustomPrice = {
      id: Date.now().toString(),
      label: '',
      price: 0,
      quantity: 1
    };
    updateCustomPrices([...customPrices, newPrice]);
  };

  // Удалить кастомную цену
  const removeCustomPrice = (id: string) => {
    updateCustomPrices(customPrices.filter(price => price.id !== id));
  };

  // Обновить кастомную цену
  const updateCustomPrice = (id: string, field: keyof CustomPrice, value: any) => {
    const updatedPrices = customPrices.map(price => 
      price.id === id ? { ...price, [field]: value } : price
    );
    updateCustomPrices(updatedPrices);
  };

  // Переключить режим кастомных цен
  const toggleCustomPricing = (enabled: boolean) => {
    setProductForm(prev => {
      const prevAny = prev as any;
      const newForm = {
        ...prev,
        useCustomPricing: enabled,
        customPrices: enabled ? prevAny.customPrices || [] : []
      };
      
      // Если включаем кастомные цены и есть основная цена, устанавливаем её как базовую для первой кастомной цены
      if (enabled && prev.price && (!prevAny.customPrices || prevAny.customPrices.length === 0)) {
        (newForm as any).customPrices = [{
          id: Date.now().toString(),
          label: '1 штука',
          price: prev.price,
          quantity: 1
        }];
      }
      
      // Если выключаем кастомные цены и есть кастомные цены, устанавливаем основную цену из первой кастомной цены
      if (!enabled && prevAny.customPrices && prevAny.customPrices.length > 0 && !prev.price) {
        newForm.price = prevAny.customPrices[0].price;
      }
      
      return newForm;
    });
  };

  // Сохранить текущие вариации как шаблон
  const saveAsTemplate = () => {
    if (customPrices.length === 0) {
      alert('⚠️ Нет вариаций для сохранения');
      return;
    }

    const templateName = prompt('Введите название шаблона:');
    if (!templateName) return;

    const newTemplate = customPrices.map(price => ({
      ...price,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5)
    }));

    const updatedTemplates = [...priceTemplates, newTemplate];
    setPriceTemplates(updatedTemplates);
    localStorage.setItem('pricing_templates', JSON.stringify(updatedTemplates));
    
    alert(`✅ Шаблон "${templateName}" сохранен!`);
  };

  // Применить шаблон
  const applyTemplate = (templateIndex: number) => {
    const template = priceTemplates[templateIndex];
    if (!template) return;

    const newPrices = template.map(price => ({
      ...price,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5)
    }));

    updateCustomPrices(newPrices);
    
    // Включаем режим кастомных цен
    setProductForm(prev => ({
      ...prev,
      useCustomPricing: true
    }));
  };

  // Удалить шаблон
  const deleteTemplate = (templateIndex: number) => {
    if (!confirm('Удалить этот шаблон?')) return;

    const updatedTemplates = priceTemplates.filter((_, index) => index !== templateIndex);
    setPriceTemplates(updatedTemplates);
    localStorage.setItem('pricing_templates', JSON.stringify(updatedTemplates));
  };

  return (
    <div className="space-y-8 pb-8">
      {/* Информационный блок */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <InformationCircleIcon className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-amber-800 mb-1">💰 Цены и статусы</h4>
            <p className="text-sm text-amber-700">
              Настройте основные цены или создайте несколько вариантов цен для разных объемов покупки.
            </p>
          </div>
        </div>
      </div>

      {/* Раздел цен */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <CurrencyDollarIcon className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-800">Цены</h3>
        </div>

        {/* Переключатель режима цен */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="useCustomPricing"
              checked={useCustomPricing}
              onChange={(e) => toggleCustomPricing(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="useCustomPricing" className="text-sm font-medium text-gray-700">
              Использовать варианты цен
            </label>
          </div>

          {useCustomPricing && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-700">
                Варианты цен позволяют предложить разные цены для разного количества товара (например: 1 шт., 5 шт., 10 шт.)
              </p>
              <p className="text-xs text-blue-600 mt-1">
                💡 Основная цена товара автоматически устанавливается равной первой кастомной цене
              </p>
            </div>
          )}

          {/* Шаблоны вариаций */}
          {priceTemplates.length > 0 && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-800 mb-3">📋 Сохраненные шаблоны</h4>
              <div className="space-y-2">
                {priceTemplates.map((template, index) => (
                  <div key={index} className="flex items-center justify-between bg-white rounded p-2 border">
                    <div className="flex-1">
                      <span className="text-sm text-gray-700">
                        {index === 0 ? '📦 Поштучная продажа' : 
                         index === 1 ? '📦 Пачками' : 
                         `Шаблон ${index + 1}`} ({template.length} вариант{template.length > 1 ? 'а' : ''})
                      </span>
                      <div className="text-xs text-gray-500">
                        {template.map(p => p.label).filter(Boolean).join(', ') || 'Без названий'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => applyTemplate(index)}
                        className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        Применить
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTemplate(index)}
                        className="px-2 py-1 text-xs bg-red-50 text-red-600 rounded hover:bg-red-100"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Основные цены или варианты цен */}
        {!useCustomPricing ? (
          /* Основные цены */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Цена *
              </label>
              <input
                type="number"
                value={productForm.price || ''}
                onChange={(e) => updateMainField('price', Number(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
                min="0"
                step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Старая цена
              </label>
              <input
                type="number"
                value={productForm.oldPrice || ''}
                onChange={(e) => updateMainField('oldPrice', Number(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
                min="0"
                step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Количество
              </label>
              <input
                type="number"
                value={productForm.quantity || ''}
                onChange={(e) => updateMainField('quantity', Number(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
                min="0"
              />
            </div>
          </div>
        ) : (
          /* Варианты цен */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-md font-medium text-gray-800">Варианты цен</h4>
              <div className="flex items-center gap-2">
                {customPrices.length > 0 && (
                  <button
                    type="button"
                    onClick={saveAsTemplate}
                    className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
                  >
                    💾 Сохранить шаблон
                  </button>
                )}
                <button
                  type="button"
                  onClick={addCustomPrice}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <PlusIcon className="w-4 h-4" />
                  Добавить вариант
                </button>
              </div>
            </div>

            {customPrices.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>Нет вариантов цен</p>
                <p className="text-sm">Нажмите "Добавить вариант" чтобы создать первый</p>
              </div>
            ) : (
              <div className="space-y-3">
                {customPrices.map((priceItem) => (
                  <div key={priceItem.id} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Название
                        </label>
                        <input
                          type="text"
                          value={priceItem.label}
                          onChange={(e) => updateCustomPrice(priceItem.id, 'label', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Например: 5 пачек"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Количество
                        </label>
                        <input
                          type="number"
                          value={priceItem.quantity}
                          onChange={(e) => updateCustomPrice(priceItem.id, 'quantity', Number(e.target.value) || 1)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="1"
                          min="1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Цена
                        </label>
                        <input
                          type="number"
                          value={priceItem.price}
                          onChange={(e) => updateCustomPrice(priceItem.id, 'price', Number(e.target.value) || 0)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="0"
                          min="0"
                          step="0.01"
                        />
                      </div>

                      <div className="flex items-end">
                        <button
                          type="button"
                          onClick={() => removeCustomPrice(priceItem.id)}
                          className="w-full px-3 py-2 bg-red-50 text-red-600 border border-red-200 rounded-md hover:bg-red-100 transition-colors"
                        >
                          <TrashIcon className="w-4 h-4 mx-auto" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Раздел статусов */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <TagIcon className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-800">Статусы товара</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="inStock"
                checked={productForm.inStock || false}
                onChange={(e) => updateMainField('inStock', e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="inStock" className="text-sm font-medium text-gray-700">
                В наличии
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="isNew"
                checked={productForm.isNew || false}
                onChange={(e) => updateMainField('isNew', e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="isNew" className="text-sm font-medium text-gray-700">
                Новинка
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="isPopular"
                checked={productForm.isPopular || false}
                onChange={(e) => updateMainField('isPopular', e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="isPopular" className="text-sm font-medium text-gray-700">
                Популярный
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="isOnOrder"
                checked={productForm.isOnOrder || false}
                onChange={(e) => updateMainField('isOnOrder', e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="isOnOrder" className="text-sm font-medium text-gray-700">
                Под заказ
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 