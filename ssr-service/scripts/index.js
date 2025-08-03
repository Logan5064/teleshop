/**
 * Main scripts aggregator
 */

const telegram = require('./telegram');
const navigation = require('./navigation');
const cart = require('./cart');
const favorites = require('./favorites');

/**
 * Get all client scripts combined
 * @param {Object} options - Options for script generation
 * @returns {string} Combined JavaScript code
 */
function getAllScripts(options = {}) {
  const scripts = [];
  
  // Global shop ID
  scripts.push(`
    // Global shopId extraction
    const currentPath = window.location.pathname;
    const pathMatch = currentPath.match(/\\/webapp\\/(\\d+)/);
    const shopId = pathMatch ? parseInt(pathMatch[1]) : ${options.shopId || 1};
    console.log('🏪 Shop ID:', shopId);
  `);
  
  // Telegram WebApp
  scripts.push(telegram.initTelegramWebApp());
  scripts.push(telegram.getTelegramUserData());
  scripts.push(telegram.getBackButtonHandler());
  scripts.push(telegram.getMainButtonHandler());
  scripts.push(telegram.getAlertHandlers());
  
  // Navigation
  scripts.push(navigation.getMenuClickHandler());
  scripts.push(navigation.getCategoryClickHandler());
  scripts.push(navigation.getProductClickHandler());
  scripts.push(navigation.getActionButtonHandlers());
  
  // Cart
  scripts.push(cart.getCartAPI());
  scripts.push(cart.getCartHandlers());
  
  // Favorites
  scripts.push(favorites.getFavoritesAPI());
  scripts.push(favorites.getFavoritesHandlers());
  
  // Page-specific scripts
  if (options.pageType) {
    scripts.push(getPageSpecificScripts(options.pageType));
  }
  
  return scripts.join('\n\n');
}

/**
 * Get page-specific scripts
 * @param {string} pageType - Type of page
 * @returns {string} Page-specific JavaScript
 */
function getPageSpecificScripts(pageType) {
  const pageScripts = {
    'search': `
      // Search form handler
      document.addEventListener('submit', function(e) {
        if (e.target.matches('.search-form')) {
          e.preventDefault();
          const searchInput = e.target.querySelector('.search-input');
          const query = searchInput?.value.trim();
          
          if (query) {
            const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
            const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
            window.location.href = 'https://agorum.ru/webapp/' + shopId + '/search?q=' + encodeURIComponent(query);
          }
        }
      });
    `,
    
    'checkout': `
      // Checkout form handler
      document.addEventListener('submit', async function(e) {
        if (e.target.matches('.checkout-form')) {
          e.preventDefault();
          
          const formData = new FormData(e.target);
          const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            comment: formData.get('comment')
          };
          
          // Validate required fields
          if (!data.name || !data.phone) {
            showAlert('Пожалуйста, заполните обязательные поля');
            return;
          }
          
          // Show main button for order confirmation
          setupMainButton('Оформить заказ', async function() {
            try {
              // TODO: Send order to backend
              showAlert('Заказ успешно оформлен!');
              
              // Redirect to home after delay
              setTimeout(() => {
                const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
                const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
                window.location.href = 'https://agorum.ru/webapp/' + shopId;
              }, 2000);
            } catch (error) {
              showAlert('Ошибка при оформлении заказа');
            }
          });
        }
      });
    `,
    
    'cart': `
      // Setup checkout button
      const checkoutBtn = document.querySelector('.checkout-btn');
      if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
          const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
          const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
          const telegramUserId = getTelegramUserId();
          
          if (telegramUserId) {
            window.location.href = 'https://agorum.ru/webapp/' + shopId + '/checkout?user_id=' + telegramUserId;
          }
        });
      }
    `
  };
  
  return pageScripts[pageType] || '';
}

module.exports = {
  getAllScripts,
  getPageSpecificScripts
};