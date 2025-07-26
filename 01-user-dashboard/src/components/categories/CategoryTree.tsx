'use client';

import React from 'react';
import { Category, CategoryTreeItem } from '../../types/categories';
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  ArchiveBoxIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  RectangleGroupIcon,
  PhotoIcon,
  FolderIcon,
  FolderOpenIcon
} from '@heroicons/react/24/outline';

interface CategoryTreeProps {
  categoryTree: CategoryTreeItem[];
  categories: Category[];
  expandedCategories: Set<number>;
  selectedCategories: Set<number>;
  isSelectionMode: boolean;
  onToggleExpanded: (categoryId: number) => void;
  onSelectCategory: (categoryId: number) => void;
  onCreateSubcategory: (parentId: number) => void;
  onEditCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: number) => void;
  onToggleStatus: (categoryId: number, isActive: boolean) => void;
}

export default function CategoryTree({
  categoryTree,
  categories,
  expandedCategories,
  selectedCategories,
  isSelectionMode,
  onToggleExpanded,
  onSelectCategory,
  onCreateSubcategory,
  onEditCategory,
  onDeleteCategory,
  onToggleStatus
}: CategoryTreeProps) {

  // 🔍 Создать Category объект из TreeItem напрямую
  const createCategoryFromTreeItem = (item: CategoryTreeItem): Category => {
    return {
      id: item.id,
      name: item.name,
      description: item.description || '',
      shop_id: 4, // Хардкодим для shop_id=4
      parent_id: null,
      level: item.level,
      image_url: item.image_url,
      image_storage_id: null,
      icon: null,
      is_active: item.is_active, // Используем реальный статус
      sort_order: 0,
      products_count: item.products_count,
      children_count: item.children?.length || 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      can_have_children: item.level < 3,
      full_path: []
    };
  };

  // 🌳 РЕНДЕР ЭЛЕМЕНТА ДЕРЕВА
  const renderCategoryItem = (item: CategoryTreeItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedCategories.has(item.id);
    const isSelected = selectedCategories.has(item.id);
    
    // Создаем Category объект из TreeItem
    const category = createCategoryFromTreeItem(item);
    console.log(`✅ Рендерим категорию ID:${item.id} "${item.name}" из дерева`);

    console.log(`🔍 Рендерим категорию ID:${item.id} "${item.name}" level:${level} hasChildren:${hasChildren} isExpanded:${isExpanded}`);

    return (
      <div key={item.id} className="select-none">
        {/* 📋 ОСНОВНАЯ СТРОКА КАТЕГОРИИ */}
        <div 
          className={`group flex items-center px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
            isSelected ? 'bg-blue-50 border-blue-200' : ''
          } ${!category.is_active ? 'opacity-60 bg-gray-50' : ''}`}
          style={{ paddingLeft: `${16 + level * 24}px` }}
        >
          {/* ✅ Чекбокс для выбора (только в режиме выбора) */}
          {isSelectionMode && (
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onSelectCategory(item.id)}
              className="mr-3 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
          )}

          {/* 🔽🔼 Стрелка для раскрытия/скрытия (только если есть дети) */}
          {hasChildren ? (
            <button
              onClick={() => {
                console.log(`🔄 Переключаем раскрытие категории ID:${item.id} "${item.name}"`);
                onToggleExpanded(item.id);
              }}
              className="mr-2 p-1 hover:bg-gray-200 rounded transition-colors"
              title={isExpanded ? 'Свернуть' : 'Развернуть'}
            >
              {isExpanded ? (
                <ChevronDownIcon className="w-4 h-4 text-gray-600" />
              ) : (
                <ChevronRightIcon className="w-4 h-4 text-gray-600" />
              )}
            </button>
          ) : (
            <div className="w-6 h-6 mr-2" /> // Пустое место для выравнивания
          )}

          {/* 🖼️ Иконка категории */}
          <div className="mr-3 flex-shrink-0">
            {item.image_url ? (
              <img 
                src={item.image_url} 
                alt={item.name}
                className="w-8 h-8 object-cover rounded-lg border border-gray-200"
              />
            ) : (
              <div className="w-8 h-8 flex items-center justify-center">
                {item.icon ? (
                  <span className="text-lg">{item.icon}</span>
                ) : hasChildren ? (
                  isExpanded ? (
                    <FolderOpenIcon className="w-6 h-6 text-blue-500" />
                  ) : (
                    <FolderIcon className="w-6 h-6 text-blue-500" />
                  )
                ) : (
                  <PhotoIcon className="w-6 h-6 text-gray-400" />
                )}
              </div>
            )}
          </div>

          {/* 📝 Информация о категории */}
          <div className="flex-1 min-w-0">
            {/* Название и статус */}
            <div className="flex items-center gap-2 mb-1">
              <h3 className={`font-semibold truncate ${
                level === 0 ? 'text-lg' : level === 1 ? 'text-base' : 'text-sm'
              } ${!category.is_active ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                {item.name}
              </h3>
              
              {/* Статус активности */}
              {!category.is_active && (
                <span className="px-2 py-1 text-xs bg-red-100 text-red-600 rounded-full">
                  Неактивна
                </span>
              )}
              
              {/* Количество детей */}
              {hasChildren && (
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                  {item.children.length} {item.children.length === 1 ? 'подкатегория' : 'подкатегорий'}
                </span>
              )}
            </div>
            
            {/* Описание (если есть) */}
            {item.description && (
              <p className="text-sm text-gray-500 truncate mb-1">
                {item.description}
              </p>
            )}
            
            {/* Количество товаров */}
            <p className="text-xs text-gray-500">
              Товаров: {item.products_count || 0} • Уровень: {item.level}
            </p>
          </div>

          {/* 🔧 Кнопки действий (показываются при наведении) */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {/* Создать подкатегорию (до 3 уровня) */}
            {level < 2 && (
              <button
                onClick={() => onCreateSubcategory(item.id)}
                className="p-1 hover:bg-blue-100 rounded text-blue-600 transition-colors"
                title="Создать подкатегорию"
              >
                <PlusIcon className="w-4 h-4" />
              </button>
            )}

            {/* Редактировать */}
            <button
              onClick={() => onEditCategory(category)}
              className="p-1 hover:bg-blue-100 rounded text-blue-600 transition-colors"
              title="Редактировать"
            >
              <PencilIcon className="w-4 h-4" />
            </button>

            {/* Активировать/деактивировать */}
            <button
              onClick={() => onToggleStatus(item.id, !category.is_active)}
              className={`p-1 rounded transition-colors ${
                category.is_active 
                  ? 'hover:bg-orange-100 text-orange-600' 
                  : 'hover:bg-green-100 text-green-600'
              }`}
              title={category.is_active ? 'Деактивировать' : 'Активировать'}
            >
              {category.is_active ? (
                <ArchiveBoxIcon className="w-4 h-4" />
              ) : (
                <CheckCircleIcon className="w-4 h-4" />
              )}
            </button>

            {/* Удалить */}
            <button
              onClick={() => onDeleteCategory(item.id)}
              className="p-1 hover:bg-red-100 rounded text-red-600 transition-colors"
              title="Удалить"
            >
              <TrashIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 🌲 ПОДКАТЕГОРИИ (рендерятся только если категория раскрыта и есть дети) */}
        {hasChildren && isExpanded && (
          <div className="bg-gray-50/50">
            {item.children.map(child => renderCategoryItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  // 📋 ПУСТОЕ СОСТОЯНИЕ
  if (!categoryTree || categoryTree.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12">
        <div className="text-center">
          <RectangleGroupIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Нет категорий
          </h3>
          <p className="text-gray-600">
            Создайте первую категорию для вашего магазина
          </p>
        </div>
      </div>
    );
  }

  // 🌳 ОСНОВНОЙ РЕНДЕР ДЕРЕВА
  console.log(`🌳 Рендерим дерево категорий: ${categoryTree.length} корневых элементов`);
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="divide-y divide-gray-100">
        {categoryTree.map(item => renderCategoryItem(item, 0))}
      </div>
    </div>
  );
} 