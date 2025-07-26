'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '@/components/Sidebar';
import { useBot } from '@/lib/contexts/BotContext';
import { useCategories } from '@/hooks/useCategories';
import { StatsCardSkeleton, CompactCardSkeleton, ContentLoader } from '@/components/LoadingStates';
import EditCategoryModal from '@/components/modals/EditCategoryModal';
import CreateCategoryModal from '@/components/modals/CreateCategoryModal';
import BulkActionsPanel from '@/components/categories/BulkActionsPanel';
import CategoryTree from '@/components/categories/CategoryTree';
import { Category } from '@/types/categories';
import {
  TagIcon,
  ShoppingBagIcon,
  RectangleGroupIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

export default function CategoriesPage() {
  console.log('🔥 HOT RELOAD TEST - Categories page loaded');
  const { selectedBot } = useBot();
  
  // Хук для управления категориями
  const {
    categories,
    categoryTree,
    isLoading,
    error,
    expandedCategories,
    selectedCategories,
    isSelectionMode,
    toggleExpanded,
    selectCategory,
    selectAll,
    setSelectionMode,
    clearSelection,
    setError,
    createCategory,
    updateCategory,
    deleteCategory,
    toggleCategoryStatus,
    bulkDelete,
    bulkStatusChange,
  } = useCategories({ shopId: selectedBot?.id || null });

  // Локальное состояние для модальных окон
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [selectedParent, setSelectedParent] = useState<Category | null>(null);

  // Статистика
  const totalCategories = categories.length;
  const activeCategories = categories.filter(c => c.is_active).length;
  const totalProducts = categories.reduce((sum, c) => sum + c.products_count, 0);
  const rootCategories = categories.filter(c => c.parent_id === null);

  // Обработчики модальных окон
  const handleCreateCategory = () => {
    setSelectedParent(null);
    setShowCreateModal(true);
  };

  const handleCreateSubcategory = (parentId: number) => {
    const parent = categories.find(c => c.id === parentId);
    setSelectedParent(parent || null);
    setShowCreateModal(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setShowEditModal(true);
  };

  const handleCloseCreateModal = () => {
    setShowCreateModal(false);
    setSelectedParent(null);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingCategory(null);
  };

  const handleSaveCategory = async (data: any, parentId?: number | null, imageFile?: File | null) => {
    await createCategory(data, parentId, imageFile);
    handleCloseCreateModal();
  };

  const handleUpdateCategory = (updatedCategory: Category) => {
    updateCategory(updatedCategory);
    handleCloseEditModal();
  };

  // Обработчики массовых действий
  const handleToggleSelectionMode = () => {
    setSelectionMode(!isSelectionMode);
    if (isSelectionMode) {
      clearSelection();
    }
  };

  const handleBulkActivate = async () => {
    try {
      await bulkStatusChange(true);
    } catch (error) {
      console.error('Error in bulk activate:', error);
    }
  };

  const handleBulkDeactivate = async () => {
    try {
      await bulkStatusChange(false);
    } catch (error) {
      console.error('Error in bulk deactivate:', error);
    }
  };

  const handleBulkDelete = async () => {
    try {
      await bulkDelete();
    } catch (error) {
      console.error('Error in bulk delete:', error);
    }
  };

  // Если нет выбранного бота
  if (!selectedBot) {
    return (
      <div className="ts-page-bg">
        <div className="flex h-screen">
          <Sidebar />
          <main className="ts-main-content">
            <div className="ts-container">
              <div className="p-6 w-full">
                <div className="flex items-center justify-between mb-8">
                  <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">Категории</h1>
                </div>
                <div className="text-center py-12">
                  <RectangleGroupIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-2">Выберите бота</h3>
                  <p className="text-gray-500">Для управления категориями выберите бота в панели управления</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="ts-page-bg">
      <div className="flex h-screen">
        <Sidebar />
        <main className="ts-main-content">
          <div className="ts-container">
            <div className="p-6 w-full">
              {/* Заголовок */}
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">Категории</h1>
              </div>

              {/* Уведомления об ошибках */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                  <ExclamationTriangleIcon className="w-6 h-6 text-red-500" />
                  <div>
                    <h3 className="font-medium text-red-800">Ошибка</h3>
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                  <button
                    onClick={() => setError(null)}
                    className="ml-auto text-red-500 hover:text-red-700"
                  >
                    <CheckCircleIcon className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Статистика */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {isLoading ? (
                  <>
                    <StatsCardSkeleton />
                    <StatsCardSkeleton />
                    <StatsCardSkeleton />
                    <StatsCardSkeleton />
                  </>
                ) : (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl border border-gray-300/60 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Всего категорий</p>
                          <p className="text-2xl font-bold text-gray-900">{totalCategories}</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                          <RectangleGroupIcon className="w-6 h-6 text-blue-600" />
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl border border-gray-300/60 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Активных</p>
                          <p className="text-2xl font-bold text-gray-900">{activeCategories}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                          <CheckCircleIcon className="w-6 h-6 text-green-600" />
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl border border-gray-300/60 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Корневых</p>
                          <p className="text-2xl font-bold text-gray-900">{rootCategories.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
                          <TagIcon className="w-6 h-6 text-purple-600" />
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl border border-gray-300/60 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Товаров</p>
                          <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
                        </div>
                        <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
                          <ShoppingBagIcon className="w-6 h-6 text-orange-600" />
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </div>

              {/* Основной контент */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-gray-300/60 w-full shadow-sm"
              >
                {/* Панель массовых действий */}
                <BulkActionsPanel
                  isSelectionMode={isSelectionMode}
                  selectedCount={selectedCategories.size}
                  totalCount={categories.length}
                  onToggleSelectionMode={handleToggleSelectionMode}
                  onSelectAll={selectAll}
                  onBulkActivate={handleBulkActivate}
                  onBulkDeactivate={handleBulkDeactivate}
                  onBulkDelete={handleBulkDelete}
                  onCancelSelection={clearSelection}
                  onCreateCategory={handleCreateCategory}
                />

                {/* Дерево категорий */}
                {isLoading ? (
                  <div className="space-y-4">
                    <CompactCardSkeleton />
                    <CompactCardSkeleton />
                    <CompactCardSkeleton />
                  </div>
                ) : (
                  <CategoryTree
                    categoryTree={categoryTree}
                    categories={categories}
                    expandedCategories={expandedCategories}
                    selectedCategories={selectedCategories}
                    isSelectionMode={isSelectionMode}
                    onToggleExpanded={toggleExpanded}
                    onSelectCategory={selectCategory}
                    onCreateSubcategory={handleCreateSubcategory}
                    onEditCategory={handleEditCategory}
                    onDeleteCategory={deleteCategory}
                    onToggleStatus={toggleCategoryStatus}
                  />
                )}
              </motion.div>
            </div>
          </div>
        </main>
      </div>

      {/* Модальные окна */}
      <CreateCategoryModal
        isOpen={showCreateModal}
        onClose={handleCloseCreateModal}
        onSave={handleSaveCategory}
        parentCategory={selectedParent}
        categories={categories}
      />

      {editingCategory && (
        <EditCategoryModal
          isOpen={showEditModal}
          onClose={handleCloseEditModal}
          category={editingCategory}
          onSave={handleUpdateCategory}
        />
      )}
    </div>
  );
} 
