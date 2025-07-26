import React, { useState, useEffect } from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import { useBot } from '@/lib/contexts/BotContext';
import { API_CONFIG } from '@/lib/config';

interface Category {
  id: number;
  name: string;
  description: string;
  is_active: boolean;
  level?: number;
}

interface BasicInfoPanelProps {
  productForm: any;
  setProductForm: (updater: (prev: any) => any) => void;
}

export const BasicInfoPanel = ({ productForm, setProductForm }: BasicInfoPanelProps) => {
  const { selectedBot } = useBot();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

  // Загрузка категорий
  useEffect(() => {
    const fetchCategories = async () => {
      if (!selectedBot) return;
      
      setLoadingCategories(true);
      try {
        const response = await fetch(`${API_CONFIG.SECURE_URL}/categories/tree?shop_id=${selectedBot.id}`, {
          credentials: 'include',
        });
        
        if (!response.ok) {
          throw new Error('Ошибка загрузки категорий');
        }
        
        const treeData = await response.json();
        
        // Преобразуем дерево в плоский список для селектора
        const flatCategories: Category[] = [];
        const traverseTree = (items: any[], level: number = 0) => {
          items.forEach((item: any) => {
            if (item.is_active) {
              flatCategories.push({
                id: item.id,
                name: '—'.repeat(level) + ' ' + item.name,
                description: item.description,
                is_active: item.is_active,
                level: level
              });
              if (item.children && item.children.length > 0) {
                traverseTree(item.children, level + 1);
              }
            }
          });
        };
        
        traverseTree(treeData);
        setCategories(flatCategories);
      } catch (error) {
        console.error('Ошибка загрузки категорий:', error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, [selectedBot]);

  // Обработка удаления изображения
  const handleRemoveImage = (indexToRemove: number) => {
    setProductForm(prev => {
      const existingPreviews = prev.image_previews || [];
      const existingFiles = prev.image_files || [];
      
      const newPreviews = existingPreviews.filter((_: any, index: number) => index !== indexToRemove);
      const newFiles = existingFiles.filter((_: any, index: number) => index !== indexToRemove);
      
      return {
        ...prev,
        image_previews: newPreviews,
        image_files: newFiles,
        // Обновляем старые поля для совместимости
        image_preview: newPreviews.length > 0 ? newPreviews[0] : null,
        image_file: newFiles.length > 0 ? newFiles[0] : null
      };
    });
  };

  // Обработка drag and drop
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      // Создаем искусственный event для handleImageSelect
      const fakeEvent = {
        target: {
          files: files
        }
      } as any;
      handleImageSelect(fakeEvent);
    }
  };

  // Обработка выбора изображений
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Проверка файлов
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        alert('Пожалуйста, выберите только изображения');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('Размер файла не должен превышать 5MB');
        return;
      }
    }

    // Создаем массивы для новых изображений
    const newPreviews: string[] = [];
    const newFiles: File[] = [];
    
    // Обрабатываем каждый файл
    let processedCount = 0;
    const totalFiles = files.length;
    
    files.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        newPreviews[index] = e.target?.result as string;
        newFiles[index] = file;
        processedCount++;
        
        // Когда все файлы обработаны, обновляем состояние
        if (processedCount === totalFiles) {
          setProductForm(prev => {
            const existingPreviews = prev.image_previews || [];
            const existingFiles = prev.image_files || [];
            
            const updatedPreviews = [...existingPreviews, ...newPreviews];
            const updatedFiles = [...existingFiles, ...newFiles];
            
            return {
              ...prev,
              image_previews: updatedPreviews,
              image_files: updatedFiles,
              // Оставляем старые поля для совместимости
              image_preview: updatedPreviews[0] || null,
              image_file: updatedFiles[0] || null
            };
          });
        }
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Информационный блок */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-1">ℹ️ Основная информация</h4>
            <p className="text-sm text-blue-700">
              Введите название, описание и загрузите изображения товара. Это базовые данные, которые увидят покупатели. 
              Можно загрузить несколько изображений - они будут показаны в галерее.
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Название товара *</label>
          <input
            type="text"
            value={productForm.name}
            onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800"
            placeholder="Введите название товара"
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Категория *</label>
          <select
            value={productForm.category_id || ''}
            onChange={(e) => setProductForm(prev => ({ ...prev, category_id: Number(e.target.value) }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800"
            disabled={loadingCategories}
          >
            <option value="">Выберите категорию</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {loadingCategories && (
            <p className="text-sm text-gray-500 mt-1">Загружаем категории...</p>
          )}
          {!loadingCategories && categories.length === 0 && (
            <p className="text-sm text-red-500 mt-1">Нет доступных категорий. Создайте категорию сначала.</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Единица измерения</label>
          <select
            value={productForm.unit}
            onChange={(e) => setProductForm(prev => ({ ...prev, unit: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800"
          >
            <option value="штука">Штука</option>
            <option value="упаковка">Упаковка</option>
            <option value="килограмм">Килограмм</option>
            <option value="литр">Литр</option>
            <option value="метр">Метр</option>
            <option value="комплект">Комплект</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Описание</label>
        <textarea
          rows={4}
          value={productForm.description}
          onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800"
          placeholder="Введите описание товара"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-4">Изображения товара</label>
        
        {/* Галерея изображений */}
        {(productForm.image_previews && productForm.image_previews.length > 0) && (
          <div className="mb-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {productForm.image_previews.map((preview: any, index: number) => (
                <div key={index} className="relative group">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 border-2 border-gray-200 hover:border-blue-400 transition-all duration-300">
                    <img
                      src={preview}
                      alt={`Превью ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Оверлей при наведении */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Индикатор главного изображения */}
                  {index === 0 && (
                    <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium shadow-lg">
                      Главное
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Стильная зона загрузки */}
        <div className="relative">
          <div 
            className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 hover:bg-blue-50/30 transition-all duration-300 group"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <PhotoIcon className="w-8 h-8 text-blue-600" />
              </div>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Добавьте изображения</h3>
              <p className="text-gray-600 mb-4">Перетащите файлы сюда или нажмите для выбора</p>
              
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                className="hidden"
                id="product-images"
              />
              <label
                htmlFor="product-images"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Выбрать файлы
              </label>
              
              <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  JPG, PNG, GIF
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Макс. 5MB
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  Несколько файлов
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {(productForm.image_files && productForm.image_files.length > 0) && (
          <div className="mt-4 flex items-center gap-2 text-sm text-green-600 bg-green-50 p-3 rounded-xl">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {(() => {
              const totalImages = productForm.image_files.length;
              return totalImages === 1 ? '1 изображение готово к загрузке' : 
                     `${totalImages} изображений готовы к загрузке`;
            })()}
          </div>
        )}
      </div>
    </div>
  );
}; 
