const React = require('react');

/**
 * Render product grid
 */
function renderProductGrid(data) {
  const { products = [], showFavorites = true, showAddToCart = true } = data;
  
  return React.createElement('div', { className: 'product-grid' },
    products.map(product => 
      React.createElement('div', {
        key: product.id,
        className: 'product-card product-item',
        'data-product-id': product.id
      },
        React.createElement('img', {
          src: product.image || '/placeholder.jpg',
          alt: product.name,
          className: 'product-image'
        }),
        showFavorites && React.createElement('button', {
          className: 'favorite-btn',
          'data-product-id': product.id
        },
          React.createElement('span', { className: 'favorite-icon' }, '🤍')
        ),
        React.createElement('div', { className: 'product-info' },
          React.createElement('h3', { className: 'product-name' }, product.name),
          React.createElement('p', { className: 'product-price' }, `${product.price} ₽`),
          showAddToCart && React.createElement('button', {
            className: 'btn btn-primary btn-sm add-to-cart-btn',
            'data-product-id': product.id
          }, 'В корзину')
        )
      )
    )
  );
}

/**
 * Render product list
 */
function renderProductList(data) {
  const { products = [], showFavorites = true } = data;
  
  return React.createElement('div', { className: 'product-list' },
    products.map(product =>
      React.createElement('div', {
        key: product.id,
        className: 'product-list-item product-item',
        'data-product-id': product.id
      },
        React.createElement('img', {
          src: product.image || '/placeholder.jpg',
          alt: product.name,
          className: 'product-list-image'
        }),
        React.createElement('div', { className: 'product-list-info' },
          React.createElement('h3', { className: 'product-list-name' }, product.name),
          React.createElement('p', { className: 'product-list-description' }, 
            product.description || 'Описание товара'
          ),
          React.createElement('p', { className: 'product-list-price' }, `${product.price} ₽`)
        ),
        showFavorites && React.createElement('button', {
          className: 'favorite-btn',
          'data-product-id': product.id
        },
          React.createElement('span', { className: 'favorite-icon' }, '🤍')
        )
      )
    )
  );
}

/**
 * Render product detail
 */
function renderProductDetail(data) {
  const { product, showFavorite = true, showAddToCart = true } = data;
  
  if (!product) {
    return React.createElement('div', { className: 'empty-state' },
      React.createElement('p', null, 'Товар не найден')
    );
  }
  
  return React.createElement('div', { className: 'product-detail' },
    React.createElement('img', {
      src: product.image || '/placeholder.jpg',
      alt: product.name,
      className: 'product-detail-image'
    }),
    React.createElement('div', { className: 'product-detail-header' },
      React.createElement('h1', { className: 'product-detail-name' }, product.name),
      showFavorite && React.createElement('button', {
        className: 'favorite-btn',
        'data-product-id': product.id
      },
        React.createElement('span', { className: 'favorite-icon' }, '🤍')
      )
    ),
    React.createElement('p', { className: 'product-detail-price' }, `${product.price} ₽`),
    React.createElement('div', { className: 'product-detail-description' },
      React.createElement('h3', null, 'Описание'),
      React.createElement('p', null, product.description || 'Описание товара отсутствует')
    ),
    showAddToCart && React.createElement('button', {
      className: 'btn btn-primary btn-block add-to-cart-btn',
      'data-product-id': product.id
    }, 'Добавить в корзину')
  );
}

module.exports = {
  renderProductGrid,
  renderProductList,
  renderProductDetail
};