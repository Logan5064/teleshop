/**
 * Favorites functionality
 */

function getFavoritesAPI() {
  return `
    // Favorites API
    const favoritesAPI = {
      toggle: async function(productId) {
        const telegramUserId = getTelegramUserId();
        if (!telegramUserId) {
          showAlert('Ошибка: не удалось определить пользователя');
          return false;
        }
        
        const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
        const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
        
        try {
          const response = await fetch('https://agorum.ru/api/public/favorites/' + shopId + '/toggle', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              telegram_user_id: telegramUserId.toString(),
              product_id: parseInt(productId)
            })
          });
          
          const data = await response.json();
          
          if (response.ok) {
            return { success: true, is_favorite: data.is_favorite };
          } else {
            showAlert(data.detail || 'Ошибка при обновлении избранного');
            return { success: false };
          }
        } catch (error) {
          console.error('Favorites toggle error:', error);
          showAlert('Ошибка сети');
          return { success: false };
        }
      },
      
      check: async function(productId) {
        const telegramUserId = getTelegramUserId();
        if (!telegramUserId) return false;
        
        const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
        const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
        
        try {
          const response = await fetch('https://agorum.ru/api/public/favorites/' + shopId + '/check/' + productId + '?telegram_user_id=' + telegramUserId);
          
          if (response.ok) {
            const data = await response.json();
            return data.is_favorite;
          }
          return false;
        } catch (error) {
          console.error('Favorites check error:', error);
          return false;
        }
      }
    };
    
    window.favoritesAPI = favoritesAPI;
  `;
}

function getFavoritesHandlers() {
  return `
    // Favorites handlers
    document.addEventListener('click', async function(e) {
      if (e.target.matches('.favorite-btn')) {
        e.preventDefault();
        e.stopPropagation();
        
        const btn = e.target;
        const productId = btn.getAttribute('data-product-id');
        
        if (productId) {
          btn.disabled = true;
          
          const result = await favoritesAPI.toggle(productId);
          
          if (result.success) {
            const icon = btn.querySelector('.favorite-icon') || btn;
            if (result.is_favorite) {
              icon.textContent = '❤️';
              btn.classList.add('active');
            } else {
              icon.textContent = '🤍';
              btn.classList.remove('active');
              
              // If on favorites page, remove the item
              if (window.location.pathname.includes('/favorites')) {
                const productItem = btn.closest('.product-item');
                if (productItem) {
                  productItem.style.opacity = '0';
                  setTimeout(() => {
                    productItem.remove();
                    
                    // Check if favorites is empty
                    const remainingItems = document.querySelectorAll('.product-item');
                    if (remainingItems.length === 0) {
                      location.reload(); // Reload to show empty state
                    }
                  }, 300);
                }
              }
            }
          }
          
          btn.disabled = false;
        }
      }
    });
    
    // Initialize favorite buttons on page load
    async function initializeFavoriteButtons() {
      const favoriteButtons = document.querySelectorAll('.favorite-btn');
      
      for (const btn of favoriteButtons) {
        const productId = btn.getAttribute('data-product-id');
        if (productId) {
          const isFavorite = await favoritesAPI.check(productId);
          const icon = btn.querySelector('.favorite-icon') || btn;
          
          if (isFavorite) {
            icon.textContent = '❤️';
            btn.classList.add('active');
          } else {
            icon.textContent = '🤍';
            btn.classList.remove('active');
          }
        }
      }
    }
    
    // Initialize on page load
    if (getTelegramUserId()) {
      initializeFavoriteButtons();
    }
  `;
}

module.exports = {
  getFavoritesAPI,
  getFavoritesHandlers
};