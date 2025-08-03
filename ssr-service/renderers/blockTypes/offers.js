const React = require('react');
const ReactDOMServer = require('react-dom/server');



// Импортируем готовые React компоненты
const ElegantOffer = require('../../blocks/discounts/ElegantOffer');
const FlashSale = require('../../blocks/discounts/FlashSale');
const RetroCoupon = require('../../blocks/discounts/RetroCoupon');

/**
 * Renders elegant offer block using ready React component
 */
function renderElegantOffer(data) {
  const component = React.createElement(ElegantOffer, { data });
  return ReactDOMServer.renderToString(component);
}

/**
 * Renders flash sale block using ready React component
 */
function renderFlashSale(data) {
  const flashSaleData = {
    title: data.title || '⚡ FLASH SALE',
    description: data.description || 'Мгновенные скидки',
    discount: data.discount || '60%',
    primaryColor: data.primaryColor || '#F59E0B',
    secondaryColor: data.secondaryColor || '#FDE68A',
    oldPrice: data.oldPrice || '1999₽',
    newPrice: data.newPrice || '799₽'
  };
  
  // Создаем обертку для hydration с data атрибутами
  const wrappedComponent = React.createElement('div', {
    'data-hydrate': 'flash-sale',
    'data-props': JSON.stringify(flashSaleData),
    style: { position: 'relative' }
  }, 
    React.createElement(FlashSale, { data: flashSaleData })
  );
  
  return ReactDOMServer.renderToString(wrappedComponent);
}

/**
 * Renders retro coupon block using ready React component
 */
function renderRetroCoupon(data) {
  const component = React.createElement(RetroCoupon, { data });
  return ReactDOMServer.renderToString(component);
}

/**
 * List style categories
 */
function renderListStyleCategories(data) {
  const { categories = [] } = data;
  
  return React.createElement('div', { className: 'list-style-categories' },
    React.createElement('ul', {
      style: {
        listStyle: 'none',
        padding: '16px',
        margin: 0
      }
    },
      categories.map(cat =>
        React.createElement('li', {
          key: cat.id,
          className: 'category-item',
          'data-category-id': cat.id,
          style: {
            padding: '12px 16px',
            borderBottom: '1px solid #e0e0e0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer'
          }
        },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
            React.createElement('div', {
              style: {
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: cat.color || '#f0f0f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }
            }, cat.icon || '📦'),
            React.createElement('span', { style: { fontSize: '16px' } }, cat.name)
          ),
          React.createElement('span', { 
            style: { color: '#999', fontSize: '14px' } 
          }, `${cat.products_count || 0}`)
        )
      )
    )
  );
}

/**
 * Image categories
 */
function renderImageCategories(data) {
  const { categories = [] } = data;
  
  return React.createElement('div', { 
    className: 'image-categories',
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '12px',
      padding: '16px'
    }
  },
    categories.map(cat =>
      React.createElement('div', {
        key: cat.id,
        className: 'image-category category-item',
        'data-category-id': cat.id,
        style: {
          position: 'relative',
          aspectRatio: '16/9',
          borderRadius: '12px',
          overflow: 'hidden',
          cursor: 'pointer'
        }
      },
        React.createElement('img', {
          src: cat.image || 'https://via.placeholder.com/300x200',
          alt: cat.name,
          style: {
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }
        }),
        React.createElement('div', {
          style: {
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.7))',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '16px'
          }
        },
          React.createElement('div', null,
            React.createElement('h3', { 
              style: { color: 'white', marginBottom: '4px' } 
            }, cat.name),
            React.createElement('p', { 
              style: { color: 'rgba(255,255,255,0.8)', fontSize: '14px' } 
            }, `${cat.products_count || 0} товаров`)
          )
        )
      )
    )
  );
}

/**
 * Vertical slider
 */
function renderVerticalSlider(data) {
  const { slides = [] } = data;
  
  return React.createElement('div', {
    className: 'vertical-slider',
    style: {
      height: '400px',
      overflow: 'hidden',
      position: 'relative',
      margin: '16px'
    }
  },
    React.createElement('div', {
      className: 'vertical-slider-track',
      style: {
        transition: 'transform 0.5s ease'
      }
    },
      slides.map((slide, index) =>
        React.createElement('div', {
          key: index,
          className: 'vertical-slide',
          style: {
            height: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: slide.background || '#f0f0f0'
          }
        },
          React.createElement('div', { style: { textAlign: 'center', padding: '20px' } },
            slide.title && React.createElement('h2', { 
              style: { fontSize: '32px', marginBottom: '10px' } 
            }, slide.title),
            slide.description && React.createElement('p', { 
              style: { fontSize: '18px' } 
            }, slide.description)
          )
        )
      )
    )
  );
}

/**
 * Stack slider
 */
function renderStackSlider(data) {
  const { slides = [] } = data;
  
  return React.createElement('div', {
    className: 'stack-slider',
    style: {
      position: 'relative',
      height: '300px',
      margin: '20px',
      perspective: '1000px'
    }
  },
    slides.map((slide, index) =>
      React.createElement('div', {
        key: index,
        className: 'stack-slide',
        style: {
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `url(${slide.image}) center/cover`,
          borderRadius: '12px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          transform: `translateZ(${-index * 50}px) translateY(${index * 10}px)`,
          zIndex: slides.length - index
        }
      })
    )
  );
}

/**
 * Fade slider
 */
function renderFadeSlider(data) {
  const { slides = [], duration = 3000 } = data;
  
  return React.createElement('div', {
    className: 'fade-slider',
    style: {
      position: 'relative',
      height: '400px',
      overflow: 'hidden',
      margin: '16px'
    }
  },
    slides.map((slide, index) =>
      React.createElement('div', {
        key: index,
        className: `fade-slide ${index === 0 ? 'active' : ''}`,
        style: {
          position: 'absolute',
          width: '100%',
          height: '100%',
          opacity: index === 0 ? 1 : 0,
          transition: 'opacity 1s ease',
          background: `url(${slide.image}) center/cover`
        }
      },
        React.createElement('div', {
          style: {
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            right: '20px',
            color: 'white',
            textShadow: '0 2px 4px rgba(0,0,0,0.8)'
          }
        },
          slide.title && React.createElement('h2', { 
            style: { fontSize: '28px', marginBottom: '10px' } 
          }, slide.title),
          slide.description && React.createElement('p', { 
            style: { fontSize: '16px' } 
          }, slide.description)
        )
      )
    )
  );
}

module.exports = {
  renderElegantOffer,
  renderFlashSale,
  renderRetroCoupon,
  renderListStyleCategories,
  renderImageCategories,
  renderVerticalSlider,
  renderStackSlider,
  renderFadeSlider
}; 