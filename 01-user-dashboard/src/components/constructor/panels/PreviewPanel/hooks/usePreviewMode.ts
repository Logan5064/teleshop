import { SettingsTabType } from '../../../ActionPanel';

export const usePreviewMode = (activeTab?: SettingsTabType) => {
  // 📱 ПРОВЕРКА РЕЖИМОВ ПРЕВЬЮ - точная копия из оригинала
  const isTelegramMode = activeTab === 'inline-settings';
  const isProductPageMode = activeTab === 'product-card';
  const isCartMode = activeTab === 'cart';
  const isProfileMode = activeTab === 'profile';
  const isCheckoutMode = activeTab === 'checkout';
  const isCategoriesMode = activeTab === 'categories';

  return {
    isTelegramMode,
    isProductPageMode,
    isCartMode,
    isProfileMode,
    isCheckoutMode,
    isCategoriesMode
  };
}; 