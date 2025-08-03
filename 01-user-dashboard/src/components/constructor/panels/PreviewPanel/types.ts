import { BlockData } from '@/types/blocks';
import { GlobalBackgroundSettings } from '@/types/constructor';
import { InlineButton } from '../../TelegramInlinePreview';
import { ProductInfo } from '../../ProductPagePreview';
import { CartItem } from '../../CartPreview';
import { UserProfile } from '../../ProfilePreview';
import { CheckoutItem } from '../../CheckoutPreview';
import { CategoryItem } from '../../CategoriesPreview';
import { SettingsTabType } from '../ActionPanel';

// Основной интерфейс PreviewPanel - ТОЧНАЯ КОПИЯ
export interface PreviewPanelProps {
  blocks: BlockData[];
  onBlocksReorder: (newBlocks: BlockData[]) => void;
  onBlockSelect: (index: number) => void;
  selectedBlockIndex: number | null;
  onBlockDelete: (index: number) => void;
  onBlockDuplicate: (index: number) => void;
  onBlockDrop: (blockType: string) => void;
  globalBackground?: GlobalBackgroundSettings;
  // 📱 НОВЫЕ ПРОПСЫ ДЛЯ ИНЛАЙН ПРЕВЬЮ
  activeTab?: SettingsTabType;
  onTabChange?: (tab: SettingsTabType) => void;
  inlineMessageText?: string;
  inlineButtons?: InlineButton[];
  selectedInlineItem?: string | null;
  buttonsPerRow?: number;
  onInlineButtonClick?: (buttonId: string) => void;
  onInlineMessageClick?: () => void;
  // 📱 НОВЫЕ ПРОПСЫ ДЛЯ СТРАНИЦЫ ТОВАРА
  selectedProduct?: any;
  productInfo?: ProductInfo;
  showGallery?: boolean;
  showDescription?: boolean;
  showCharacteristics?: boolean;
  showReviews?: boolean;
  showRelated?: boolean;
  buttonText?: string;
  buttonStyle?: 'primary' | 'secondary' | 'outline';
  designStyle?: 'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern'; // Новый проп для дизайна
  // Page Settings (меню и другие настройки страниц)
  pageSettings?: {
    menu?: {
      enabled: boolean;
      type: string;
      items: any[];
      design: any;
    };
    [key: string]: any;
  };
  
  // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ КОРЗИНЫ
  cartStyle?: 'sidebar' | 'modal';
  showQuantity?: boolean;
  showTotalPrice?: boolean;
  showContinueShopping?: boolean;
  showEmptyCartMessage?: boolean;
  cartCurrency?: string;
  cartItems?: CartItem[];
  
  // 👤 НОВЫЕ ПРОПСЫ ДЛЯ ПРОФИЛЯ
  profileShowAvatar?: boolean;
  profileShowName?: boolean;
  profileShowEmail?: boolean;
  profileShowPhone?: boolean;
  profileShowOrderHistory?: boolean;
  profileAllowEdit?: boolean;
  userProfile?: UserProfile;
  
  // 🛒 НОВЫЕ ПРОПСЫ ДЛЯ ОФОРМЛЕНИЯ ЗАКАЗА
  checkoutRequirePhone?: boolean;
  checkoutRequireEmail?: boolean;
  checkoutRequireAddress?: boolean;
  checkoutEnableDelivery?: boolean;
  checkoutEnablePickup?: boolean;
  checkoutPaymentMethod?: 'multiple' | 'card' | 'cash';
  checkoutAutoConfirm?: boolean;
  checkoutItems?: CheckoutItem[];
  checkoutCurrency?: string;
  
  // 📂 НОВЫЕ ПРОПСЫ ДЛЯ КАТЕГОРИЙ
  categoriesShowImages?: boolean;
  categoriesShowDescription?: boolean;
  categoriesShowProductCount?: boolean;
  categoriesShowSubcategories?: boolean;
  categoriesLayoutStyle?: 'grid' | 'list' | 'cards';
  categoriesColumnsCount?: number;
  categoriesEnableSearch?: boolean;
  categoriesEnableFilters?: boolean;
  categoriesSortBy?: 'name' | 'count' | 'custom';
  categories?: CategoryItem[];
  
  // 🏪 ОБЩИЕ ПРОПСЫ
  shopId?: number;
  selectedBot?: any;
}

// Типы для внутренних компонентов
export interface BlockRendererProps {
  blocks: BlockData[];
  selectedBlockIndex: number | null;
  onBlockSelect: (index: number) => void;
  globalBackground?: GlobalBackgroundSettings;
  currentTheme: 'light' | 'dark';
}

export interface PhoneFrameProps {
  children: React.ReactNode;
  currentTheme: 'light' | 'dark';
  onThemeToggle: () => void;
  globalBackground?: GlobalBackgroundSettings;
  // Drag & Drop
  isDragOver: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDragEnter: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  // Page Settings (меню и другие настройки страниц)
  pageSettings?: {
    menu?: {
      enabled: boolean;
      type: string;
      items: any[];
      design: any;
    };
    [key: string]: any;
  };
}

export interface PreviewModesProps {
  activeTab?: SettingsTabType;
  // Инлайн превью
  inlineMessageText?: string;
  inlineButtons?: InlineButton[];
  selectedBot?: any;
  buttonsPerRow?: number;
  // Страница товара
  selectedProduct?: any;
  showGallery?: boolean;
  showDescription?: boolean;
  showCharacteristics?: boolean;
  showReviews?: boolean;
  showRelated?: boolean;
  buttonText?: string;
  buttonStyle?: 'primary' | 'secondary' | 'outline';
  designStyle?: 'classic' | 'minimal' | 'card' | 'premium' | 'dark-modern'; // Добавляем designStyle
  // Корзина
  cartStyle?: 'sidebar' | 'modal';
  showQuantity?: boolean;
  showTotalPrice?: boolean;
  showContinueShopping?: boolean;
  showEmptyCartMessage?: boolean;
  cartCurrency?: string;
  cartItems?: CartItem[];
  // Профиль
  profileShowAvatar?: boolean;
  profileShowName?: boolean;
  profileShowEmail?: boolean;
  profileShowPhone?: boolean;
  profileShowOrderHistory?: boolean;
  profileAllowEdit?: boolean;
  userProfile?: UserProfile;
  // Заказ
  checkoutRequirePhone?: boolean;
  checkoutRequireEmail?: boolean;
  checkoutRequireAddress?: boolean;
  checkoutEnableDelivery?: boolean;
  checkoutEnablePickup?: boolean;
  checkoutPaymentMethod?: 'multiple' | 'card' | 'cash';
  checkoutAutoConfirm?: boolean;
  checkoutItems?: CheckoutItem[];
  checkoutCurrency?: string;
  // Категории
  categoriesShowImages?: boolean;
  categoriesShowDescription?: boolean;
  categoriesShowProductCount?: boolean;
  categoriesShowSubcategories?: boolean;
  categoriesLayoutStyle?: 'grid' | 'list' | 'cards';
  categoriesColumnsCount?: number;
  categoriesEnableSearch?: boolean;
  categoriesEnableFilters?: boolean;
  categoriesSortBy?: 'name' | 'count' | 'custom';
  categories?: CategoryItem[];
  shopId?: number;
  // Меню
  menuType?: 'floating-menu' | 'wave-menu' | 'segmented-menu' | 'animated-menu' | 'shadow-menu' | 'glow-menu';
  menuItems?: any[];
  menuDesign?: any;
  menuSelectedIndex?: number;
}

 