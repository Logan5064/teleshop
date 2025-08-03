/**
 * Navigation and menu handling
 */

function getMenuClickHandler() {
  return `
    // Menu click handler
    window.handleMenuClick = function(action) {
      const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
      const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
      const telegramUserId = getTelegramUserId();
      
      if (!telegramUserId && (action === 'cart' || action === 'profile' || action === 'favorites')) {
        showAlert('Ошибка: не удалось определить пользователя');
        return;
      }
      
      let targetUrl = '';
      const baseUrl = 'https://agorum.ru/webapp/' + shopId;
      
      switch(action) {
        case 'home':
          targetUrl = baseUrl;
          break;
        case 'search':
          targetUrl = baseUrl + '/search';
          break;
        case 'favorites':
          targetUrl = baseUrl + '/favorites?telegram_user_id=' + telegramUserId;
          break;
        case 'cart':
          targetUrl = baseUrl + '/cart?telegram_user_id=' + telegramUserId;
          break;
        case 'profile':
          targetUrl = baseUrl + '/profile?telegram_user_id=' + telegramUserId;
          break;
        case 'categories':
          targetUrl = baseUrl + '/categories';
          break;
        default:
          console.warn('Unknown menu action:', action);
          return;
      }
      
      console.log('🔗 Navigating to:', targetUrl);
      
      // Navigate within WebApp, not external browser
      window.location.href = targetUrl;
    };
    
    // Event delegation for menu clicks
    document.addEventListener('click', function(e) {
      const menuItem = e.target.closest('.menu-item');
      if (menuItem) {
        e.preventDefault();
        e.stopPropagation();
        const action = menuItem.getAttribute('data-action');
        console.log('🖱️ Menu item clicked, action:', action);
        window.handleMenuClick(action);
      }
    });
  `;
}

function getCategoryClickHandler() {
  return `
    // Category click handler
    document.addEventListener('click', function(e) {
      const categoryItem = e.target.closest('.category-item');
      if (categoryItem) {
        e.preventDefault();
        const categoryId = categoryItem.getAttribute('data-category-id');
        const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
        const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
        
        const targetUrl = 'https://agorum.ru/webapp/' + shopId + '/category/' + categoryId;
        
        // Navigate within WebApp, not external browser
        window.location.href = targetUrl;
      }
    });
  `;
}

function getProductClickHandler() {
  return `
    // Product click handler
    document.addEventListener('click', function(e) {
      const productItem = e.target.closest('.product-item');
      if (productItem && !e.target.closest('.favorite-btn') && !e.target.closest('.add-to-cart-btn')) {
        e.preventDefault();
        const productId = productItem.getAttribute('data-product-id');
        const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
        const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
        
        const targetUrl = 'https://agorum.ru/webapp/' + shopId + '/product/' + productId;
        
        // Navigate within WebApp, not external browser
        window.location.href = targetUrl;
      }
    });
  `;
}

function getActionButtonHandlers() {
  return `
    // Action button handlers
    document.addEventListener('click', function(e) {
      if (e.target.matches('.action-button')) {
        e.preventDefault();
        const action = e.target.getAttribute('data-action');
        const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
        const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
        
        switch(action) {
          case 'go-to-categories':
            window.location.href = 'https://agorum.ru/webapp/' + shopId + '/categories';
            break;
          case 'go-home':
            window.location.href = 'https://agorum.ru/webapp/' + shopId;
            break;
          case 'clear-search':
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
              searchInput.value = '';
              searchInput.focus();
            }
            break;
        }
      }
    });
  `;
}

module.exports = {
  getMenuClickHandler,
  getCategoryClickHandler,
  getProductClickHandler,
  getActionButtonHandlers
};