const React = require('react');
const ReactDOMServer = require('react-dom/server');



// Импортируем готовые React компоненты
const SaleTimer = require('../../blocks/discounts/SaleTimer');
const PromoCode = require('../../blocks/discounts/PromoCode');
const SpringSale = require('../../blocks/discounts/SpringSale');

/**
 * Legacy blocks that need to be migrated
 */

/**
 * Sale timer block
 */
function renderSaleTimer(data) {
  const component = React.createElement(SaleTimer, { data });
  return ReactDOMServer.renderToString(component);
}

/**
 * Promo code block
 */
function renderPromoCode(data) {
  const promoCodeData = {
    title: data.title || 'Промо-код',
    description: data.description || 'Скидка 25% на первый заказ',
    discount: data.discount || '25%',
    primaryColor: data.primaryColor || '#8B5CF6',
    secondaryColor: data.secondaryColor || '#A78BFA',
    code: data.code || 'FIRST25'
  };
  
  // Создаем обертку для hydration с data атрибутами
  const wrappedComponent = React.createElement('div', {
    'data-hydrate': 'promo-code',
    'data-props': JSON.stringify(promoCodeData),
    style: { position: 'relative' }
  }, 
    React.createElement(PromoCode, { data: promoCodeData })
  );
  
  return ReactDOMServer.renderToString(wrappedComponent);
}

/**
 * Video card categories block
 */
function renderVideoCardCategories(data) {
  const videoCategories = data.categories || [
    { id: 'electronics', title: 'Электроника', icon: '📱', color: '#007AFF' },
    { id: 'fashion', title: 'Одежда', icon: '👕', color: '#FF3B30' },
    { id: 'home', title: 'Дом и сад', icon: '🏠', color: '#34C759' },
    { id: 'sports', title: 'Спорт', icon: '⚽', color: '#FF9500' },
    { id: 'books', title: 'Книги', icon: '📚', color: '#AF52DE' },
    { id: 'beauty', title: 'Красота', icon: '💄', color: '#FF2D92' }
  ];
  
  const component = React.createElement('div', {
    style: {
      margin: '8px 0',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '12px'
    }
  }, videoCategories.map(category => 
    React.createElement('div', {
      key: category.id,
      style: {
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        padding: '16px 12px',
        textAlign: 'center',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
        border: `2px solid ${category.color}20`,
        position: 'relative',
        overflow: 'hidden'
      }
    }, [
      React.createElement('div', {
        key: 'bg',
        style: {
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          backgroundColor: category.color
        }
      }),
      React.createElement('div', {
        key: 'icon',
        style: {
          fontSize: '32px',
          marginBottom: '8px'
        }
      }, category.icon),
      React.createElement('div', {
        key: 'title',
        style: { 
          fontSize: '13px', 
          fontWeight: '600',
          color: '#1D1D1F'
        }
      }, category.title)
    ])
  ));
  
  return ReactDOMServer.renderToString(component);
}

/**
 * Spring sale block
 */
function renderSpringSale(data) {
  const component = React.createElement(SpringSale, { data });
  return ReactDOMServer.renderToString(component);
}

/**
 * Carousel categories
 */
function renderCarouselCategories(data) {
  const { categories = [], title = 'Категории' } = data;
  
  return React.createElement('div', { className: 'carousel-categories' },
    title && React.createElement('h2', { 
      style: { textAlign: 'center', marginBottom: '20px' } 
    }, title),
    React.createElement('div', {
      className: 'carousel-wrapper',
      style: {
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none'
      }
    },
      React.createElement('div', {
        className: 'carousel-track',
        style: {
          display: 'flex',
          gap: '16px',
          padding: '16px',
          minWidth: 'min-content'
        }
      },
        categories.map(cat =>
          React.createElement('div', {
            key: cat.id,
            className: 'carousel-item category-item',
            'data-category-id': cat.id,
            style: {
              flexShrink: 0,
              width: '200px',
              textAlign: 'center',
              cursor: 'pointer'
            }
          },
            React.createElement('div', {
              style: {
                width: '100%',
                aspectRatio: '1',
                background: cat.image ? `url(${cat.image}) center/cover` : '#f0f0f0',
                borderRadius: '12px',
                marginBottom: '10px'
              }
            }),
            React.createElement('h4', null, cat.name)
          )
        )
      )
    )
  );
}

/**
 * 3D Carousel slider
 */
function renderCarousel3DSlider(data) {
  const { slides = [], autoplay = true } = data;
  
  return React.createElement('div', {
    className: 'carousel-3d-slider',
    style: {
      perspective: '1000px',
      height: '400px',
      position: 'relative',
      margin: '20px auto',
      maxWidth: '800px'
    }
  },
    React.createElement('div', {
      className: 'carousel-3d-track',
      style: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.6s'
      }
    },
      slides.map((slide, index) =>
        React.createElement('div', {
          key: index,
          className: 'carousel-3d-slide',
          style: {
            position: 'absolute',
            width: '100%',
            height: '100%',
            transform: `rotateY(${index * (360 / slides.length)}deg) translateZ(300px)`,
            backfaceVisibility: 'hidden'
          }
        },
          React.createElement('img', {
            src: slide.image,
            alt: slide.title,
            style: {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '12px'
            }
          })
        )
      )
    )
  );
}

/**
 * Grid categories block
 */
function renderGridCategories(data) {
  const gridCategories = data.categories || [
    { id: 'electronics', title: 'Электроника', icon: '📱', count: 1245 },
    { id: 'fashion', title: 'Мода', icon: '👗', count: 867 },
    { id: 'home', title: 'Дом', icon: '🏠', count: 523 },
    { id: 'beauty', title: 'Красота', icon: '💄', count: 398 },
    { id: 'sports', title: 'Спорт', icon: '⚽', count: 234 },
    { id: 'toys', title: 'Игрушки', icon: '🧸', count: 189 }
  ];
  
  const component = React.createElement('div', {
    style: {
      margin: '8px 0',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '12px'
    }
  }, gridCategories.map(category => 
    React.createElement('div', {
      key: category.id,
      className: 'category-item',
      'data-category-id': category.id,
      style: {
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        padding: '20px 16px',
        textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: 'pointer'
      }
    }, [
      React.createElement('div', {
        key: 'icon',
        style: {
          fontSize: '36px',
          marginBottom: '12px',
          display: 'block'
        }
      }, category.icon),
      React.createElement('div', {
        key: 'title',
        style: {
          fontSize: '14px',
          fontWeight: '600',
          color: '#1D1D1F',
          marginBottom: '4px'
        }
      }, category.title),
      React.createElement('div', {
        key: 'count',
        style: {
          fontSize: '12px',
          color: '#8E8E93'
        }
      }, `${category.count} товаров`)
    ])
  ));
  
  return ReactDOMServer.renderToString(component);
}

/**
 * List categories block
 */
function renderListCategories(data) {
  const listCategories = data.categories || [
    { id: 'electronics', title: 'Электроника', icon: '📱', count: 1245 },
    { id: 'fashion', title: 'Мода', icon: '👗', count: 867 },
    { id: 'home', title: 'Дом', icon: '🏠', count: 523 },
    { id: 'beauty', title: 'Красота', icon: '💄', count: 398 }
  ];
  
  const component = React.createElement('div', {
    style: {
      margin: '8px 0',
      backgroundColor: '#FFFFFF',
      borderRadius: '16px',
      overflow: 'hidden'
    }
  }, listCategories.map((category, index) => 
    React.createElement('div', {
      key: category.id,
      className: 'category-item',
      'data-category-id': category.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        padding: '16px 20px',
        borderBottom: index < listCategories.length - 1 ? '1px solid #F2F2F7' : 'none',
        cursor: 'pointer'
      }
    }, [
      React.createElement('div', {
        key: 'icon',
        style: {
          fontSize: '24px',
          marginRight: '16px',
          width: '40px',
          textAlign: 'center'
        }
      }, category.icon),
      React.createElement('div', {
        key: 'content',
        style: { flex: 1 }
      }, [
        React.createElement('div', {
          key: 'title',
          style: {
            fontSize: '16px',
            fontWeight: '600',
            color: '#1D1D1F',
            marginBottom: '2px'
          }
        }, category.title),
        React.createElement('div', {
          key: 'count',
          style: {
            fontSize: '13px',
            color: '#8E8E93'
          }
        }, `${category.count} товаров`)
      ]),
      React.createElement('div', {
        key: 'arrow',
        style: {
          fontSize: '16px',
          color: '#C7C7CC'
        }
      }, '›')
    ])
  ));
  
  return ReactDOMServer.renderToString(component);
}

/**
 * Other menu types
 */
function renderSegmentedMenu(data) {
  const { items = [] } = data;
  
  return React.createElement('div', { className: 'segmented-menu' },
    React.createElement('div', {
      className: 'segmented-menu-items',
      style: {
        display: 'flex',
        background: '#f0f0f0',
        borderRadius: '25px',
        padding: '4px',
        gap: '4px'
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: `menu-item ${item.active ? 'active' : ''}`,
          'data-action': item.id,
          style: {
            flex: 1,
            padding: '10px',
            textAlign: 'center',
            borderRadius: '20px',
            background: item.active ? 'white' : 'transparent',
            boxShadow: item.active ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
            transition: 'all 0.3s',
            cursor: 'pointer'
          }
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon),
          React.createElement('div', { 
            className: 'menu-label',
            style: { fontSize: '11px', marginTop: '4px' }
          }, item.label)
        )
      )
    )
  );
}

function renderAnimatedMenu(data) {
  return renderSegmentedMenu(data); // Reuse segmented menu for now
}

function renderGlowMenu(data) {
  const { items = [] } = data;
  
  return React.createElement('div', { 
    className: 'glow-menu',
    style: {
      background: '#1a1a1a',
      padding: '10px'
    }
  },
    React.createElement('div', {
      className: 'glow-menu-items',
      style: {
        display: 'flex',
        justifyContent: 'space-around'
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id,
          style: {
            padding: '10px',
            color: 'white',
            textAlign: 'center',
            cursor: 'pointer',
            filter: item.active ? 'drop-shadow(0 0 10px #00ff00)' : 'none',
            transition: 'filter 0.3s'
          }
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon),
          React.createElement('div', { className: 'menu-label' }, item.label)
        )
      )
    )
  );
}

function renderShadowMenu(data) {
  const { items = [] } = data;
  
  return React.createElement('div', { 
    className: 'shadow-menu',
    style: {
      background: 'white',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.1)',
      padding: '10px 0'
    }
  },
    React.createElement('div', {
      className: 'shadow-menu-items',
      style: {
        display: 'flex',
        justifyContent: 'space-around'
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id,
          style: {
            padding: '10px',
            textAlign: 'center',
            cursor: 'pointer',
            textShadow: item.active ? '0 2px 4px rgba(0,0,0,0.2)' : 'none'
          }
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon),
          React.createElement('div', { className: 'menu-label' }, item.label)
        )
      )
    )
  );
}

module.exports = {
  renderSaleTimer,
  renderPromoCode,
  renderVideoCardCategories,
  renderSpringSale,
  renderGridCategories,
  renderListCategories
}; 