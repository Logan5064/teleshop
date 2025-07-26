'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tab } from '@headlessui/react';
import type { 
  ProductAttribute, 
  WeightUnit, 
  DimensionUnit, 
  FileSizeUnit, 
  ServiceDurationUnit, 
  ProductCondition, 
  SpicinesLevel,
  ProductForm 
} from '@/types/product';
import ProductModules from './modules/ProductModules';
import { ProductTypeModulesV2 } from './modules/ProductTypeModulesV2';
import { BasicInfoPanel } from './panels/BasicInfoPanel';
import { CharacteristicsPanel } from './panels/CharacteristicsPanel';
import { VariationsPanel } from './panels/VariationsPanel';
import { PricingStatusPanel } from './panels/PricingStatusPanel';
import { API_CONFIG } from '@/lib/config';
import {
  ArrowLeftIcon,
  InformationCircleIcon,
  CogIcon,
  CurrencyDollarIcon,
  TagIcon,
  CubeIcon,
  DevicePhoneMobileIcon,
  FireIcon,
  HandRaisedIcon,
  TicketIcon,
  ArrowPathIcon,
  Squares2X2Icon
} from '@heroicons/react/24/outline';

// Расширенный интерфейс для формы с дополнительными полями
interface ExtendedProductForm extends ProductForm {
  productType: string;
  sku: string;
  brand: string;
  modules: {
    clothingSizes: boolean;
    shoeSizes: boolean;
    weight: boolean;
    dimensions: boolean;
    colors: boolean;
    materials: boolean;
    condition: boolean;
    warranty: boolean;
    fileSize: boolean;
    fileFormat: boolean;
    accessDuration: boolean;
    calories: boolean;
    spiciness: boolean;
    cookingTime: boolean;
    serviceDuration: boolean;
    serviceLocation: boolean;
    eventDate: boolean;
    eventTime: boolean;
    ageRestrictions: boolean;
    subscriptionType: boolean;
    autoRenewal: boolean;
  };
  hasVariations: boolean;
  variations: Array<{
    id: string;
    combination: Array<{ attributeId: string; valueId: string; }>;
    sku: string;
    price: string;
    oldPrice: string;
    quantity: string;
    weight: string;
    images: string[];
    isActive: boolean;
  }>;
  selectedCharacteristics: Record<string, string>;
  characteristics: string;
  clothingSizes: string[];
  shoeSizes: number[];
  color: string;
  selectedColors: string[];
  selectedMaterials: string[];
  unit: string;
  stockType: string;
  downloadLink: string;
  systemRequirements: string;
  allergens: string[];
  portionWeight: string;
  requirements: string;
  included: string;
  venue: string;
  duration: string;
  ageRestrictions: string;
  subscriptionFeatures: string[];
  
  // Гибкая система продаж
  altQuantity?: number;
  altPrice?: number;
  
  // Продвинутое ценообразование через характеристики
  characteristicPrices?: Record<string, Record<string, number>>;
  
  // Кастомные цены
  customPrices?: Array<{
    id: string;
    label: string;
    price: number;
    quantity: number;
  }>;
  useCustomPricing?: boolean;
  
  // Дополнительные поля для изображений
  image_previews?: string[];
  image_files?: File[];
  image_preview?: string | null;
  image_file?: File | null;
  category_id?: number | null;
}

interface AddProductFormProps {
  onSave: (productData: any) => void;
  onCancel: () => void;
  initialProduct?: any;
  isEditing?: boolean;
}

export default function AddProductFormV2({ onSave, onCancel, initialProduct, isEditing = false }: AddProductFormProps) {
  const [activeTab, setActiveTab] = useState(0);
  
  // Состояние формы товара - соответствует интерфейсу ProductForm
  const [productForm, setProductForm] = useState<ExtendedProductForm>({
    // Основная информация
    name: '',
    description: '',
    price: 0,
    oldPrice: 0,
    currency: 'RUB',
    category: '',
    tags: [] as string[],
    images: [] as string[],
    
    // Дополнительные поля для множественных изображений
    image_previews: [] as string[],
    image_files: [] as File[],
    image_preview: null as string | null,
    image_file: null as File | null,
    
    // Характеристики  
    attributes: [] as ProductAttribute[],
    
    // Физические товары
    weight: 0,
    weightUnit: 'kg' as WeightUnit,
    dimensions: {
      length: 0,
      width: 0, 
      height: 0,
      unit: 'cm' as DimensionUnit
    },
    condition: 'new' as ProductCondition,
    warrantyMonths: 0,
    material: '',
    
    // Цифровые товары
    fileSize: 0,
    fileSizeUnit: 'MB' as FileSizeUnit,
    fileFormat: '',
    accessDuration: 0,
    
    // Еда
    calories: 0,
    spiciness: 'mild' as SpicinesLevel,
    cookingTime: 0,
    ingredients: [] as string[],
    
    // Услуги
    serviceDuration: 0,
    serviceDurationUnit: 'minutes' as ServiceDurationUnit,
    
    // Статус
    isActive: true,
    isDigital: false,
    hasVariants: false,
    stockQuantity: 0,
    inStock: true,
    isNew: false,
    isPopular: false,
    isOnOrder: false,
    quantity: 0,
    
    // Дополнительные поля (не в ProductForm, но используются в компоненте)
    productType: 'physical',
    sku: '',
    brand: '',
    modules: {
      clothingSizes: false,
      shoeSizes: false,
      weight: false,
      dimensions: false,
      colors: false,
      materials: false,
      condition: false,
      warranty: false,
      fileSize: false,
      fileFormat: false,
      accessDuration: false,
      calories: false,
      spiciness: false,
      cookingTime: false,
      serviceDuration: false,
      serviceLocation: false,
      eventDate: false,
      eventTime: false,
      ageRestrictions: false,
      subscriptionType: false,
      autoRenewal: false
    },
    hasVariations: false,
    variations: [] as Array<{
      id: string;
      combination: Array<{ attributeId: string; valueId: string; }>;
      sku: string;
      price: string;
      oldPrice: string;
      quantity: string;
      weight: string;
      images: string[];
      isActive: boolean;
    }>,
    selectedCharacteristics: {} as Record<string, string>,
    characteristics: '',
    clothingSizes: [] as string[],
    shoeSizes: [] as number[],
    color: '',
    selectedColors: [] as string[],
    selectedMaterials: [] as string[],
    unit: 'штука',
    stockType: 'limited',
    downloadLink: '',
    systemRequirements: '',
    allergens: [] as string[],
    portionWeight: '',
    requirements: '',
    included: '',
    venue: '',
    duration: '',
    ageRestrictions: '',
    subscriptionFeatures: [] as string[],
    
    // Гибкая система продаж
    altQuantity: 1,
    altPrice: 0,
    
    // Продвинутое ценообразование через характеристики
    characteristicPrices: {} as Record<string, Record<string, number>>,
    
    // Кастомные цены
    customPrices: [] as Array<{
      id: string;
      label: string;
      price: number;
      quantity: number;
    }>,
    useCustomPricing: false
  });

  // Справочник характеристик (пустой массив, пользователь создает характеристики сам)
  const [characteristicsLibrary, setCharacteristicsLibrary] = useState<any[]>([]);

  // Типы товаров
  const productTypes = [
    {
      id: 'physical',
      name: 'Физический товар',
      description: 'Одежда, техника, книги',
      icon: CubeIcon,
      color: 'bg-blue-100 text-blue-700 border-blue-300'
    },
    {
      id: 'digital',
      name: 'Цифровой товар',
      description: 'Курсы, ПО, контент',
      icon: DevicePhoneMobileIcon,
      color: 'bg-purple-100 text-purple-700 border-purple-300'
    },
    {
      id: 'food',
      name: 'Еда и напитки',
      description: 'Пицца, кофе, десерты',
      icon: FireIcon,
      color: 'bg-orange-100 text-orange-700 border-orange-300'
    },
    {
      id: 'service',
      name: 'Услуга',
      description: 'Консультации, ремонт',
      icon: HandRaisedIcon,
      color: 'bg-green-100 text-green-700 border-green-300'
    },
    {
      id: 'ticket',
      name: 'Билет/Событие',
      description: 'Мероприятия, концерты',
      icon: TicketIcon,
      color: 'bg-pink-100 text-pink-700 border-pink-300'
    },
    {
      id: 'subscription',
      name: 'Подписка',
      description: 'Членство, абонементы',
      icon: ArrowPathIcon,
      color: 'bg-indigo-100 text-indigo-700 border-indigo-300'
    }
  ];

  // Функции для работы с вариациями
  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Инициализация формы при редактировании
  useEffect(() => {
    if (isEditing && initialProduct) {
      console.log('🔄 Загружаем данные товара для редактирования:', initialProduct);
      
      // Определяем, какие модули нужно включить на основе данных
      const activeModules = {
        clothingSizes: !!(initialProduct.clothing_sizes && initialProduct.clothing_sizes.length > 0),
        shoeSizes: !!(initialProduct.shoe_sizes && initialProduct.shoe_sizes.length > 0),
        weight: !!(initialProduct.weight && initialProduct.weight > 0),
        dimensions: !!(initialProduct.dimensions_length > 0 || initialProduct.dimensions_width > 0 || initialProduct.dimensions_height > 0),
        colors: !!(initialProduct.color),
        materials: !!(initialProduct.material),
        condition: !!(initialProduct.condition && initialProduct.condition !== 'new'),
        warranty: !!(initialProduct.warranty_months && initialProduct.warranty_months > 0),
        fileSize: !!(initialProduct.file_size && initialProduct.file_size > 0),
        fileFormat: !!(initialProduct.file_format),
        accessDuration: !!(initialProduct.access_duration && initialProduct.access_duration > 0),
        calories: !!(initialProduct.calories && initialProduct.calories > 0),
        spiciness: !!(initialProduct.spiciness && initialProduct.spiciness !== 'mild'),
        cookingTime: !!(initialProduct.cooking_time && initialProduct.cooking_time > 0),
        serviceDuration: !!(initialProduct.service_duration && initialProduct.service_duration > 0),
        serviceLocation: !!(initialProduct.venue),
        eventDate: false,
        eventTime: false,
        ageRestrictions: !!(initialProduct.age_restrictions),
        subscriptionType: false,
        autoRenewal: false
      };

      setProductForm(prev => ({
        ...prev,
        // Основная информация
        name: initialProduct.name || '',
        description: initialProduct.description || '',
        price: initialProduct.price || 0,
        oldPrice: initialProduct.old_price || 0,
        currency: initialProduct.currency || 'RUB',
        category_id: initialProduct.category_id || null,
        sku: initialProduct.sku || '',
        brand: initialProduct.brand || '',
        productType: initialProduct.product_type || 'physical',
        tags: initialProduct.tags || [],
        unit: initialProduct.unit || 'штука',
        
        // Физические товары
        weight: initialProduct.weight || 0,
        weightUnit: initialProduct.weight_unit || 'kg',
        dimensions: {
          length: initialProduct.dimensions_length || 0,
          width: initialProduct.dimensions_width || 0,
          height: initialProduct.dimensions_height || 0,
          unit: initialProduct.dimensions_unit || 'cm'
        },
        condition: initialProduct.condition || 'new',
        warrantyMonths: initialProduct.warranty_months || 0,
        material: initialProduct.material || '',
        clothingSizes: initialProduct.clothing_sizes || [],
        shoeSizes: initialProduct.shoe_sizes || [],
        color: initialProduct.color || '',
        selectedColors: initialProduct.selected_colors || [],
        selectedMaterials: initialProduct.selected_materials || [],
        
        // Цифровые товары
        fileSize: initialProduct.file_size || 0,
        fileSizeUnit: initialProduct.file_size_unit || 'MB',
        fileFormat: initialProduct.file_format || '',
        accessDuration: initialProduct.access_duration || 0,
        downloadLink: initialProduct.download_link || '',
        systemRequirements: initialProduct.system_requirements || '',
        
        // Еда
        calories: initialProduct.calories || 0,
        spiciness: initialProduct.spiciness || 'mild',
        cookingTime: initialProduct.cooking_time || 0,
        ingredients: initialProduct.ingredients || [],
        allergens: initialProduct.allergens || [],
        portionWeight: initialProduct.portion_weight || '',
        
        // Услуги
        serviceDuration: initialProduct.service_duration || 0,
        serviceDurationUnit: initialProduct.service_duration_unit || 'minutes',
        requirements: initialProduct.requirements || '',
        included: initialProduct.included || '',
        venue: initialProduct.venue || '',
        duration: initialProduct.duration || '',
        ageRestrictions: initialProduct.age_restrictions || '',
        
        // Подписки
        subscriptionFeatures: initialProduct.subscription_features || [],
        
        // Статусы
        isActive: initialProduct.is_active !== undefined ? initialProduct.is_active : true,
        isDigital: initialProduct.is_digital || false,
        isNew: initialProduct.is_new || false,
        isPopular: initialProduct.is_popular || false,
        isOnOrder: initialProduct.is_on_order || false,
        inStock: initialProduct.in_stock !== undefined ? initialProduct.in_stock : true,
        stockType: initialProduct.stock_type || 'limited',
        stockQuantity: initialProduct.stock_quantity || 0,
        quantity: initialProduct.stock_quantity || 0,
        hasVariants: initialProduct.has_variants || false,
        hasVariations: initialProduct.has_variations || false,
        attributes: initialProduct.attributes || [],
        
        // Включаем модули на основе данных
        modules: activeModules,
        
        // Гибкая система продаж
        altQuantity: initialProduct.alt_quantity || 1,
        altPrice: initialProduct.alt_price || 0,
        
        // Продвинутое ценообразование через характеристики
        characteristicPrices: initialProduct.characteristic_prices || {},
        
        // Кастомные цены
        customPrices: initialProduct.custom_prices || [],
        
        // Изображения
        image_previews: [],
        image_files: [],
        image_preview: null,
        image_file: null
      }));
      
      console.log('✅ Включены модули:', activeModules);
      
      // Загружаем все изображения товара
      loadProductImages(initialProduct.id);
    }
  }, [isEditing, initialProduct]);

  // Функция для загрузки всех изображений товара
  const loadProductImages = async (productId: number) => {
    try {
      const response = await fetch(`${API_CONFIG.SECURE_URL}/products/${productId}/images`, {
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('🖼️ Загружены изображения товара:', data);
        
        setProductForm(prev => ({
          ...prev,
          image_previews: data.images || [],
          images: data.images || [], // Обновляем основной массив images
          image_files: [],
          image_preview: data.main_image || null,
          image_file: null
        }));
      } else {
        console.error('❌ Ошибка загрузки изображений товара');
        // Fallback к одному изображению из БД
        const fallbackImages = initialProduct.image_url ? [initialProduct.image_url] : [];
        setProductForm(prev => ({
          ...prev,
          image_previews: fallbackImages,
          images: fallbackImages, // Обновляем основной массив images
          image_files: [],
          image_preview: initialProduct.image_url || null,
          image_file: null
        }));
      }
    } catch (error) {
      console.error('❌ Ошибка загрузки изображений товара:', error);
      // Fallback к одному изображению из БД
      const fallbackImages = initialProduct.image_url ? [initialProduct.image_url] : [];
      setProductForm(prev => ({
        ...prev,
        image_previews: fallbackImages,
        images: fallbackImages, // Обновляем основной массив images
        image_files: [],
        image_preview: initialProduct.image_url || null,
        image_file: null
      }));
    }
  };

  // Адаптер для совместимости с ProductFormUpdater
  const productFormUpdater = (updater: (prev: ProductForm) => ProductForm) => {
    setProductForm(prevExtended => {
      const baseForm: ProductForm = {
        name: prevExtended.name,
        description: prevExtended.description,
        price: prevExtended.price,
        oldPrice: prevExtended.oldPrice,
        currency: prevExtended.currency,
        category: prevExtended.category,
        tags: prevExtended.tags,
        images: prevExtended.images,
        attributes: prevExtended.attributes,
        weight: prevExtended.weight,
        weightUnit: prevExtended.weightUnit,
        dimensions: prevExtended.dimensions,
        condition: prevExtended.condition,
        warrantyMonths: prevExtended.warrantyMonths,
        material: prevExtended.material,
        fileSize: prevExtended.fileSize,
        fileSizeUnit: prevExtended.fileSizeUnit,
        fileFormat: prevExtended.fileFormat,
        accessDuration: prevExtended.accessDuration,
        calories: prevExtended.calories,
        spiciness: prevExtended.spiciness,
        cookingTime: prevExtended.cookingTime,
        ingredients: prevExtended.ingredients,
        serviceDuration: prevExtended.serviceDuration,
        serviceDurationUnit: prevExtended.serviceDurationUnit,
        isActive: prevExtended.isActive,
        isDigital: prevExtended.isDigital,
        hasVariants: prevExtended.hasVariants,
        stockQuantity: prevExtended.stockQuantity,
        inStock: prevExtended.inStock,
        isNew: prevExtended.isNew,
        isPopular: prevExtended.isPopular,
        isOnOrder: prevExtended.isOnOrder,
        quantity: prevExtended.quantity
      };
      const updatedBase = updater(baseForm);
      return { ...prevExtended, ...updatedBase };
    });
  };

  const handleSave = () => {
    // Добавляем данные изображения к форме
    const productDataWithImage = {
      ...productForm,
      image_files: productForm.image_files || [],
      image_file: productForm.image_file, // Сохраняем для совместимости
      image_url: productForm.image_preview,
      
      // Включаем новые поля для гибкого ценообразования
      altQuantity: productForm.altQuantity || 1,
      altPrice: productForm.altPrice || 0,
      characteristicPrices: productForm.characteristicPrices || {},
      customPrices: productForm.customPrices || [],
      
      // Поля для вариаций
      hasVariations: productForm.hasVariations || false,
      variations: productForm.variations || [],
      selectedColors: productForm.selectedColors || [],
      selectedMaterials: productForm.selectedMaterials || []
    };
    onSave(productDataWithImage);
  };

  return (
    <div className="p-6 w-full">
      {/* Заголовок с кнопкой назад */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onCancel}
            className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-all duration-200"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Назад к товарам
          </button>
          <div className="w-px h-6 bg-gray-300"></div>
          <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">Добавить новый товар</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all duration-200"
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-3 bg-gray-700 text-white rounded-xl font-medium hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!productForm.name || !productForm.price || !productForm.category_id}
          >
            Сохранить товар
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/95 backdrop-blur-sm rounded-2xl border border-gray-300/60 shadow-sm"
      >
        {/* Выбор типа товара */}
        <div className="p-6 border-b border-gray-200 bg-gray-50/50 rounded-t-2xl">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Выберите тип товара</h3>
          <div className="grid grid-cols-6 gap-3">
            {productTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setProductForm(prev => ({ ...prev, productType: type.id }))}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-center ${
                    productForm.productType === type.id
                      ? type.color
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className={`w-6 h-6 mb-2 mx-auto ${
                    productForm.productType === type.id 
                      ? '' 
                      : 'text-gray-400'
                  }`} />
                  <h4 className={`font-semibold text-sm ${
                    productForm.productType === type.id 
                      ? '' 
                      : 'text-gray-900'
                  }`}>
                    {type.name}
                  </h4>
                  <p className={`text-xs mt-1 ${
                    productForm.productType === type.id 
                      ? 'opacity-80' 
                      : 'text-gray-500'
                  }`}>
                    {type.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          <Tab.Group selectedIndex={activeTab} onChange={setActiveTab}>
            <Tab.List className="flex space-x-1 bg-gray-100 p-2 rounded-xl mb-6">
              {[
                { name: 'Основное', icon: InformationCircleIcon },
                { name: 'Базовые свойства', icon: CogIcon },
                { name: 'Кастомные свойства', icon: Squares2X2Icon },
                { name: 'Вариации', icon: CubeIcon },
                { name: 'Цены и статусы', icon: CurrencyDollarIcon }
              ].map((tab, index) => (
                <Tab
                  key={tab.name}
                  className={({ selected }) =>
                    `flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium rounded-lg transition-all ${
                      selected
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`
                  }
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </Tab>
              ))}
            </Tab.List>

            <Tab.Panels className="min-h-[500px]">
              {/* Основная информация */}
              <Tab.Panel>
                <BasicInfoPanel 
                  productForm={productForm}
                  setProductForm={setProductForm}
                />
              </Tab.Panel>

              {/* Базовые свойства */}
              <Tab.Panel className="space-y-6 pb-8">
                {/* Физические товары */}
                {productForm.productType === 'physical' && (
                  <ProductModules 
                    productForm={productForm}
                    setProductForm={setProductForm}
                    generateId={generateId}
                  />
                )}

                {/* Модули настроек для всех типов товаров */}
                <ProductTypeModulesV2 
                  productForm={productForm}
                  setProductForm={setProductForm}
                  generateId={generateId}
                />
              </Tab.Panel>

              {/* Кастомные свойства */}
              <Tab.Panel>
                <CharacteristicsPanel 
                  productForm={productForm}
                  setProductForm={productFormUpdater}
                  characteristicsLibrary={characteristicsLibrary}
                  setCharacteristicsLibrary={setCharacteristicsLibrary}
                  generateId={generateId}
                />
              </Tab.Panel>

              {/* Вариации */}
              <Tab.Panel>
                <VariationsPanel 
                  productForm={productForm}
                  setProductForm={setProductForm}
                  characteristicsLibrary={characteristicsLibrary}
                  generateId={generateId}
                />
              </Tab.Panel>

              {/* Цены и статусы */}
              <Tab.Panel>
                <PricingStatusPanel 
                  productForm={productForm}
                  setProductForm={productFormUpdater}
                />
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
        </div>
      </motion.div>
    </div>
  );
} 
