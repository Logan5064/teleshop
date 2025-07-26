'use client';

import React from 'react';
import TelegramInlinePreview from '../../../TelegramInlinePreview';
import ProductPagePreview from '../../../product-page';
import CartPreview from '../../../CartPreview';
import ProfilePreview from '../../../ProfilePreview';
import CheckoutPreview from '../../../CheckoutPreview';
import CategoriesPreview from '../../../CategoriesPreview';
import { PreviewModesProps } from '../types';
import { usePreviewMode } from '../hooks/usePreviewMode';

export default function PreviewModes(props: PreviewModesProps) {
  console.log('🎨 PreviewModes получил designStyle:', props.designStyle);
  console.log('📱 PreviewModes получил activeTab:', props.activeTab);
  console.log('🛍️ PreviewModes получил selectedProduct:', props.selectedProduct);
  
  const isTelegramMode = props.activeTab === 'inline-settings';
  const isProductPageMode = props.activeTab === 'product-card';
  const isCartMode = props.activeTab === 'cart';
  const isProfileMode = props.activeTab === 'profile';
  const isCheckoutMode = props.activeTab === 'checkout';
  const isCategoriesMode = props.activeTab === 'categories';

  // Если ни один из специальных режимов не активен - возвращаем null (будут показаны обычные блоки)
  if (!isTelegramMode && !isProductPageMode && !isCartMode && !isProfileMode && !isCheckoutMode && !isCategoriesMode) {
    return null;
  }

  return (
    <div className="absolute inset-0 bg-white">
      {isTelegramMode && (
        <TelegramInlinePreview
          messageText={props.inlineMessageText || ''}
          buttons={props.inlineButtons || []}
          botName={props.selectedBot?.shop_name}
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
          designStyle={props.designStyle || 'classic'}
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
          showAvatar={props.profileShowAvatar ?? true}
          showName={props.profileShowName ?? true}
          showEmail={props.profileShowEmail ?? true}
          showPhone={props.profileShowPhone ?? true}
          showOrderHistory={props.profileShowOrderHistory ?? true}
          allowEdit={props.profileAllowEdit ?? false}
          profile={props.userProfile}
          botName={props.selectedBot?.shop_name}
        />
      )}
      
      {isCheckoutMode && (
        <CheckoutPreview
          requirePhone={props.checkoutRequirePhone ?? false}
          requireEmail={props.checkoutRequireEmail ?? false}
          requireAddress={props.checkoutRequireAddress ?? false}
          enableDelivery={props.checkoutEnableDelivery ?? false}
          enablePickup={props.checkoutEnablePickup ?? false}
          paymentMethod={props.checkoutPaymentMethod || 'multiple'}
          autoConfirm={props.checkoutAutoConfirm ?? false}
          items={props.checkoutItems || []}
          currency={props.checkoutCurrency || 'RUB'}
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
    </div>
  );
} 