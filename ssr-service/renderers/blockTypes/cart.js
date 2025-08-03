const React = require('react');

/**
 * Render cart list
 */
function renderCartList(data) {
  const { items = [], showQuantityControls = true, showRemove = true } = data;
  
  if (items.length === 0) {
    return renderEmptyCart();
  }
  
  return React.createElement('div', { className: 'cart-list' },
    items.map(item =>
      React.createElement('div', {
        key: item.id,
        className: 'cart-item'
      },
        React.createElement('img', {
          src: item.product?.image || '/placeholder.jpg',
          alt: item.product?.name || 'Product',
          className: 'cart-item-image'
        }),
        React.createElement('div', { className: 'cart-item-info' },
          React.createElement('h3', { className: 'cart-item-name' }, 
            item.product?.name || 'Товар'
          ),
          React.createElement('p', { className: 'cart-item-price' }, 
            `${item.product?.price || 0} ₽`
          ),
          showQuantityControls && React.createElement('div', { className: 'quantity-controls' },
            React.createElement('button', {
              className: 'quantity-btn',
              'data-action': 'decrease',
              'data-item-id': item.id
            }, '-'),
            React.createElement('span', { className: 'quantity-value' }, item.quantity),
            React.createElement('button', {
              className: 'quantity-btn',
              'data-action': 'increase',
              'data-item-id': item.id
            }, '+')
          )
        ),
        showRemove && React.createElement('button', {
          className: 'btn btn-danger btn-sm remove-from-cart',
          'data-item-id': item.id
        }, '🗑️')
      )
    )
  );
}

/**
 * Render cart summary
 */
function renderCartSummary(data) {
  const { items = [], showCheckout = true } = data;
  
  const total = items.reduce((sum, item) => {
    const price = item.product?.price || 0;
    return sum + (price * item.quantity);
  }, 0);
  
  return React.createElement('div', { className: 'cart-summary' },
    React.createElement('div', { className: 'cart-summary-row' },
      React.createElement('span', { className: 'cart-summary-label' }, 'Итого:'),
      React.createElement('span', { className: 'cart-total-amount' }, `${total.toFixed(2)} ₽`)
    ),
    showCheckout && React.createElement('button', {
      className: 'btn btn-primary btn-block checkout-btn'
    }, 'Оформить заказ')
  );
}

/**
 * Render empty cart
 */
function renderEmptyCart() {
  return React.createElement('div', { className: 'empty-state' },
    React.createElement('div', { className: 'empty-icon' }, '🛒'),
    React.createElement('h2', { className: 'empty-title' }, 'Корзина пуста'),
    React.createElement('p', { className: 'empty-message' }, 
      'Добавьте товары в корзину, чтобы оформить заказ'
    ),
    React.createElement('button', {
      className: 'btn btn-primary action-button',
      'data-action': 'go-to-categories'
    }, 'Перейти к покупкам')
  );
}

/**
 * Render action button
 */
function renderActionButton(data) {
  const { text, action, className = 'btn btn-primary' } = data;
  
  return React.createElement('button', {
    className: `${className} action-button`,
    'data-action': action
  }, text);
}

module.exports = {
  renderCartList,
  renderCartSummary,
  renderEmptyCart,
  renderActionButton
};