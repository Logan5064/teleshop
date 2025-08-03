'use client';

import React from 'react';
import TelegramInlinePreview from '../../../TelegramInlinePreview';
import { ProductPagePreview, CartPreview, ProfilePreview, CheckoutPreview, CategoriesPreview, MenuPreview } from '../../../pages';
import { PreviewModesProps } from '../types';

export default function PreviewModes(props: PreviewModesProps) {
  const isTelegramMode = props.activeTab === 'inline-settings';
  const isProductPageMode = props.activeTab === 'product-card';
  const isCartMode = props.activeTab === 'cart';
  const isProfileMode = props.activeTab === 'profile';
  const isCheckoutMode = props.activeTab === 'checkout';
  const isCategoriesMode = props.activeTab === 'categories';
  const isMenuMode = props.activeTab === 'menu';
  
  // Если ни один из специальных режимов не активен - возвращаем null (будут показаны обычные блоки)
  if (!isTelegramMode && !isProductPageMode && !isCartMode && !isProfileMode && !isCheckoutMode && !isCategoriesMode && !isMenuMode) {
    return null;
  }

  return (
    <div className="absolute inset-0 bg-white">
      {isTelegramMode && (
        <TelegramInlinePreview
          messageText={props.inlineMessageText || ''}
          buttons={props.inlineButtons || []}
          botName={props.selectedBot?.shop_name}
          buttonsPerRow={props.buttonsPerRow || 2}
        />
      )}
      
      {isProductPageMode && (
        <ProductPagePreview
          showGallery={props.showGallery ?? true}
          showDescription={props.showDescription ?? true}
          showCharacteristics={props.showCharacteristics ?? true}
          showReviews={props.showReviews ?? true}
          showRelated={props.showRelated ?? true}
          buttonText={props.buttonText || 'Добавить в корзину'}
          buttonStyle={props.buttonStyle || 'primary'}
          designStyle={props.designStyle === 'dark-modern' ? 'classic' : (props.designStyle || 'classic')}
          product={props.selectedProduct}
          botName={props.selectedBot?.shop_name}
        />
      )}
      
      {isCartMode && (
        <CartPreview
          cartStyle={props.cartStyle || 'sidebar'}
          showQuantity={props.showQuantity ?? true}
          showTotalPrice={props.showTotalPrice ?? true}
          showContinueShopping={props.showContinueShopping ?? true}
          showEmptyCartMessage={props.showEmptyCartMessage ?? true}
          currency={props.cartCurrency || 'RUB'}
          botName={props.selectedBot?.shop_name}
        />
      )}
      
      {isProfileMode && (
        <ProfilePreview
          botName={props.selectedBot?.shop_name}
        />
      )}
      
      {isCheckoutMode && (
        <CheckoutPreview
          botName={props.selectedBot?.shop_name}
        />
      )}
      
      {isCategoriesMode && (
        <CategoriesPreview
          showImages={props.categoriesShowImages ?? true}
          showDescription={props.categoriesShowDescription ?? true}
          showProductCount={props.categoriesShowProductCount ?? true}
          showSubcategories={props.categoriesShowSubcategories ?? true}
          layoutStyle={props.categoriesLayoutStyle || 'grid'}
          columnsCount={props.categoriesColumnsCount || 2}
          enableSearch={props.categoriesEnableSearch ?? true}
          enableFilters={props.categoriesEnableFilters ?? true}
          sortBy={props.categoriesSortBy || 'name'}
          categories={props.categories || []}
          shopId={props.shopId}
          botName={props.selectedBot?.shop_name}
        />
      )}

      {isMenuMode && (
        <MenuPreview
          menuType={props.menuType || 'floating-menu'}
          menuItems={props.menuItems || []}
          menuDesign={props.menuDesign || {}}
          selectedIndex={props.menuSelectedIndex || 0}
          botName={props.selectedBot?.shop_name}
          onItemSelect={(index) => console.log('Menu item selected:', index)}
        />
      )}

    </div>
  );
} 