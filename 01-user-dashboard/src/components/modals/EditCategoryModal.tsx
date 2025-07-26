'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  XMarkIcon,
  PhotoIcon,
  TrashIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { API_CONFIG } from '@/lib/config';

interface Category {
  id: number;
  name: string;
  description: string;
  shop_id: number;
  parent_id: number | null;
  level: number;
  image_url: string | null;
  image_storage_id: string | null;
  icon: string | null;
  is_active: boolean;
  sort_order: number;
  products_count: number;
  children_count: number;
  created_at: string;
  updated_at: string;
  can_have_children: boolean;
  full_path: string[];
}

interface EditCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: Category;
  onSave: (updatedCategory: Category) => void;
}

export default function EditCategoryModal({
  isOpen,
  onClose,
  category,
  onSave
}: EditCategoryModalProps) {
  const [formData, setFormData] = useState({
    name: category.name,
    description: category.description || '',
    is_active: category.is_active
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [deletingImage, setDeletingImage] = useState(false);

  // Сброс состояния при открытии модального окна
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: category.name,
        description: category.description || '',
        is_active: category.is_active
      });
      setImageFile(null);
      setImagePreview(null);
      setError(null);
      setSuccess(null);
    }
  }, [isOpen, category]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Проверка типа файла
      if (!file.type.startsWith('image/')) {
        setError('Пожалуйста, выберите изображение');
        return;
      }
      
      // Проверка размера файла (макс 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Размер файла не должен превышать 5MB');
        return;
      }

      setImageFile(file);
      
      // Создаем превью
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  // Убираем старый обработчик загрузки - теперь все происходит в handleSubmit

  const handleImageDelete = async () => {
    if (!category.image_storage_id) return;

    setDeletingImage(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/categories/${category.id}/image`,
        {
          method: 'DELETE',
          credentials: 'include',
        }
      );

      if (!response.ok) {
        throw new Error('Ошибка удаления изображения');
      }

      setSuccess('Изображение успешно удалено');
      
      // Обновляем данные категории
      const updatedCategory = { ...category, image_url: null, image_storage_id: null };
      onSave(updatedCategory);
      
    } catch (error) {
      setError('Ошибка удаления изображения');
      console.error('Image delete error:', error);
    } finally {
      setDeletingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setError('Название категории обязательно');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      let updatedCategory = { ...category };
      
      // Сначала загружаем изображение, если оно выбрано
      if (imageFile) {
        const formDataImage = new FormData();
        formDataImage.append('file', imageFile);

        const imageResponse = await fetch(
          `/api/categories/upload-image?category_id=${category.id}`,
          {
            method: 'POST',
            credentials: 'include',
            body: formDataImage,
          }
        );

        if (!imageResponse.ok) {
          throw new Error('Ошибка загрузки изображения');
        }

        const imageData = await imageResponse.json();
        updatedCategory.image_url = imageData.image_url;
        updatedCategory.image_storage_id = imageData.image_storage_id;
      }

      // Теперь обновляем данные категории
      const response = await fetch(`/api/categories/${category.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Ошибка обновления категории');
      }

      const categoryData = await response.json();
      
      // Объединяем данные категории и изображения
      const finalCategory = {
        ...categoryData,
        image_url: updatedCategory.image_url,
        image_storage_id: updatedCategory.image_storage_id
      };

      setSuccess('Категория успешно обновлена');
      onSave(finalCategory);
      
      // Сбрасываем изображение после успешного сохранения
      setImageFile(null);
      setImagePreview(null);
      
      // Закрываем модальное окно через 500ms
      setTimeout(() => {
        onClose();
      }, 500);
      
    } catch (error) {
      setError('Ошибка обновления категории');
      console.error('Category update error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Заголовок */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Редактировать категорию
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <XMarkIcon className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Уведомления */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
              <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
              <span className="text-sm text-red-700">{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-green-500" />
              <span className="text-sm text-green-700">{success}</span>
            </div>
          )}

          {/* Форма */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Название */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Название категории *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Название категории"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Описание */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Описание
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Описание категории"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Активность */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="is_active"
                checked={formData.is_active}
                onChange={handleInputChange}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <label className="text-sm font-medium text-gray-700">
                Категория активна
              </label>
            </div>

            {/* Изображение */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Изображение категории
              </label>
              
              {/* Текущее изображение */}
              {category.image_url && !imagePreview && (
                <div className="mb-3 relative">
                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="w-full h-32 object-cover rounded-lg border border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={handleImageDelete}
                    disabled={deletingImage}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 disabled:opacity-50"
                  >
                    {deletingImage ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <TrashIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}

              {/* Превью нового изображения */}
              {imagePreview && (
                <div className="mb-3 relative">
                  <img
                    src={imagePreview}
                    alt="Превью"
                    className="w-full h-32 object-cover rounded-lg border border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview(null);
                    }}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Загрузка изображения */}
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                  id="category-image"
                />
                <label
                  htmlFor="category-image"
                  className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer flex items-center gap-2"
                >
                  <PhotoIcon className="w-4 h-4" />
                  {imageFile ? 'Изменить изображение' : 'Выбрать изображение'}
                </label>
                
                {imageFile && (
                  <span className="text-sm text-gray-500">
                    Изображение будет загружено при сохранении
                  </span>
                )}
              </div>
            </div>

            {/* Кнопки */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {imageFile ? 'Загрузка и сохранение...' : 'Сохранение...'}
                  </>
                ) : (
                  imageFile ? 'Загрузить и сохранить' : 'Сохранить'
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
} 