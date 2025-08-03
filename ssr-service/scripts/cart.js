/**
 * Cart functionality
 */

function getCartAPI() {
  return `
    // Cart API
    const cartAPI = {
      add: async function(productId, quantity = 1) {
        const telegramUserId = getTelegramUserId();
        if (!telegramUserId) {
          showAlert('Ошибка: не удалось определить пользователя');
          return false;
        }
        
        const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
        const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
        
        try {
          const response = await fetch('https://agorum.ru/api/public/cart/' + shopId + '/add', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              telegram_user_id: telegramUserId.toString(),
              product_id: parseInt(productId),
              quantity: quantity
            })
          });
          
          const data = await response.json();
          
          if (response.ok) {
            showAlert('Товар добавлен в корзину');
            return true;
          } else {
            showAlert(data.detail || 'Ошибка при добавлении в корзину');
            return false;
          }
        } catch (error) {
          console.error('Cart add error:', error);
          showAlert('Ошибка сети');
          return false;
        }
      },
      
      update: async function(itemId, quantity) {
        const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
        const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
        
        try {
          const response = await fetch('https://agorum.ru/api/public/cart/' + shopId + '/item/' + itemId, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ quantity: quantity })
          });
          
          if (response.ok) {
            return true;
          } else {
            showAlert('Ошибка при обновлении количества');
            return false;
          }
        } catch (error) {
          console.error('Cart update error:', error);
          showAlert('Ошибка сети');
          return false;
        }
      },
      
      remove: async function(itemId) {
        const pathMatch = window.location.pathname.match(/\\/webapp\\/(\\d+)/);
        const shopId = pathMatch ? parseInt(pathMatch[1]) : 1;
        
        try {
          const response = await fetch('https://agorum.ru/api/public/cart/' + shopId + '/item/' + itemId, {
            method: 'DELETE'
          });
          
          if (response.ok) {
            return true;
          } else {
            showAlert('Ошибка при удалении из корзины');
            return false;
          }
        } catch (error) {
          console.error('Cart remove error:', error);
          showAlert('Ошибка сети');
          return false;
        }
      }
    };
    
    window.cartAPI = cartAPI;
  `;
}

function getCartHandlers() {
  return `
    // Cart handlers
    document.addEventListener('click', async function(e) {
      // Add to cart button
      if (e.target.matches('.add-to-cart-btn')) {
        e.preventDefault();
        e.stopPropagation();
        const productId = e.target.getAttribute('data-product-id');
        if (productId) {
          await cartAPI.add(productId);
        }
      }
      
      // Quantity buttons
      if (e.target.matches('.quantity-btn')) {
        e.preventDefault();
        const action = e.target.getAttribute('data-action');
        const itemId = e.target.getAttribute('data-item-id');
        const valueEl = e.target.parentElement.querySelector('.quantity-value');
        
        if (valueEl && itemId) {
          let currentValue = parseInt(valueEl.textContent) || 1;
          let newValue = currentValue;
          
          if (action === 'increase') {
            newValue = currentValue + 1;
          } else if (action === 'decrease' && currentValue > 1) {
            newValue = currentValue - 1;
          }
          
          if (newValue !== currentValue) {
            valueEl.textContent = newValue;
            await cartAPI.update(itemId, newValue);
          }
        }
      }
      
      // Remove from cart
      if (e.target.matches('.remove-from-cart')) {
        e.preventDefault();
        const itemId = e.target.getAttribute('data-item-id');
        
        showConfirm('Удалить товар из корзины?', async function(confirmed) {
          if (confirmed && itemId) {
            const success = await cartAPI.remove(itemId);
            if (success) {
              // Remove item from DOM
              const cartItem = e.target.closest('.cart-item');
              if (cartItem) {
                cartItem.remove();
              }
              
              // Check if cart is empty
              const remainingItems = document.querySelectorAll('.cart-item');
              if (remainingItems.length === 0) {
                location.reload(); // Reload to show empty state
              }
            }
          }
        });
      }
    });
    
    // Update cart total
    function updateCartTotal() {
      const items = document.querySelectorAll('.cart-item');
      let total = 0;
      
      items.forEach(item => {
        const price = parseFloat(item.querySelector('.cart-item-price')?.textContent.replace(/[^0-9.]/g, '') || 0);
        const quantity = parseInt(item.querySelector('.quantity-value')?.textContent || 1);
        total += price * quantity;
      });
      
      const totalEl = document.querySelector('.cart-total-amount');
      if (totalEl) {
        totalEl.textContent = total.toFixed(2) + ' ₽';
      }
    }
    
    // Call on page load if on cart page
    if (window.location.pathname.includes('/cart')) {
      updateCartTotal();
    }
  `;
}

module.exports = {
  getCartAPI,
  getCartHandlers
};