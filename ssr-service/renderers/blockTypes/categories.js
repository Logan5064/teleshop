const React = require('react');

/**
 * Render category grid
 */
function renderCategoryGrid(data) {
  const { categories = [], columns = 3 } = data;
  
  const gridStyle = {
    gridTemplateColumns: `repeat(${columns}, 1fr)`
  };
  
  return React.createElement('div', { 
    className: 'category-grid',
    style: gridStyle
  },
    categories.map(category =>
      React.createElement('div', {
        key: category.id,
        className: 'category-card category-item',
        'data-category-id': category.id
      },
        React.createElement('div', { className: 'category-icon' }, 
          category.icon || '📦'
        ),
        React.createElement('h3', { className: 'category-name' }, category.name)
      )
    )
  );
}

/**
 * Render category list
 */
function renderCategoryList(data) {
  const { categories = [] } = data;
  
  return React.createElement('div', { className: 'category-list' },
    categories.map(category =>
      React.createElement('div', {
        key: category.id,
        className: 'category-list-item category-item',
        'data-category-id': category.id
      },
        React.createElement('div', { className: 'category-list-icon' }, 
          category.icon || '📦'
        ),
        React.createElement('div', { className: 'category-list-info' },
          React.createElement('h3', { className: 'category-list-name' }, category.name),
          category.description && React.createElement('p', { 
            className: 'category-list-description' 
          }, category.description)
        ),
        React.createElement('div', { className: 'category-list-arrow' }, '›')
      )
    )
  );
}

/**
 * Render card style categories
 */
function renderCardStyleCategories(data) {
  const { categories = [] } = data;
  
  return React.createElement('div', { className: 'category-cards' },
    categories.map(category =>
      React.createElement('div', {
        key: category.id,
        className: 'category-card-style category-item',
        'data-category-id': category.id,
        style: category.image ? {
          backgroundImage: `url(${category.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        } : {}
      },
        React.createElement('div', { className: 'category-card-overlay' },
          React.createElement('h3', { className: 'category-card-title' }, category.name),
          React.createElement('p', { className: 'category-card-count' }, 
            `${category.products_count || 0} товаров`
          )
        )
      )
    )
  );
}

/**
 * Render empty categories
 */
function renderEmptyCategories() {
  return React.createElement('div', { className: 'empty-state' },
    React.createElement('div', { className: 'empty-icon' }, '📂'),
    React.createElement('h2', { className: 'empty-title' }, 'Категории не найдены'),
    React.createElement('p', { className: 'empty-message' }, 
      'В данный момент категории товаров отсутствуют'
    )
  );
}

module.exports = {
  renderCategoryGrid,
  renderCategoryList,
  renderCardStyleCategories,
  renderEmptyCategories
};