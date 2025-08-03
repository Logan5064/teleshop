/**
 * Telegram WebApp API utilities
 */

function initTelegramWebApp() {
  return `
    // Initialize Telegram WebApp
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      
      // Disable vertical swipes
      if (tg.disableVerticalSwipes) {
        tg.disableVerticalSwipes();
      }
      
      // Enable closing confirmation
      if (tg.enableClosingConfirmation) {
        tg.enableClosingConfirmation();
      }
      
      // Set header color
      if (tg.setHeaderColor) {
        tg.setHeaderColor('#8B5CF6');
      }
      
      // Expand WebApp
      tg.expand();
      
      // Ready
      tg.ready();
      
      console.log('📱 Telegram WebApp initialized');
    }
  `;
}

function getBackButtonHandler() {
  return `
    // Back button handler
    function setupBackButton() {
      if (!window.Telegram?.WebApp) return;
      
      const tg = window.Telegram.WebApp;
      const currentPath = window.location.pathname;
      const pathMatch = currentPath.match(/\\/webapp\\/(\\d+)/);
      const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
      
      // Show back button on sub-pages
      if (!currentPath.endsWith('/webapp/' + shopId) && !currentPath.endsWith('/webapp/' + shopId + '/')) {
        tg.BackButton.show();
        
        tg.BackButton.onClick(function() {
          // Determine where to go back
          if (currentPath.includes('/product/')) {
            // From product go back in history
            window.history.back();
          } else if (currentPath.includes('/category/')) {
            // From category go to categories
            window.location.href = 'https://agorum.ru/webapp/' + shopId + '/categories';
          } else {
            // From other pages go to home
            window.location.href = 'https://agorum.ru/webapp/' + shopId;
          }
        });
      } else {
        // Hide back button on home page
        tg.BackButton.hide();
      }
    }
    
    setupBackButton();
  `;
}

function getTelegramUserData() {
  return `
    // Get Telegram user data
    function getTelegramUserId() {
      if (window.Telegram?.WebApp?.initDataUnsafe?.user?.id) {
        return window.Telegram.WebApp.initDataUnsafe.user.id;
      }
      return null;
    }
    
    function getTelegramUserName() {
      const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
      if (user) {
        return user.first_name + (user.last_name ? ' ' + user.last_name : '');
      }
      return 'Пользователь';
    }
  `;
}

function getMainButtonHandler() {
  return `
    // Main button handler
    function setupMainButton(text, onClick) {
      if (!window.Telegram?.WebApp) return;
      
      const tg = window.Telegram.WebApp;
      tg.MainButton.text = text;
      tg.MainButton.color = '#8B5CF6';
      tg.MainButton.textColor = '#ffffff';
      
      tg.MainButton.onClick(onClick);
      tg.MainButton.show();
    }
    
    function hideMainButton() {
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.MainButton.hide();
      }
    }
  `;
}

function getAlertHandlers() {
  return `
    // Alert handlers
    function showAlert(message) {
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.showAlert(message);
      } else {
        alert(message);
      }
    }
    
    function showConfirm(message, callback) {
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.showConfirm(message, callback);
      } else {
        const result = confirm(message);
        callback(result);
      }
    }
    
    function showPopup(params) {
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.showPopup(params);
      } else {
        alert(params.message || params.title);
      }
    }
  `;
}

module.exports = {
  initTelegramWebApp,
  getBackButtonHandler,
  getTelegramUserData,
  getMainButtonHandler,
  getAlertHandlers
};