'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '@/components/Sidebar';
import { AddProductForm } from '@/components/products';
import { useBot } from '@/lib/contexts/BotContext';
import { API_CONFIG } from '@/lib/config';
import ProductPreviewModal from '@/components/ProductPreviewModal';
import { StatsCardSkeleton, ProductCardSkeleton, ContentLoader } from '@/components/LoadingStates';

import {
  PlusIcon,
  CubeIcon,
  CheckCircleIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  CurrencyDollarIcon,
  TagIcon
} from '@heroicons/react/24/outline';

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentView, setCurrentView] = useState<'list' | 'add' | 'edit'>('list');
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [previewProduct, setPreviewProduct] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { selectedBot } = useBot();

  // Загрузка товаров
  useEffect(() => {
    const fetchProducts = async () => {
      if (!selectedBot) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_CONFIG.SECURE_URL}/products?shop_id=${selectedBot.id}`, {
          credentials: 'include',
        });
        if (!response.ok) {
          throw new Error('Ошибка загрузки товаров');
        }
        const data = await response.json();
        console.log('📦 Полученные товары:', data);
        console.log('📦 Первый товар:', data[0]);
        
        // Убеждаемся, что у всех товаров есть правильные изображения
        const productsWithImages = data.map((product: any) => ({
          ...product,
          images: product.images || [],
          image_url: product.image_url || (product.images && product.images.length > 0 ? product.images[0] : null)
        }));
        
        setProducts(productsWithImages);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки товаров');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedBot]);

  const filteredProducts = products.filter(product =>
    product.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.is_active).length;
  const totalRevenue = products.reduce((sum, p) => sum + (p.price * (p.sales || 0)), 0);
  const avgCheck = Math.round(totalRevenue / products.reduce((sum, p) => sum + (p.sales || 0), 0) || 0);

  const handleSaveProduct = async (productData: any) => {
    if (!selectedBot) {
      alert('Выберите бота для создания товара');
      return;
    }

    try {
      console.log('🛍️ Сохраняем товар с данными:', productData);
      
      // Подготавливаем данные для API в соответствии с ProductCreate моделью
      const productPayload = {
        // Основные поля
        name: productData.name,
        description: productData.description,
        price: productData.useCustomPricing && productData.customPrices?.length > 0 
          ? Number(productData.customPrices[0].price) 
          : Number(productData.price),
        old_price: Number(productData.oldPrice) || 0,
        currency: productData.currency || 'RUB',
        category_id: productData.category_id,
        shop_id: selectedBot.id,
        image_url: null, // Сначала создаем без изображения
        images: [],
        brand: productData.brand || null,
        product_type: productData.productType || 'physical',
        tags: productData.tags || [],
        unit: productData.unit || 'штука',
        sku: productData.sku || null,
        
        // Физические товары
        weight: Number(productData.weight) || 0,
        weight_unit: productData.weightUnit || 'kg',
        dimensions_length: Number(productData.dimensions?.length) || 0,
        dimensions_width: Number(productData.dimensions?.width) || 0,
        dimensions_height: Number(productData.dimensions?.height) || 0,
        dimensions_unit: productData.dimensions?.unit || 'cm',
        condition: productData.condition || 'new',
        warranty_months: Number(productData.warrantyMonths) || 0,
        material: productData.material || null,
        clothing_sizes: productData.clothingSizes || [],
        shoe_sizes: productData.shoeSizes || [],
        color: productData.color || null,
        
        // Цифровые товары
        file_size: Number(productData.fileSize) || 0,
        file_size_unit: productData.fileSizeUnit || 'MB',
        file_format: productData.fileFormat || null,
        access_duration: Number(productData.accessDuration) || 0,
        download_link: productData.downloadLink || null,
        system_requirements: productData.systemRequirements || null,
        
        // Еда
        calories: Number(productData.calories) || 0,
        spiciness: productData.spiciness || 'mild',
        cooking_time: Number(productData.cookingTime) || 0,
        ingredients: productData.ingredients || [],
        allergens: productData.allergens || [],
        portion_weight: productData.portionWeight || null,
        
        // Услуги
        service_duration: Number(productData.serviceDuration) || 0,
        service_duration_unit: productData.serviceDurationUnit || 'minutes',
        requirements: productData.requirements || null,
        included: productData.included || null,
        venue: productData.venue || null,
        duration: productData.duration || null,
        age_restrictions: productData.ageRestrictions || null,
        
        // Подписки
        subscription_features: productData.subscriptionFeatures || [],
        
        // Статусы
        is_active: productData.inStock !== undefined ? productData.inStock : true,
        is_digital: productData.productType === 'digital',
        is_new: productData.isNew || false,
        is_popular: productData.isPopular || false,
        is_on_order: productData.isOnOrder || false,
        in_stock: productData.inStock !== undefined ? productData.inStock : true,
        stock_type: productData.stockType || 'limited',
        stock_quantity: Number(productData.quantity) || 0,
        has_variants: productData.hasVariants || false,
        has_variations: productData.hasVariations || false,
        
        // Кастомные цены
        custom_prices: productData.customPrices || []
      };

      console.log('📦 Отправляем в API:', productPayload);

      // Сначала создаем товар
      const response = await fetch(`${API_CONFIG.SECURE_URL}/products`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productPayload),
      });

      if (!response.ok) {
        throw new Error('Ошибка создания товара');
      }

      const newProduct = await response.json();
      
      // Если есть изображения, загружаем их
      if (productData.image_files && productData.image_files.length > 0) {
        console.log('🖼️ Загружаем изображения для товара:', newProduct.id, productData.image_files.length);
        const imageFormData = new FormData();
        
        // Добавляем все изображения в FormData
        productData.image_files.forEach((file: File) => {
          imageFormData.append('files', file);
        });

        const imageResponse = await fetch(`${API_CONFIG.SECURE_URL}/products/upload-images?product_id=${newProduct.id}`, {
          method: 'POST',
          credentials: 'include',
          body: imageFormData,
        });

        if (imageResponse.ok) {
          const imageData = await imageResponse.json();
          console.log('✅ Изображения загружены:', imageData);
          // Обновляем товар с изображениями
          newProduct.images = imageData.uploaded_images?.map((img: any) => img.url) || [];
          newProduct.image_url = newProduct.images[0] || null;
        } else {
          console.error('❌ Ошибка загрузки изображений:', await imageResponse.text());
        }
      }
      
      setProducts(prev => [...prev, newProduct]);
      setCurrentView('list');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Ошибка создания товара');
    }
  };

  const handleCancelAdd = () => {
    setCurrentView('list');
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    setCurrentView('edit');
  };

  // Функция для загрузки всех изображений товара
  const loadProductImages = async (productId: number) => {
    try {
      const response = await fetch(`${API_CONFIG.SECURE_URL}/products/${productId}/images`, {
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`🖼️ Загружены изображения товара ${productId}:`, data);
        return data.images || [];
      } else {
        console.error(`❌ Ошибка загрузки изображений товара ${productId}`);
        return [];
      }
    } catch (error) {
      console.error(`❌ Ошибка загрузки изображений товара ${productId}:`, error);
      return [];
    }
  };

  const handleSaveEditedProduct = async (productData: any) => {
    if (!selectedBot || !editingProduct) {
      alert('Ошибка: не выбран товар для редактирования');
      return;
    }

    try {
      // Сначала обновляем данные товара
      const response = await fetch(`${API_CONFIG.SECURE_URL}/products/${editingProduct.id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: productData.name,
          description: productData.description,
          price: Number(productData.price),
          category_id: productData.category_id,
          shop_id: selectedBot.id,
          is_active: productData.inStock
        }),
      });

      if (!response.ok) {
        throw new Error('Ошибка обновления товара');
      }

      const updatedProduct = await response.json();
      
      // Если есть новые изображения, загружаем их
      if (productData.image_files && productData.image_files.length > 0) {
        console.log('🖼️ Обновляем изображения для товара:', updatedProduct.id, productData.image_files.length);
        const imageFormData = new FormData();
        
        // Добавляем все изображения в FormData
        productData.image_files.forEach((file: File) => {
          imageFormData.append('files', file);
        });

        const imageResponse = await fetch(`${API_CONFIG.SECURE_URL}/products/upload-images?product_id=${updatedProduct.id}`, {
          method: 'POST',
          credentials: 'include',
          body: imageFormData,
        });

        if (imageResponse.ok) {
          const imageData = await imageResponse.json();
          console.log('✅ Изображения обновлены:', imageData);
          // Обновляем товар с изображениями
          updatedProduct.images = imageData.uploaded_images?.map((img: any) => img.url) || [];
          updatedProduct.image_url = updatedProduct.images[0] || null;
        } else {
          console.error('❌ Ошибка обновления изображений:', await imageResponse.text());
        }
      }
      
      // Если нет новых изображений, но есть старые - загружаем их
      if (!productData.image_files || productData.image_files.length === 0) {
        const allImages = await loadProductImages(updatedProduct.id);
        updatedProduct.images = allImages;
        updatedProduct.image_url = allImages[0] || null;
      }
      
      // Обновляем список товаров
      setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
      setCurrentView('list');
      setEditingProduct(null);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Ошибка обновления товара');
    }
  };

  const handleCancelEdit = () => {
    setCurrentView('list');
    setEditingProduct(null);
  };

  const handlePreviewProduct = async (product: any) => {
    // Загружаем все изображения товара
    const allImages = await loadProductImages(product.id);
    
    const productWithImages = {
      ...product,
      all_images: allImages
    };
    
    setPreviewProduct(productWithImages);
    setIsPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setIsPreviewOpen(false);
    setPreviewProduct(null);
  };

  // Функция для получения изображения товара (приоритет: image_url > images[0])
  const getProductImage = (product: any) => {
    if (product.image_url) {
      return product.image_url;
    }
    if (product.images && product.images.length > 0) {
      return product.images[0];
    }
    return null;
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
                  <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">Товары</h1>
                </div>
                <div className="text-center py-12">
                  <CubeIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-2">Выберите бота</h3>
                  <p className="text-gray-500">Для управления товарами выберите бота в панели управления</p>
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
            {currentView === 'list' ? (
              // Список товаров
              <div className="p-6 w-full">
                <div className="flex items-center justify-between mb-8">
                  <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">Товары</h1>
                  <p className="text-sm text-gray-500">Бот: {selectedBot.shop_name}</p>
                </div>

                {loading ? (
                  <>
                    {/* Скелетоны статистических карточек */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 w-full">
                      {[...Array(4)].map((_, i) => (
                        <StatsCardSkeleton key={i} />
                      ))}
                    </div>

                    {/* Поиск и кнопки скелетон */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="h-10 bg-gray-200 rounded-lg w-80 animate-pulse"></div>
                      <div className="h-10 bg-gray-200 rounded-lg w-32 animate-pulse"></div>
                    </div>

                    {/* Скелетоны карточек товаров */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {[...Array(8)].map((_, i) => (
                        <ProductCardSkeleton key={i} />
                      ))}
                    </div>

                    {/* Центральный лоадер */}
                    <div className="mt-12">
                      <ContentLoader text="Загружаем товары..." />
                    </div>
                  </>
                ) : error ? (
                  <div className="text-center py-12">
                    <div className="text-red-500 mb-4">{error}</div>
                    <button
                      onClick={() => window.location.reload()}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                      Попробовать снова
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Статистика */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 w-full">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-gray-300/60 hover:border-gray-400/70 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-gray-600 mb-2 tracking-wide">Всего товаров</p>
                            <p className="text-3xl font-semibold text-gray-800 tracking-tight">{totalProducts}</p>
                            <p className="text-xs text-gray-500 mt-2 font-medium">В каталоге</p>
                          </div>
                          <div className="w-14 h-14 bg-gray-200/80 rounded-2xl flex items-center justify-center border border-gray-300/50">
                            <CubeIcon className="w-7 h-7 text-gray-600" />
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-gray-300/60 hover:border-gray-400/70 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-gray-600 mb-2 tracking-wide">Активные</p>
                            <p className="text-3xl font-semibold text-gray-800 tracking-tight">{activeProducts}</p>
                            <p className="text-xs text-emerald-600 mt-2 font-medium">В продаже</p>
                          </div>
                          <div className="w-14 h-14 bg-emerald-100/80 rounded-2xl flex items-center justify-center border border-emerald-300/50">
                            <CheckCircleIcon className="w-7 h-7 text-emerald-600" />
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-gray-300/60 hover:border-gray-400/70 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-gray-600 mb-2 tracking-wide">Общая выручка</p>
                            <p className="text-3xl font-semibold text-gray-800 tracking-tight">{totalRevenue.toLocaleString()} ₽</p>
                            <p className="text-xs text-gray-500 mt-2 font-medium">От продаж</p>
                          </div>
                          <div className="w-14 h-14 bg-violet-100/80 rounded-2xl flex items-center justify-center border border-violet-300/50">
                            <CurrencyDollarIcon className="w-7 h-7 text-violet-600" />
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-gray-300/60 hover:border-gray-400/70 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-gray-600 mb-2 tracking-wide">Средний чек</p>
                            <p className="text-3xl font-semibold text-gray-800 tracking-tight">{avgCheck.toLocaleString()} ₽</p>
                            <p className="text-xs text-gray-500 mt-2 font-medium">За заказ</p>
                          </div>
                          <div className="w-14 h-14 bg-orange-100/80 rounded-2xl flex items-center justify-center border border-orange-300/50">
                            <TagIcon className="w-7 h-7 text-orange-600" />
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Каталог товаров */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                      className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-gray-300/60 w-full shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-semibold text-gray-800 tracking-tight">Каталог товаров</h2>
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="text"
                              placeholder="Поиск товаров..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="pl-10 pr-4 py-2 bg-gray-100/70 rounded-xl border border-gray-300/60 focus:border-gray-500 focus:ring-0 text-gray-800 placeholder-gray-500 text-sm"
                            />
                          </div>
                          <button 
                            onClick={() => setCurrentView('add')}
                            className="inline-flex items-center gap-3 px-6 py-3 bg-gray-700 text-white rounded-xl font-medium hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
                          >
                            <PlusIcon className="w-4 h-4" />
                            Добавить товар
                          </button>
                        </div>
                      </div>

                      {filteredProducts.length === 0 ? (
                        <div className="text-center py-12">
                          <CubeIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                          <h3 className="text-lg font-medium text-gray-700 mb-2">Нет товаров</h3>
                          <p className="text-gray-500">Создайте первый товар для этого бота</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
                          {filteredProducts.map((product, index) => {
                            console.log(`📦 Товар ${product.id}:`, { 
                              name: product.name, 
                              image_url: product.image_url, 
                              images: product.images,
                              final_image: getProductImage(product)
                            });
                            return (
                              <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                                className="bg-white rounded-2xl border border-gray-200/60 hover:border-gray-300/80 transition-all duration-300 shadow-sm hover:shadow-lg overflow-hidden group"
                              >
                              {/* Изображение товара */}
                              <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                                {(() => {
                                  const imageUrl = getProductImage(product);
                                  return imageUrl ? (
                                    <img 
                                      src={imageUrl} 
                                      alt={product.name}
                                      className="w-full h-full object-cover transition-transform duration-300"
                                      onError={(e) => {
                                        console.log('Ошибка загрузки изображения:', imageUrl);
                                        e.currentTarget.style.display = 'none';
                                        // Показываем placeholder при ошибке
                                        const placeholder = e.currentTarget.nextElementSibling as HTMLElement;
                                        if (placeholder) {
                                          placeholder.style.display = 'flex';
                                        }
                                      }}
                                    />
                                  ) : null;
                                })()}
                                
                                {/* Placeholder показывается только если нет изображения */}
                                <div className={`w-full h-full flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 ${getProductImage(product) ? 'hidden' : 'flex'}`}>
                                  <div className="text-3xl mb-1">📦</div>
                                  <div className="text-xs text-gray-500 font-medium">Фото товара</div>
                                </div>
                                
                                {/* Статус товара */}
                                <div className="absolute top-2 left-2">
                                  <div className={`w-2 h-2 rounded-full ${product.is_active ? 'bg-emerald-500' : 'bg-gray-400'}`}></div>
                                </div>

                                {/* Действия при наведении */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => handlePreviewProduct(product)}
                                      className="p-1.5 bg-white/90 text-gray-700 hover:text-blue-600 rounded-md transition-colors shadow-sm"
                                    >
                                      <EyeIcon className="w-4 h-4" />
                                    </button>
                                    <button 
                                      onClick={() => handleEditProduct(product)}
                                      className="p-1.5 bg-white/90 text-gray-700 hover:text-green-600 rounded-md transition-colors shadow-sm"
                                    >
                                      <PencilIcon className="w-4 h-4" />
                                    </button>
                                    <button className="p-1.5 bg-white/90 text-gray-700 hover:text-red-600 rounded-md transition-colors shadow-sm">
                                      <TrashIcon className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Информация о товаре */}
                              <div className="p-3">
                                <h3 className="font-semibold text-gray-800 mb-1 text-sm leading-tight line-clamp-2">
                                  {product.name}
                                </h3>
                                
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-lg font-bold text-gray-900">
                                    {product.price.toLocaleString()} ₽
                                  </span>
                                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${product.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                                    {product.is_active ? 'В продаже' : 'Неактивен'}
                                  </span>
                                </div>
                                
                                {product.description && (
                                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                                    {product.description}
                                  </p>
                                )}

                                <div className="flex items-center justify-between text-xs text-gray-500">
                                  <span>ID: {product.id}</span>
                                  <span>Кат: {product.category_id}</span>
                                </div>
                              </div>
                            </motion.div>
                            );
                          })}
                        </div>
                      )}
                    </motion.div>
                  </>
                )}
              </div>
            ) : currentView === 'add' ? (
              // Форма добавления товара
              <AddProductForm
                onSave={handleSaveProduct}
                onCancel={handleCancelAdd}
              />
            ) : currentView === 'edit' && editingProduct ? (
              // Форма редактирования товара
              <AddProductForm
                onSave={handleSaveEditedProduct}
                onCancel={handleCancelEdit}
                initialProduct={editingProduct}
                isEditing={true}
              />
            ) : null}
          </div>
        </main>
      </div>

      {/* Модальное окно предпросмотра */}
      <ProductPreviewModal
        product={previewProduct}
        isOpen={isPreviewOpen}
        onClose={handleClosePreview}
      />
    </div>
  );
} 
