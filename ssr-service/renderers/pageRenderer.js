/**
 * Page renderer module
 */

const React = require('react');
const ReactDOMServer = require('react-dom/server');
const { generateHTMLPage } = require('../templates/page');
const { getAllStyles, getPageStyles } = require('../styles');
const { getAllScripts } = require('../scripts');
const { renderBlock } = require('./blockRenderer');

/**
 * Check if block is a menu
 */
function isMenuBlock(blockType) {
  const menuTypes = [
    'wave-menu', 'floating-menu', 'bottom-menu', 
    'tab-menu', 'dock-menu', 'minimal-menu', 'icon-menu',
    'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'
  ];
  return menuTypes.includes(blockType);
}

/**
 * Render full page with blocks
 * @param {Array} blocks - Array of blocks to render
 * @param {Object} options - Page options (now includes pageSettings)
 * @returns {string} Complete HTML page
 */
async function renderFullPage(blocks, options = {}) {
  console.log(`📄 Rendering full page with ${blocks.length} blocks`);
  
  try {
    // 📱 НОВАЯ ЛОГИКА: Используем pageSettings для меню
    const pageSettings = options.pageSettings || {};
    const menuSettings = pageSettings.menu || {};
    
    // Render content blocks (все блоки теперь контентные, меню отдельно)
    const contentPromises = blocks.map(block => 
      renderBlock(block.type, block.data || {})
    );
    const contentHtml = await Promise.all(contentPromises);
    
    // 📱 РЕНДЕР МЕНЮ ИЗ pageSettings
    let menuHtml = '';
    if (menuSettings.enabled && menuSettings.type && menuSettings.items) {
      console.log(`📱 Рендерим меню типа: ${menuSettings.type} с ${menuSettings.items.length} пунктами`);
      const { renderMenu } = require('./menuRenderer');
      menuHtml = ReactDOMServer.renderToString(renderMenu(menuSettings.type, {
        items: menuSettings.items,
        primaryColor: menuSettings.primaryColor,
        backgroundColor: menuSettings.backgroundColor,
        waveColor: menuSettings.waveColor,
        glowColor: menuSettings.glowColor,
        shadowColor: menuSettings.shadowColor,
        animation: menuSettings.animation
      }));
    }
    
    // Combine content
    const fullContent = `
      <div class="container">
        ${contentHtml.join('\n')}
      </div>
      ${menuHtml ? `<div class="fixed-bottom-menu">${menuHtml}</div>` : ''}
    `;
    
    // Get styles
    const baseStyles = getAllStyles();
    const pageStyles = getPageStyles(options.pageType);
    const allStyles = baseStyles + pageStyles;
    
    // Get scripts
    const scripts = getAllScripts({
      shopId: options.shopId,
      pageType: options.pageType
    });
    
    // Generate full HTML
    const html = generateHTMLPage({
      title: options.title || 'TeleShop',
      styles: allStyles,
      content: fullContent,
      scripts: scripts,
      blocksData: blocks
    });
    
    return html;
    
  } catch (error) {
    console.error('❌ Error rendering full page:', error);
    
    // Return error page
    return generateHTMLPage({
      title: 'Error',
      styles: getAllStyles(),
      content: '<div class="error-page"><h1>Ошибка загрузки страницы</h1></div>',
      scripts: getAllScripts({ shopId: options.shopId })
    });
  }
}

/**
 * Render page by type with data
 * @param {string} pageType - Type of page to render
 * @param {Object} data - Page data
 * @param {Object} options - Additional options
 * @returns {string} Rendered HTML page
 */
async function renderPageByType(pageType, data, options = {}) {
  const blocks = [];
  
  switch(pageType) {
    case 'home':
      // Add blocks from design
      if (data.design?.blocks_data) {
        blocks.push(...data.design.blocks_data);
      }
      break;
      
    case 'categories':
      blocks.push({
        type: data.categories?.length ? 'grid-categories' : 'empty-state',
        data: data.categories?.length ? 
          { categories: data.categories } : 
          { type: 'categories' }
      });
      break;
      
    case 'category':
      if (data.products?.length) {
        blocks.push({
          type: 'product-grid',
          data: { products: data.products }
        });
      } else {
        blocks.push({
          type: 'empty-state',
          data: {
            icon: '📦',
            title: 'Нет товаров',
            message: 'В этой категории пока нет товаров'
          }
        });
      }
      break;
      
    case 'product':
      blocks.push({
        type: 'product-detail',
        data: { product: data.product }
      });
      break;
      
    case 'cart':
      blocks.push({
        type: 'cart-list',
        data: { items: data.cartItems || [] }
      });
      if (data.cartItems?.length) {
        blocks.push({
          type: 'cart-summary',
          data: { items: data.cartItems }
        });
      }
      break;
      
    case 'favorites':
      blocks.push({
        type: data.favorites?.length ? 'product-grid' : 'empty-state',
        data: data.favorites?.length ?
          { products: data.favorites, showAddToCart: false } :
          {
            icon: '❤️',
            title: 'Нет избранных товаров',
            message: 'Добавьте товары в избранное, чтобы быстро к ним вернуться'
          }
      });
      break;
      
    case 'profile':
      blocks.push({
        type: 'profile-header',
        data: { user: data.user }
      });
      blocks.push({
        type: 'stats-grid',
        data: {
          stats: [
            { value: data.ordersCount || 0, label: 'Заказов' },
            { value: data.favoritesCount || 0, label: 'Избранное' },
            { value: data.cartCount || 0, label: 'В корзине' }
          ]
        }
      });
      blocks.push({
        type: 'menu-list',
        data: {
          items: [
            { icon: '📦', text: 'Мои заказы', href: '#' },
            { icon: '📍', text: 'Адреса доставки', href: '#' },
            { icon: '💳', text: 'Способы оплаты', href: '#' },
            { icon: '⚙️', text: 'Настройки', href: '#' }
          ]
        }
      });
      break;
      
    case 'search':
      blocks.push({
        type: 'search-header',
        data: { query: data.query }
      });
      if (data.products?.length) {
        blocks.push({
          type: 'product-grid',
          data: { products: data.products }
        });
      } else if (data.query) {
        blocks.push({
          type: 'empty-state',
          data: {
            icon: '🔍',
            title: 'Ничего не найдено',
            message: `По запросу "${data.query}" товаров не найдено`
          }
        });
        blocks.push({
          type: 'action-button',
          data: {
            text: 'Очистить поиск',
            action: 'clear-search'
          }
        });
      }
      break;
      
    case 'checkout':
      blocks.push({
        type: 'checkout-form',
        data: {
          fields: [
            { name: 'name', label: 'Имя', placeholder: 'Ваше имя', required: true },
            { name: 'phone', label: 'Телефон', placeholder: '+7 (999) 999-99-99', type: 'tel', required: true },
            { name: 'address', label: 'Адрес доставки', placeholder: 'Улица, дом, квартира' },
            { name: 'comment', label: 'Комментарий', placeholder: 'Пожелания к заказу' }
          ]
        }
      });
      break;
  }
  
  // Add menu if exists in design
  if (data.design?.menu) {
    blocks.push(data.design.menu);
  }
  
  return renderFullPage(blocks, {
    ...options,
    pageType,
    title: getPageTitle(pageType, data)
  });
}

/**
 * Get page title based on type
 */
function getPageTitle(pageType, data) {
  const titles = {
    'home': 'Главная',
    'categories': 'Категории',
    'category': data.category?.name || 'Категория',
    'product': data.product?.name || 'Товар',
    'cart': 'Корзина',
    'favorites': 'Избранное',
    'profile': 'Профиль',
    'search': 'Поиск',
    'checkout': 'Оформление заказа'
  };
  
  return titles[pageType] || 'TeleShop';
}

module.exports = {
  renderFullPage,
  renderPageByType
};