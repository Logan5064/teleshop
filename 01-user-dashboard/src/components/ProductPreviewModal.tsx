import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import ProductPreviewSlider from './ProductPreviewSlider';

interface ProductPreviewModalProps {
  product: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductPreviewModal({ product, isOpen, onClose }: ProductPreviewModalProps) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Предпросмотр товара</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Product Details */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Левая колонка - Изображения */}
            <div>
              <ProductPreviewSlider product={product} />
            </div>

            {/* Правая колонка - Информация */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4">
                <span className="text-2xl font-bold text-green-600">
                  {product.price ? `${product.price} ₽` : 'Цена не указана'}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.is_active 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {product.is_active ? 'В наличии' : 'Не активен'}
                </span>
              </div>

              {/* Additional Info */}
              <div className="space-y-6 pt-4 border-t">
                {/* Основная информация */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      ID товара
                    </label>
                    <p className="text-sm text-gray-600">{product.id}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Категория
                    </label>
                    <p className="text-sm text-gray-600">
                      {product.category_id ? `ID: ${product.category_id}` : 'Не указана'}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Артикул
                    </label>
                    <p className="text-sm text-gray-600">{product.sku || 'Не указан'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Бренд
                    </label>
                    <p className="text-sm text-gray-600">{product.brand || 'Не указан'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Количество
                    </label>
                    <p className="text-sm text-gray-600">{product.stock_quantity || 0} {product.unit || 'шт'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Тип товара
                    </label>
                    <p className="text-sm text-gray-600">
                      {product.product_type === 'physical' ? 'Физический' : 
                       product.product_type === 'digital' ? 'Цифровой' : 
                       product.product_type === 'food' ? 'Еда' : 
                       product.product_type === 'service' ? 'Услуга' : 
                       product.product_type || 'Физический'}
                    </p>
                  </div>
                </div>

                {/* Характеристики товара */}
                {(product.weight > 0 || product.material || product.color || product.condition !== 'new') && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Характеристики</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {product.weight > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Вес
                          </label>
                          <p className="text-sm text-gray-600">{product.weight} {product.weight_unit || 'кг'}</p>
                        </div>
                      )}
                      {product.material && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Материал
                          </label>
                          <p className="text-sm text-gray-600">{product.material}</p>
                        </div>
                      )}
                      {product.color && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Цвет
                          </label>
                          <p className="text-sm text-gray-600">{product.color}</p>
                        </div>
                      )}
                      {product.condition && product.condition !== 'new' && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Состояние
                          </label>
                          <p className="text-sm text-gray-600">
                            {product.condition === 'used' ? 'Б/У' : 
                             product.condition === 'refurbished' ? 'Восстановленный' : 
                             product.condition === 'defective' ? 'С дефектом' : 
                             product.condition}
                          </p>
                        </div>
                      )}
                      {(product.dimensions_length > 0 || product.dimensions_width > 0 || product.dimensions_height > 0) && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Габариты
                          </label>
                          <p className="text-sm text-gray-600">
                            {product.dimensions_length || 0}×{product.dimensions_width || 0}×{product.dimensions_height || 0} {product.dimensions_unit || 'см'}
                          </p>
                        </div>
                      )}
                      {product.warranty_months > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Гарантия
                          </label>
                          <p className="text-sm text-gray-600">{product.warranty_months} мес</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Размеры */}
                {((product.clothing_sizes && product.clothing_sizes.length > 0) || 
                  (product.shoe_sizes && product.shoe_sizes.length > 0)) && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Размеры</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {product.clothing_sizes && product.clothing_sizes.length > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Размеры одежды
                          </label>
                          <p className="text-sm text-gray-600">{product.clothing_sizes.join(', ')}</p>
                        </div>
                      )}
                      {product.shoe_sizes && product.shoe_sizes.length > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Размеры обуви
                          </label>
                          <p className="text-sm text-gray-600">{product.shoe_sizes.join(', ')}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Цифровые товары */}
                {product.product_type === 'digital' && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Цифровой товар</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {product.file_size > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Размер файла
                          </label>
                          <p className="text-sm text-gray-600">{product.file_size} {product.file_size_unit || 'MB'}</p>
                        </div>
                      )}
                      {product.file_format && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Формат файла
                          </label>
                          <p className="text-sm text-gray-600">{product.file_format}</p>
                        </div>
                      )}
                      {product.access_duration > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Длительность доступа
                          </label>
                          <p className="text-sm text-gray-600">{product.access_duration} дней</p>
                        </div>
                      )}
                      {product.system_requirements && (
                        <div className="col-span-2">
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Системные требования
                          </label>
                          <p className="text-sm text-gray-600">{product.system_requirements}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Еда */}
                {product.product_type === 'food' && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Еда и напитки</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {product.calories > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Калории
                          </label>
                          <p className="text-sm text-gray-600">{product.calories} ккал</p>
                        </div>
                      )}
                      {product.cooking_time > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Время готовки
                          </label>
                          <p className="text-sm text-gray-600">{product.cooking_time} мин</p>
                        </div>
                      )}
                      {product.portion_weight && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Вес порции
                          </label>
                          <p className="text-sm text-gray-600">{product.portion_weight}</p>
                        </div>
                      )}
                      {product.spiciness && product.spiciness !== 'mild' && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Острота
                          </label>
                          <p className="text-sm text-gray-600">
                            {product.spiciness === 'mild' ? 'Не острое' : 
                             product.spiciness === 'medium' ? 'Средне' : 
                             product.spiciness === 'hot' ? 'Острое' : 
                             product.spiciness === 'very_hot' ? 'Очень острое' : 
                             product.spiciness}
                          </p>
                        </div>
                      )}
                      {product.ingredients && product.ingredients.length > 0 && (
                        <div className="col-span-2">
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Ингредиенты
                          </label>
                          <p className="text-sm text-gray-600">{product.ingredients.join(', ')}</p>
                        </div>
                      )}
                      {product.allergens && product.allergens.length > 0 && (
                        <div className="col-span-2">
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Аллергены
                          </label>
                          <p className="text-sm text-gray-600">{product.allergens.join(', ')}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Услуги */}
                {product.product_type === 'service' && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Услуга</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {product.service_duration > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Длительность
                          </label>
                          <p className="text-sm text-gray-600">
                            {product.service_duration} {product.service_duration_unit === 'minutes' ? 'мин' : 
                                                         product.service_duration_unit === 'hours' ? 'ч' : 
                                                         product.service_duration_unit === 'days' ? 'дн' : 
                                                         product.service_duration_unit || 'мин'}
                          </p>
                        </div>
                      )}
                      {product.venue && (
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Место проведения
                          </label>
                          <p className="text-sm text-gray-600">{product.venue}</p>
                        </div>
                      )}
                      {product.requirements && (
                        <div className="col-span-2">
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Требования
                          </label>
                          <p className="text-sm text-gray-600">{product.requirements}</p>
                        </div>
                      )}
                      {product.included && (
                        <div className="col-span-2">
                          <label className="block text-xs font-medium text-gray-500 mb-1">
                            Включено
                          </label>
                          <p className="text-sm text-gray-600">{product.included}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Теги */}
                {product.tags && product.tags.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Теги</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag: string, index: number) => (
                        <span key={index} className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Системная информация */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">
                      Создан
                    </label>
                    <p className="text-sm text-gray-600">
                      {product.created_at ? new Date(product.created_at).toLocaleDateString('ru-RU') : 'Не указано'}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">
                      Обновлен
                    </label>
                    <p className="text-sm text-gray-600">
                      {product.updated_at ? new Date(product.updated_at).toLocaleDateString('ru-RU') : 'Не указано'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
} 