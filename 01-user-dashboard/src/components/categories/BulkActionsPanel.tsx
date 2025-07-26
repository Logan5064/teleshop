'use client';

import { PlusIcon } from '@heroicons/react/24/outline';

interface BulkActionsPanelProps {
  isSelectionMode: boolean;
  selectedCount: number;
  totalCount: number;
  onToggleSelectionMode: () => void;
  onSelectAll: () => void;
  onBulkActivate: () => void;
  onBulkDeactivate: () => void;
  onBulkDelete: () => void;
  onCancelSelection: () => void;
  onCreateCategory: () => void;
}

export default function BulkActionsPanel({
  isSelectionMode,
  selectedCount,
  totalCount,
  onToggleSelectionMode,
  onSelectAll,
  onBulkActivate,
  onBulkDeactivate,
  onBulkDelete,
  onCancelSelection,
  onCreateCategory
}: BulkActionsPanelProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-semibold text-gray-800 tracking-tight">
          Категории
        </h2>
        {isSelectionMode && selectedCount > 0 && (
          <span className="text-sm text-gray-600 bg-blue-50 px-3 py-1 rounded-full">
            Выбрано: {selectedCount}
          </span>
        )}
      </div>
      
      <div className="flex items-center gap-2">
        {!isSelectionMode ? (
          <>
            <button
              onClick={onToggleSelectionMode}
              className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <input type="checkbox" className="w-4 h-4" readOnly />
              Выбрать
            </button>
            <button
              onClick={onCreateCategory}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <PlusIcon className="w-4 h-4" />
              Добавить категорию
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onSelectAll}
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {selectedCount === totalCount ? 'Снять все' : 'Выбрать все'}
            </button>
            
            {selectedCount > 0 && (
              <>
                <button
                  onClick={onBulkActivate}
                  className="px-3 py-2 text-sm text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-colors"
                >
                  Активировать
                </button>
                <button
                  onClick={onBulkDeactivate}
                  className="px-3 py-2 text-sm text-yellow-600 hover:text-yellow-800 hover:bg-yellow-50 rounded-lg transition-colors"
                >
                  Деактивировать
                </button>
                <button
                  onClick={onBulkDelete}
                  className="px-3 py-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                >
                  Удалить ({selectedCount})
                </button>
              </>
            )}
            
            <button
              onClick={onCancelSelection}
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Отмена
            </button>
          </>
        )}
      </div>
    </div>
  );
} 