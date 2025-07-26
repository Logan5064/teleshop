'use client';

import React from 'react';
// @ts-ignore - временно игнорируем ошибку типов
import { BlockData, GlobalBackgroundSettings } from '@/types/blocks';

// ============ НОВЫЕ БЛОКИ из @blocks/ ============

// 📱 НОВЫЕ МЕНЮ (6 блоков) ✅
import { 
  FloatingMenu, 
  WaveMenu, 
  SegmentedMenu, 
  AnimatedMenu, 
  ShadowMenu, 
  GlowMenu 
} from '@blocks/menus';

// 🎁 НОВЫЕ СКИДКИ (6 блоков) ✅  
import {
  SpringSale,
  SaleTimer,
  PromoCode,
  ElegantOffer,
  FlashSale,
  RetroCoupon
} from '@blocks/discounts';

// 🏷️ НОВЫЕ КАТЕГОРИИ (5 блоков) ✅
import {
  VideoCardCategories,
  CarouselCategories,
  CardStyleCategories,
  ListStyleCategories,
  ImageCategories
} from '@blocks/categories';

// 🎢 НОВЫЕ СЛАЙДЕРЫ (4 блоков) ✅
import {
  Carousel3DSlider,
  VerticalSlider,
  StackSlider,
  FadeSlider
} from '@blocks/sliders';

// ============ СТАРЫЕ БЛОКИ (пока оставляем) ============
import { 
  PercentageBanner, 
  LimitedOffer, 
  SeasonalSale, 
  FreeShipping, 
  BundleOffer, 
  MemberDiscount
} from '../../../blocks/discounts';

import { BlockRendererProps } from '../types';

export default function BlockRenderer({
  blocks,
  selectedBlockIndex,
  onBlockSelect,
  globalBackground,
  currentTheme
}: BlockRendererProps) {

  const renderBlock = (block: BlockData, index: number) => {
    const isSelected = selectedBlockIndex === index;

    const blockProps = {
      onClick: () => onBlockSelect(index),
      isSelected,
      hasGlobalBackground: globalBackground?.enabled || false
    }

    // Безопасные данные блока с проверкой
    const blockData = block.data || {};

    // Дефолтные данные для меню (НОВАЯ СТРУКТУРА ✅)
    const defaultMenuItems = [
      { id: 'home', title: 'Главная', icon: '🏠' },
      { id: 'search', title: 'Поиск', icon: '🔍' },
      { id: 'favorites', title: 'Избранное', icon: '❤️' },
      { id: 'cart', title: 'Корзина', icon: '🛒' },
      { id: 'profile', title: 'Профиль', icon: '👤' }
    ];

    switch (block.type) {
      // ============ НОВЫЕ МЕНЮ (6 блоков) ✅ ============
      case 'floating-menu':
        return (
          <div className="p-4">
            <FloatingMenu 
              data={{
                items: (blockData as any).items || defaultMenuItems,
                selectedIndex: (blockData as any).selectedIndex || 0,
                primaryColor: (blockData as any).primaryColor,
                backgroundColor: (blockData as any).backgroundColor
              }}
              onItemSelected={(index) => console.log('Menu item selected:', index)}
            />
          </div>
        );
      
      case 'wave-menu':
        return (
          <div className="p-4">
            <WaveMenu 
              data={{
                items: (blockData as any).items || defaultMenuItems,
                selectedIndex: (blockData as any).selectedIndex || 0,
                primaryColor: (blockData as any).primaryColor,
                waveColor: (blockData as any).waveColor
              }}
              onItemSelected={(index) => console.log('Menu item selected:', index)}
            />
          </div>
        );
      
      case 'segmented-menu':
        return (
          <div className="p-4">
            <SegmentedMenu 
              data={{
                items: (blockData as any).items || defaultMenuItems,
                selectedIndex: (blockData as any).selectedIndex || 0,
                primaryColor: (blockData as any).primaryColor,
                backgroundColor: (blockData as any).backgroundColor
              }}
              onItemSelected={(index) => console.log('Menu item selected:', index)}
            />
          </div>
        );
      
      case 'animated-menu':
        return (
          <div className="p-4">
            <AnimatedMenu 
              data={{
                items: (blockData as any).items || defaultMenuItems,
                selectedIndex: (blockData as any).selectedIndex || 0,
                animation: (blockData as any).animation || 'bounce',
                primaryColor: (blockData as any).primaryColor
              }}
              onItemSelected={(index) => console.log('Menu item selected:', index)}
            />
          </div>
        );
      
      case 'shadow-menu':
        return (
          <div className="p-4">
            <ShadowMenu 
              data={{
                items: (blockData as any).items || defaultMenuItems,
                selectedIndex: (blockData as any).selectedIndex || 0,
                primaryColor: (blockData as any).primaryColor,
                shadowColor: (blockData as any).shadowColor
              }}
              onItemSelected={(index) => console.log('Menu item selected:', index)}
            />
          </div>
        );
      
      case 'glow-menu':
        return (
          <div className="p-4">
            <GlowMenu 
              data={{
                items: (blockData as any).items || defaultMenuItems,
                selectedIndex: (blockData as any).selectedIndex || 0,
                animation: (blockData as any).animation || 'pulse',
                primaryColor: (blockData as any).primaryColor,
                glowColor: (blockData as any).glowColor
              }}
              onItemSelected={(index) => console.log('Menu item selected:', index)}
            />
          </div>
        );

      // ============ СТАРЫЕ БЛОКИ СКИДОК (пока оставляем) ============
      case 'percentage-banner':
        return (
          <div className="p-4">
            <PercentageBanner 
              data={{
                title: (blockData as any).title || 'Супер скидка!',
                discount: (blockData as any).discount || '50%',
                description: (blockData as any).description || 'Скидка на все товары',
                primaryColor: (blockData as any).primaryColor,
                secondaryColor: (blockData as any).secondaryColor
              }}
            />
          </div>
        );

      case 'limited-offer':
        return (
          <div className="p-4">
            <LimitedOffer 
              data={{
                title: (blockData as any).title || 'Ограниченное предложение',
                discount: (blockData as any).discount || '30%',
                description: (blockData as any).description || 'Только сегодня!',
                primaryColor: (blockData as any).primaryColor
              }}
            />
          </div>
        );

      case 'seasonal-sale':
        return (
          <div className="p-4">
            <SeasonalSale 
              data={{
                title: (blockData as any).title || 'Сезонная распродажа',
                discount: (blockData as any).discount || '70%',
                description: (blockData as any).description || 'Зимняя коллекция',
                primaryColor: (blockData as any).primaryColor,
                secondaryColor: (blockData as any).secondaryColor
              }}
            />
          </div>
        );

      case 'free-shipping':
        return (
          <div className="p-4">
            <FreeShipping 
              data={{
                title: (blockData as any).title || 'Бесплатная доставка',
                discount: (blockData as any).discount || '',
                description: (blockData as any).description || 'При заказе от 2000₽',
                primaryColor: (blockData as any).primaryColor
              }}
            />
          </div>
        );

      case 'bundle-offer':
        return (
          <div className="p-4">
            <BundleOffer 
              data={{
                title: (blockData as any).title || 'Комплект со скидкой',
                discount: (blockData as any).discount || '25%',
                description: (blockData as any).description || 'При покупке 3 товаров',
                primaryColor: (blockData as any).primaryColor
              }}
            />
          </div>
        );

      case 'member-discount':
        return (
          <div className="p-4">
            <MemberDiscount 
              data={{
                title: (blockData as any).title || 'Скидка участникам',
                discount: (blockData as any).discount || '15%',
                description: (blockData as any).description || 'Эксклюзивная скидка',
                primaryColor: (blockData as any).primaryColor
              }}
            />
          </div>
        );

      // ============ НОВЫЕ БЛОКИ СКИДОК (6 блоков) ✅ ============
      case 'spring-sale':
        return (
          <div className="p-4">
            <SpringSale 
              data={{
                title: (blockData as any).title || 'Весенняя акция',
                description: (blockData as any).description || 'Встречаем весну со скидками',
                discount: (blockData as any).discount || '30%',
                primaryColor: (blockData as any).primaryColor || '#4ADE80',
                secondaryColor: (blockData as any).secondaryColor || '#86EFAC',
                code: (blockData as any).code || 'SPRING30'
              }}
              onTap={() => console.log('Spring sale clicked')}
            />
          </div>
        );

      case 'sale-timer':
        return (
          <div className="p-4">
            <SaleTimer 
              data={{
                title: (blockData as any).title || 'Финальная распродажа',
                description: (blockData as any).description || 'Скидки только сегодня',
                discount: (blockData as any).discount || '50%',
                primaryColor: (blockData as any).primaryColor || '#EF4444',
                secondaryColor: (blockData as any).secondaryColor || '#F87171',
                hours: (blockData as any).hours || 2,
                minutes: (blockData as any).minutes || 15,
                seconds: (blockData as any).seconds || 30
              }}
              onTap={() => console.log('Sale timer clicked')}
            />
          </div>
        );

      case 'promo-code':
        return (
          <div className="p-4">
            <PromoCode 
              data={{
                title: (blockData as any).title || 'Промо-код',
                description: (blockData as any).description || 'Скидка 25% на первый заказ',
                discount: (blockData as any).discount || '25%',
                primaryColor: (blockData as any).primaryColor || '#8B5CF6',
                secondaryColor: (blockData as any).secondaryColor || '#A78BFA',
                code: (blockData as any).code || 'FIRST25'
              }}
              onTap={() => console.log('Promo code clicked')}
            />
          </div>
        );

      case 'elegant-offer':
        return (
          <div className="p-4">
            <ElegantOffer 
              data={{
                title: (blockData as any).title || 'Эксклюзивное предложение',
                description: (blockData as any).description || 'Только для VIP клиентов',
                discount: (blockData as any).discount || '40%',
                primaryColor: (blockData as any).primaryColor || '#6366F1',
                secondaryColor: (blockData as any).secondaryColor || '#8B5CF6',
                buttonText: (blockData as any).buttonText || 'Получить скидку'
              }}
              onTap={() => console.log('Elegant offer clicked')}
            />
          </div>
        );

      case 'flash-sale':
        return (
          <div className="p-4">
            <FlashSale 
              data={{
                title: (blockData as any).title || '⚡ FLASH SALE',
                description: (blockData as any).description || 'Мгновенные скидки',
                discount: (blockData as any).discount || '60%',
                primaryColor: (blockData as any).primaryColor || '#F59E0B',
                secondaryColor: (blockData as any).secondaryColor || '#FDE68A',
                oldPrice: (blockData as any).oldPrice || '1999₽',
                newPrice: (blockData as any).newPrice || '799₽'
              }}
              onTap={() => console.log('Flash sale clicked')}
            />
          </div>
        );

      case 'retro-coupon':
        return (
          <div className="p-4">
            <RetroCoupon 
              data={{
                title: (blockData as any).title || 'ВИНТАЖНАЯ СКИДКА',
                description: (blockData as any).description || 'Ретро предложение',
                discount: (blockData as any).discount || '30%',
                primaryColor: (blockData as any).primaryColor || '#D97706',
                secondaryColor: (blockData as any).secondaryColor || '#FCD34D',
                validUntil: (blockData as any).validUntil || '31.12.2024',
                code: (blockData as any).code || 'RETRO30'
              }}
              onTap={() => console.log('Retro coupon clicked')}
            />
          </div>
        );

      // ============ НОВЫЕ КАТЕГОРИИ (5 блоков) ✅ ============
      case 'video-card-categories':
        return (
          <div className="p-4">
            <VideoCardCategories 
              data={{
                title: (blockData as any).title || 'Видео категории',
                categories: (blockData as any).categories,
                showCount: (blockData as any).showCount !== false
              }}
              onCategoryClick={(category) => console.log('Category clicked:', category)}
              onTap={() => console.log('Video card categories clicked')}
            />
          </div>
        );

      case 'carousel-categories':
        return (
          <div className="p-4">
            <CarouselCategories 
              data={{
                title: (blockData as any).title || 'Карусель категорий',
                categories: (blockData as any).categories,
                showCount: (blockData as any).showCount !== false
              }}
              onCategoryClick={(category) => console.log('Category clicked:', category)}
              onTap={() => console.log('Carousel categories clicked')}
            />
          </div>
        );

      case 'card-style-categories':
        return (
          <div className="p-4">
            <CardStyleCategories 
              data={{
                title: (blockData as any).title || 'Стиль карточек',
                categories: (blockData as any).categories,
                showCount: (blockData as any).showCount !== false
              }}
              onCategoryClick={(category) => console.log('Category clicked:', category)}
              onTap={() => console.log('Card style categories clicked')}
            />
          </div>
        );

      case 'list-style-categories':
        return (
          <div className="p-4">
            <ListStyleCategories 
              data={{
                title: (blockData as any).title || 'Список категорий',
                categories: (blockData as any).categories,
                showCount: (blockData as any).showCount !== false
              }}
              onCategoryClick={(category) => console.log('Category clicked:', category)}
              onTap={() => console.log('List style categories clicked')}
            />
          </div>
        );

      case 'image-categories':
        return (
          <div className="p-4">
            <ImageCategories 
              data={{
                title: (blockData as any).title || 'Изображения категорий',
                categories: (blockData as any).categories,
                showCount: (blockData as any).showCount !== false
              }}
              onCategoryClick={(category) => console.log('Category clicked:', category)}
              onTap={() => console.log('Image categories clicked')}
            />
          </div>
        );

      // ============ НОВЫЕ СЛАЙДЕРЫ (4 блока) ✅ ============
      case 'carousel-3d-slider':
        return (
          <div className="p-4">
            <Carousel3DSlider 
              data={{
                title: (blockData as any).title || '3D карусель',
                items: (blockData as any).items,
                autoplay: (blockData as any).autoplay !== false,
                showDots: (blockData as any).showDots !== false,
                duration: (blockData as any).duration || 4000
              }}
              onSlideChange={(index) => console.log('Slide changed:', index)}
              onTap={() => console.log('3D carousel clicked')}
            />
          </div>
        );

      case 'vertical-slider':
        return (
          <div className="p-4">
            <VerticalSlider 
              data={{
                title: (blockData as any).title || 'Вертикальный слайдер',
                items: (blockData as any).items,
                autoplay: (blockData as any).autoplay !== false,
                showIndicators: (blockData as any).showIndicators !== false,
                duration: (blockData as any).duration || 3500
              }}
              onSlideChange={(index) => console.log('Slide changed:', index)}
              onTap={() => console.log('Vertical slider clicked')}
            />
          </div>
        );

      case 'stack-slider':
        return (
          <div className="p-4">
            <StackSlider 
              data={{
                title: (blockData as any).title || 'Стек слайдер',
                items: (blockData as any).items,
                autoplay: (blockData as any).autoplay !== false,
                showProgress: (blockData as any).showProgress !== false,
                duration: (blockData as any).duration || 4000
              }}
              onSlideChange={(index) => console.log('Slide changed:', index)}
              onTap={() => console.log('Stack slider clicked')}
            />
          </div>
        );

      case 'fade-slider':
        return (
          <div className="p-4">
            <FadeSlider 
              data={{
                title: (blockData as any).title || 'Fade слайдер',
                items: (blockData as any).items,
                autoplay: (blockData as any).autoplay !== false,
                showDots: (blockData as any).showDots !== false,
                duration: (blockData as any).duration || 5000,
                fadeSpeed: (blockData as any).fadeSpeed || 800
              }}
              onSlideChange={(index) => console.log('Slide changed:', index)}
              onTap={() => console.log('Fade slider clicked')}
            />
          </div>
        );

      default:
        return (
          <div className="p-4 bg-gray-100 rounded-lg">
            <p className="text-gray-600">Неизвестный тип блока: {block.type}</p>
          </div>
        );
    }
  };

  return (
    <>
      {blocks.map((block, index) => (
        <div key={block.id} className={`block-wrapper ${selectedBlockIndex === index ? 'selected' : ''}`}>
          {renderBlock(block, index)}
        </div>
      ))}
    </>
  );
} 