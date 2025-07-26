'use client'

import React from 'react'

interface CategoriesSettingsProps {
  showImages?: boolean
  showDescription?: boolean
  showProductCount?: boolean
  showSubcategories?: boolean
  layoutStyle?: 'grid' | 'list' | 'cards'
  columnsCount?: number
  enableSearch?: boolean
  enableFilters?: boolean
  sortBy?: 'name' | 'count' | 'custom'
  onShowImagesChange?: (show: boolean) => void
  onShowDescriptionChange?: (show: boolean) => void
  onShowProductCountChange?: (show: boolean) => void
  onShowSubcategoriesChange?: (show: boolean) => void
  onLayoutStyleChange?: (style: 'grid' | 'list' | 'cards') => void
  onColumnsCountChange?: (count: number) => void
  onEnableSearchChange?: (enable: boolean) => void
  onEnableFiltersChange?: (enable: boolean) => void
  onSortByChange?: (sortBy: 'name' | 'count' | 'custom') => void
}

export default function CategoriesSettings({
  showImages = true,
  showDescription = true,
  showProductCount = true,
  showSubcategories = true,
  layoutStyle = 'grid',
  columnsCount = 2,
  enableSearch = true,
  enableFilters = true,
  sortBy = 'custom',
  onShowImagesChange,
  onShowDescriptionChange,
  onShowProductCountChange,
  onShowSubcategoriesChange,
  onLayoutStyleChange,
  onColumnsCountChange,
  onEnableSearchChange,
  onEnableFiltersChange,
  onSortByChange
}: CategoriesSettingsProps) {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* 📂 ЗАГОЛОВОК */}
      <div className="p-6 border-b border-gray-200/80 bg-gradient-to-b from-white to-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg ring-1 ring-blue-500/20">
            <span className="text-white text-lg">📂</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Категории товаров</h3>
            <p className="text-sm text-gray-500">Настройка отображения категорий</p>
          </div>
        </div>
      </div>

      {/* 📝 КОНТЕНТ */}
      <div className="flex-1 overflow-y-auto">
        {/* ВНЕШНИЙ ВИД */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Внешний вид
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Изображения категорий</span>
                <p className="text-sm text-gray-500">Показывать картинки для каждой категории</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showImages}
                  onChange={(e) => onShowImagesChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Описание категорий</span>
                <p className="text-sm text-gray-500">Показывать краткое описание</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showDescription}
                  onChange={(e) => onShowDescriptionChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Количество товаров</span>
                <p className="text-sm text-gray-500">Показывать счетчик товаров в категории</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showProductCount}
                  onChange={(e) => onShowProductCountChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Подкатегории</span>
                <p className="text-sm text-gray-500">Показывать вложенные категории</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSubcategories}
                  onChange={(e) => onShowSubcategoriesChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* МАКЕТ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Макет отображения
            </h4>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Стиль отображения</label>
              <div className="space-y-3">
                {[
                  { id: 'grid', name: 'Сетка', desc: 'Категории в виде сетки' },
                  { id: 'list', name: 'Список', desc: 'Категории одна под другой' },
                  { id: 'cards', name: 'Карточки', desc: 'Категории в виде карточек' }
                ].map((layout) => (
                  <button
                    key={layout.id}
                    onClick={() => onLayoutStyleChange?.(layout.id as 'grid' | 'list' | 'cards')}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                      layoutStyle === layout.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">{layout.name}</div>
                        <div className="text-sm text-gray-500">{layout.desc}</div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        layoutStyle === layout.id
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {layoutStyle === layout.id && (
                          <div className="w-full h-full rounded-full bg-white scale-50"></div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {(layoutStyle === 'grid' || layoutStyle === 'cards') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Количество колонок: {columnsCount}
                </label>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={columnsCount}
                  onChange={(e) => onColumnsCountChange?.(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ФУНКЦИОНАЛЬНОСТЬ */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Функциональность
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Поиск по категориям</span>
                <p className="text-sm text-gray-500">Поле для поиска категорий</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableSearch}
                  onChange={(e) => onEnableSearchChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900">Фильтры категорий</span>
                <p className="text-sm text-gray-500">Кнопки фильтрации (Все, Популярные, Новые)</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableFilters}
                  onChange={(e) => onEnableFiltersChange?.(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* СОРТИРОВКА */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Сортировка
            </h4>
          </div>
          <div className="space-y-3">
            {[
              { id: 'custom', name: 'По умолчанию', desc: 'Порядок как в админке' },
              { id: 'name', name: 'По названию', desc: 'Алфавитный порядок' },
              { id: 'count', name: 'По количеству товаров', desc: 'Сначала с большим количеством' }
            ].map((sort) => (
              <button
                key={sort.id}
                onClick={() => onSortByChange?.(sort.id as 'name' | 'count' | 'custom')}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  sortBy === sort.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{sort.name}</div>
                    <div className="text-sm text-gray-500">{sort.desc}</div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    sortBy === sort.id
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {sortBy === sort.id && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ПРЕВЬЮ */}
        <div className="p-6 bg-gray-50/50">
          <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
            <span className="text-blue-500">👁️</span>
            Предварительный просмотр
          </h5>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Изображения</span>
                <span className={showImages ? 'text-green-600' : 'text-gray-400'}>
                  {showImages ? '✓ Включены' : '✗ Отключены'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Описания</span>
                <span className={showDescription ? 'text-green-600' : 'text-gray-400'}>
                  {showDescription ? '✓ Включены' : '✗ Отключены'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Счетчик товаров</span>
                <span className={showProductCount ? 'text-green-600' : 'text-gray-400'}>
                  {showProductCount ? '✓ Включен' : '✗ Отключен'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Подкатегории</span>
                <span className={showSubcategories ? 'text-green-600' : 'text-gray-400'}>
                  {showSubcategories ? '✓ Включены' : '✗ Отключены'}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Макет</span>
                  <span className="text-gray-900 font-medium">
                    {layoutStyle === 'grid' ? `Сетка ${columnsCount} кол.` : 
                     layoutStyle === 'list' ? 'Список' : 
                     layoutStyle === 'cards' ? `Карточки ${columnsCount} кол.` : 'Неизвестно'}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Поиск</span>
                <span className={enableSearch ? 'text-green-600' : 'text-gray-400'}>
                  {enableSearch ? '✓ Включен' : '✗ Отключен'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Фильтры</span>
                <span className={enableFilters ? 'text-green-600' : 'text-gray-400'}>
                  {enableFilters ? '✓ Включены' : '✗ Отключены'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Сортировка</span>
                <span className="text-gray-900 font-medium">
                  {sortBy === 'custom' ? 'По умолчанию' : 
                   sortBy === 'name' ? 'По названию' : 'По количеству'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 