'use client';

import { useState, useEffect } from 'react';
import { Category, CategoryTreeItem } from '../types/categories';
import { API_CONFIG } from '../lib/config';

interface CategoryFormData {
  name: string;
  description?: string;
  parent_id?: number | null;
}

interface UseCategoriesProps {
  shopId: number | null;
}

interface UseCategoriesReturn {
  // Состояние данных
  categories: Category[];
  categoryTree: CategoryTreeItem[];
  isLoading: boolean;
  error: string | null;
  
  // Состояние UI
  expandedCategories: Set<number>;
  selectedCategories: Set<number>;
  isSelectionMode: boolean;
  
  // Действия с данными
  toggleExpanded: (categoryId: number) => void;
  selectCategory: (categoryId: number) => void;
  selectAll: () => void;
  setSelectionMode: (enabled: boolean) => void;
  clearSelection: () => void;
  setError: (error: string | null) => void;
  
  // API операции
  createCategory: (data: CategoryFormData, parentId?: number | null, imageFile?: File | null) => Promise<void>;
  updateCategory: (updatedCategory: Category) => void;
  deleteCategory: (categoryId: number) => Promise<void>;
  toggleCategoryStatus: (categoryId: number, isActive: boolean) => Promise<void>;
  bulkDelete: () => Promise<void>;
  bulkStatusChange: (isActive: boolean) => Promise<void>;
  reloadData: () => Promise<void>;
}

export function useCategories({ shopId }: UseCategoriesProps): UseCategoriesReturn {
  // Состояние данных
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryTree, setCategoryTree] = useState<CategoryTreeItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Состояние UI
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set());
  const [selectedCategories, setSelectedCategories] = useState<Set<number>>(new Set());
  const [isSelectionMode, setIsSelectionMode] = useState(false);

  // 🔄 ФУНКЦИЯ ДЛЯ ИЗВЛЕЧЕНИЯ ВСЕХ КАТЕГОРИЙ ИЗ ДЕРЕВА
  const extractCategoriesFromTree = (tree: CategoryTreeItem[]): Category[] => {
    const allCategories: Category[] = [];
    console.log(`🔄 Начинаем извлечение категорий из дерева с ${tree.length} корневыми элементами`);
    
    const processItems = (items: CategoryTreeItem[], parentId: number | null = null) => {
      items.forEach(item => {
        console.log(`🔄 Обрабатываем категорию ID:${item.id} "${item.name}" parentId:${parentId}`);
        // Создаем Category объект из TreeItem
        const category: Category = {
          id: item.id,
          name: item.name,
          description: item.description || '',
          shop_id: shopId || 0,
          parent_id: parentId,
          level: item.level,
          image_url: item.image_url,
          image_storage_id: null,
          icon: null,
          is_active: true,
          sort_order: 0,
          products_count: item.products_count,
          children_count: item.children?.length || 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          can_have_children: item.level < 3,
          full_path: []
        };
        
        allCategories.push(category);
        
        // Рекурсивно обрабатываем детей
        if (item.children && item.children.length > 0) {
          processItems(item.children, item.id);
        }
      });
    };
    
    processItems(tree);
    console.log(`🔄 Извлечение завершено: ${allCategories.length} категорий`);
    return allCategories;
  };

  // 🔥 ФУНКЦИЯ ДЛЯ АВТОМАТИЧЕСКОГО РАСКРЫТИЯ ВСЕХ КАТЕГОРИЙ С ДЕТЬМИ
  const expandAllCategoriesWithChildren = (tree: CategoryTreeItem[]): Set<number> => {
    const toExpand = new Set<number>();
    
    const processItems = (items: CategoryTreeItem[]) => {
      items.forEach(item => {
        // Если у категории есть дети - раскрываем её
        if (item.children && item.children.length > 0) {
          toExpand.add(item.id);
          // Рекурсивно обрабатываем детей
          processItems(item.children);
        }
      });
    };
    
    processItems(tree);
    console.log('🌳 Автоматически раскрываем категории с детьми:', Array.from(toExpand));
    return toExpand;
  };

  // 📊 ЗАГРУЗКА ДАННЫХ
  const loadCategories = async () => {
    if (!shopId) {
      setIsLoading(false);
      return;
    }
    
    try {
      setIsLoading(true);
      console.log(`✅✅✅ SYNC SCRIPT ACTIVE! - Загружаем дерево категорий для магазина ${shopId}`);
      
      // Загружаем только дерево категорий
      const treeResponse = await fetch(`${API_CONFIG.SECURE_URL}/categories/tree?shop_id=${shopId}`, {
        credentials: 'include',
      });
      
      if (!treeResponse.ok) {
        throw new Error('Ошибка загрузки дерева категорий');
      }
      
      const treeData = await treeResponse.json();
      setCategoryTree(treeData);
      console.log(`🌳 Загружено дерево с ${treeData.length} корневыми категориями`);
      
      // Извлекаем все категории из дерева
      console.log(`🔄 ВЫЗЫВАЕМ extractCategoriesFromTree с данными:`, treeData);
      const allCategories = extractCategoriesFromTree(treeData);
      console.log(`🔄 РЕЗУЛЬТАТ extractCategoriesFromTree:`, allCategories);
      setCategories(allCategories);
      console.log(`📋 Извлечено ${allCategories.length} категорий из дерева`);
      console.log(`📋 Категории:`, allCategories.map(c => `ID:${c.id} "${c.name}"`));
      
      // 🔥 АВТОМАТИЧЕСКИ РАСКРЫВАЕМ ВСЕ КАТЕГОРИИ С ДЕТЬМИ
      const autoExpanded = expandAllCategoriesWithChildren(treeData);
      
      // Пытаемся восстановить из localStorage, но если там пусто - используем автораскрытие
      let finalExpanded = autoExpanded;
      
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(`expandedCategories_shop_${shopId}`);
        if (saved) {
          try {
            const savedIds = JSON.parse(saved);
            if (Array.isArray(savedIds) && savedIds.length > 0) {
              finalExpanded = new Set(savedIds);
              console.log(`💾 Восстановлено из localStorage:`, savedIds);
            } else {
              console.log(`🚀 localStorage пуст, используем автораскрытие`);
            }
          } catch (error) {
            console.error('❌ Ошибка парсинга localStorage:', error);
          }
        } else {
          console.log(`🚀 localStorage отсутствует, используем автораскрытие`);
        }
      }
      
      setExpandedCategories(finalExpanded);
      
    } catch (err) {
      console.error('❌ Ошибка загрузки категорий:', err);
      setError('Ошибка загрузки категорий');
    } finally {
      setIsLoading(false);
    }
  };

  // ⚡ ЗАГРУЖАЕМ ДАННЫЕ ПРИ ИЗМЕНЕНИИ shopId
  useEffect(() => {
    loadCategories();
  }, [shopId]);

  // 🔄 ПЕРЕКЛЮЧЕНИЕ РАСКРЫТИЯ КАТЕГОРИИ
  const toggleExpanded = (categoryId: number) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
        console.log(`🔽 Сворачиваем категорию ${categoryId}`);
      } else {
        newSet.add(categoryId);
        console.log(`🔼 Раскрываем категорию ${categoryId}`);
      }
      
      // Сохраняем в localStorage
      if (typeof window !== 'undefined' && shopId) {
        localStorage.setItem(`expandedCategories_shop_${shopId}`, JSON.stringify(Array.from(newSet)));
      }
      
      return newSet;
    });
  };

  // ✅ ВЫБОР КАТЕГОРИИ
  const selectCategory = (categoryId: number) => {
    setSelectedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
        console.log(`❌ Отменяем выбор категории ${categoryId}`);
      } else {
        newSet.add(categoryId);
        console.log(`✅ Выбираем категорию ${categoryId}`);
      }
      return newSet;
    });
  };

  // 🔄 ВЫБРАТЬ ВСЕ КАТЕГОРИИ
  const selectAll = () => {
    const allIds = categories.map(cat => cat.id);
    setSelectedCategories(new Set(allIds));
    console.log(`✅ Выбрано все категории: ${allIds.length}`);
  };

  // 🔄 ОЧИСТИТЬ ВЫБОР
  const clearSelection = () => {
    setSelectedCategories(new Set());
    console.log(`❌ Очищен выбор категорий`);
  };

  // 🔄 РЕЖИМ ВЫБОРА
  const setSelectionMode = (enabled: boolean) => {
    setIsSelectionMode(enabled);
    if (!enabled) {
      clearSelection();
    }
    console.log(`🔄 Режим выбора: ${enabled ? 'включен' : 'выключен'}`);
  };

  // 🆕 СОЗДАНИЕ КАТЕГОРИИ
  const createCategory = async (data: CategoryFormData, parentId?: number | null, imageFile?: File | null) => {
    if (!shopId) return;

    try {
      setError(null);
      
      const categoryData = {
        name: data.name,
        description: data.description || '',
        shop_id: shopId,
        parent_id: parentId || null,
        is_active: true,
      };

      const response = await fetch(`${API_CONFIG.SECURE_URL}/categories`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(categoryData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Ошибка создания категории');
      }

      // Перезагружаем данные
      await loadCategories();
      
    } catch (err) {
      console.error('❌ Ошибка создания категории:', err);
      setError(err instanceof Error ? err.message : 'Ошибка создания категории');
      throw err;
    }
  };

  // 🔄 ОБНОВЛЕНИЕ КАТЕГОРИИ
  const updateCategory = (updatedCategory: Category) => {
    // Обновляем массив категорий
    setCategories(prev => prev.map(cat => 
      cat.id === updatedCategory.id ? updatedCategory : cat
    ));
    
    // Обновляем дерево категорий
    const updateCategoryInTree = (items: CategoryTreeItem[]): CategoryTreeItem[] => {
      return items.map(item => {
        if (item.id === updatedCategory.id) {
          return {
            ...item,
            name: updatedCategory.name,
            description: updatedCategory.description,
            image_url: updatedCategory.image_url,
            is_active: updatedCategory.is_active,
            products_count: updatedCategory.products_count,
            children_count: updatedCategory.children_count,
            updated_at: updatedCategory.updated_at
          };
        }
        
        // Рекурсивно обновляем дочерние элементы
        if (item.children && item.children.length > 0) {
          return {
            ...item,
            children: updateCategoryInTree(item.children)
          };
        }
        
        return item;
      });
    };
    
    setCategoryTree(prev => updateCategoryInTree(prev));
    console.log(`🔄 Обновлена категория ${updatedCategory.id} в дереве и массиве`);
  };

  // 🗑️ УДАЛЕНИЕ КАТЕГОРИИ
  const deleteCategory = async (categoryId: number) => {
    if (!shopId) return;

    try {
      setError(null);
      
      const response = await fetch(`${API_CONFIG.SECURE_URL}/categories/${categoryId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Ошибка удаления категории');
      }

      // Перезагружаем данные
      await loadCategories();
      
    } catch (err) {
      console.error('❌ Ошибка удаления категории:', err);
      setError(err instanceof Error ? err.message : 'Ошибка удаления категории');
      throw err;
    }
  };

  // 🔄 ПЕРЕКЛЮЧЕНИЕ СТАТУСА
  const toggleCategoryStatus = async (categoryId: number, isActive: boolean) => {
    if (!shopId) return;

    try {
      setError(null);
      
      const response = await fetch(`${API_CONFIG.SECURE_URL}/categories/${categoryId}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ is_active: isActive }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Ошибка изменения статуса');
      }

      // Перезагружаем данные
      await loadCategories();
      
    } catch (err) {
      console.error('❌ Ошибка изменения статуса:', err);
      setError(err instanceof Error ? err.message : 'Ошибка изменения статуса');
      throw err;
    }
  };

  // 🗑️ МАССОВОЕ УДАЛЕНИЕ
  const bulkDelete = async () => {
    if (selectedCategories.size === 0) return;

    try {
      setError(null);
      
      const promises = Array.from(selectedCategories).map(id => 
        deleteCategory(id)
      );
      
      await Promise.all(promises);
      clearSelection();
      
    } catch (err) {
      console.error('❌ Ошибка массового удаления:', err);
      setError('Ошибка массового удаления');
      throw err;
    }
  };

  // 🔄 МАССОВОЕ ИЗМЕНЕНИЕ СТАТУСА
  const bulkStatusChange = async (isActive: boolean) => {
    if (selectedCategories.size === 0) return;

    try {
      setError(null);
      
      const promises = Array.from(selectedCategories).map(id => 
        toggleCategoryStatus(id, isActive)
      );
      
      await Promise.all(promises);
      clearSelection();
      
    } catch (err) {
      console.error('❌ Ошибка массового изменения статуса:', err);
      setError('Ошибка массового изменения статуса');
      throw err;
    }
  };

  // 🔄 ПЕРЕЗАГРУЗКА ДАННЫХ
  const reloadData = async () => {
    await loadCategories();
  };

  return {
    // Состояние данных
    categories,
    categoryTree,
    isLoading,
    error,
    
    // Состояние UI
    expandedCategories,
    selectedCategories,
    isSelectionMode,
    
    // Действия с данными
    toggleExpanded,
    selectCategory,
    selectAll,
    setSelectionMode,
    clearSelection,
    setError,
    
    // API операции
    createCategory,
    updateCategory,
    deleteCategory,
    toggleCategoryStatus,
    bulkDelete,
    bulkStatusChange,
    reloadData,
  };
} 