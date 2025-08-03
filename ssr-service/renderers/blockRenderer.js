const React = require('react');
const ReactDOMServer = require('react-dom/server');

// Import React components
const ContactsBlock = require('../blocks/contacts/ContactsBlock');

// Icon mapping for menu items
const iconMap = {
  'home': '🏠',
  'search': '🔍', 
  'heart': '❤️',
  'cart': '🛒',
  'user': '👤',
  'settings': '⚙️',
  'info': 'ℹ️',
  'phone': '📞',
  'favorites': '❤️',
  'profile': '👤'
};

// Helper function to map menu icons
const mapMenuIcons = (items) => {
  return (items || []).map(item => ({
    ...item,
    icon: iconMap[item.icon] || item.icon || '🔘'
  }));
};

// Import block renderers
const products = require('./blockTypes/products');
const cart = require('./blockTypes/cart');
const categories = require('./blockTypes/categories');
const legacy = require('./blockTypes/legacy');
const offers = require('./blockTypes/offers');

/**
 * Main block renderer
 * @param {string} type - Block type
 * @param {Object} data - Block data
 * @returns {string} Rendered HTML
 */
async function renderBlock(type, data) {
  console.log(`🎨 Rendering block: ${type}`);
  
  try {
    let component;
    
    // Render different block types
    switch (type) {
      // Products blocks
      case 'product-grid':
      case 'product-list':
      case 'product-carousel':
      case 'product-featured':
        component = products.renderProductGrid(data);
        break;
      
      // Cart blocks  
      case 'cart-summary':
      case 'cart-items':
        component = cart.renderCartSummary(data);
        break;
        
      // Categories blocks
      case 'category-grid':
      case 'category-list':
        component = categories.renderCategoryGrid(data);
        break;
        
      // Legacy blocks (moved to separate files)
      case 'sale-timer':
        component = legacy.renderSaleTimer(data);
        break;
        
      case 'promo-code':
        component = legacy.renderPromoCode(data);
        break;
        
      case 'video-card-categories':
        component = legacy.renderVideoCardCategories(data);
        break;
        
      case 'spring-sale':
        component = legacy.renderSpringSale(data);
        break;
        
      case 'grid-categories':
        component = legacy.renderGridCategories(data);
        break;
        
      case 'list-categories':
        component = legacy.renderListCategories(data);
        break;
        
      case 'elegant-offer':
        component = offers.renderElegantOffer(data);
        break;
        
      case 'flash-sale':
        component = offers.renderFlashSale(data);
        break;
        
      case 'retro-coupon':
        component = offers.renderRetroCoupon(data);
        break;
      
      // Text blocks
      case 'text-header':
        component = renderTextHeader(data);
        break;
        
      // Menu blocks
      case 'wave-menu':
      case 'classic-menu':
      case 'minimal-menu':
      case 'colorful-menu':
      case 'gradient-menu':
      case 'rounded-menu':
      case 'shadow-menu':
      case 'neon-menu':
      case 'retro-menu':
      case 'modern-menu':
      case 'elegant-menu':
      case 'playful-menu':
        component = renderMenu(type, data);
        break;
        
      // Contact blocks  
      case 'basic-contacts':
      case 'contact-card':
      case 'contact-list':
        component = renderBasicContacts(data);
        break;
        
      // Slider blocks
      case 'image-slider':
      case 'product-slider':
      case 'banner-slider':
        component = renderImageSlider(data);
        break;
        
      // Profile blocks
      case 'profile-header':
        component = renderProfileHeader(data);
        break;
        
      case 'stats-grid':
        component = renderStatsGrid(data);
        break;
        
      case 'menu-list':
        component = renderMenuList(data);
        break;
        
      case 'empty-state':
        component = renderEmptyState(data);
        break;
      
      // Default fallback
      default:
        console.warn(`Unknown block type: ${type}`);
        return '';
    }
    
    if (!component) {
      console.warn(`No component generated for block type: ${type}`);
      return '';
    }
    
    // Convert React element to HTML string only if it's a React element
    if (typeof component === 'string') {
      return component;
    } else {
      return ReactDOMServer.renderToString(component);
    }
    
  } catch (error) {
    console.error(`Error rendering block ${type}:`, error);
    return '';
  }
}

/**
 * Check if block should be hydrated on client
 */
function shouldHydrate(type) {
  const hydratedBlocks = ['spring-sale', 'flash-sale', 'interactive-menu'];
  return hydratedBlocks.includes(type);
}

/**
 * Render menu block
 */
async function renderMenuBlock(type, data) {
  const menuRenderer = require('./menuRenderer');
  const component = menuRenderer.renderMenu(type, data);
  return component;
}

/**
 * Render search header
 */
function renderSearchHeader(data) {
  const { query = '', placeholder = 'Поиск товаров...' } = data;
  
  return React.createElement('div', { className: 'search-container' },
    React.createElement('form', { className: 'search-form' },
      React.createElement('input', {
        type: 'text',
        className: 'search-input',
        placeholder: placeholder,
        defaultValue: query,
        name: 'q'
      }),
      React.createElement('button', {
        type: 'submit',
        className: 'btn btn-primary'
      }, '🔍')
    )
  );
}

/**
 * Render profile header
 */
function renderProfileHeader(data) {
  // Поддерживаем оба формата данных: новый {firstName, lastName} и старый {user: {first_name, last_name}}
  const userData = data.user || data; // Если есть user, используем его, иначе сами данные
  const firstName = data.firstName || userData.first_name || '';
  const lastName = data.lastName || userData.last_name || '';
  const username = data.username || userData.username || '';
  const telegramId = data.telegramId || userData.id || '';
  const joinDate = data.joinDate;
  
  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'Пользователь';
  const displayUsername = username ? `@${username}` : '';
  const formattedJoinDate = joinDate ? new Date(joinDate).toLocaleDateString('ru-RU') : '';
  
  return React.createElement('div', { 
    className: 'profile-header',
    style: {
      textAlign: 'center',
      padding: '24px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '16px',
      marginBottom: '20px',
      color: 'white',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
    }
  }, [
    React.createElement('div', {
      key: 'avatar',
      className: 'profile-avatar',
      style: {
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '36px',
        margin: '0 auto 16px auto',
        backdropFilter: 'blur(10px)',
        border: '2px solid rgba(255, 255, 255, 0.3)'
      }
    }, '👤'),
    React.createElement('h2', {
      key: 'name',
      className: 'profile-name',
      style: {
        margin: '0 0 8px 0',
        fontSize: '24px',
        fontWeight: 'bold',
        color: 'white'
      }
    }, fullName),
    displayUsername && React.createElement('p', {
      key: 'username',
      className: 'profile-username',
      style: {
        margin: '0 0 12px 0',
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: '16px',
        fontWeight: '500'
      }
    }, displayUsername),
    React.createElement('div', {
      key: 'info',
      className: 'profile-info',
      style: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '12px',
        padding: '12px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }
    }, [
      React.createElement('p', {
        key: 'telegram-id',
        className: 'profile-telegram-id',
        style: {
          margin: '0 0 4px 0',
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '14px'
        }
      }, `ID: ${telegramId}`),
      formattedJoinDate && React.createElement('p', {
        key: 'join-date',
        className: 'profile-join-date',
        style: {
          margin: '0',
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: '13px'
        }
      }, `С нами с ${formattedJoinDate}`)
    ].filter(Boolean))
  ].filter(Boolean));
}

/**
 * Render stats grid
 */
function renderStatsGrid(data) {
  const { stats = [] } = data;
  
  return React.createElement('div', { 
    className: 'stats-grid',
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '12px',
      marginBottom: '20px'
    }
  },
    stats.map((stat, index) =>
      React.createElement('div', {
        key: index,
        className: 'stat-card',
        style: {
          backgroundColor: '#f8f9fa',
          borderRadius: '12px',
          padding: '16px',
          textAlign: 'center',
          border: '1px solid #e9ecef',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }
      }, [
        React.createElement('div', { 
          key: 'value',
          className: 'stat-value',
          style: {
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#495057',
            marginBottom: '4px'
          }
        }, stat.value),
        React.createElement('div', { 
          key: 'label',
          className: 'stat-label',
          style: {
            fontSize: '12px',
            color: '#6c757d',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }
        }, stat.label)
      ])
    )
  );
}

/**
 * Render menu list
 */
function renderMenuList(data) {
  const { items = [] } = data;
  
  return React.createElement('div', { className: 'menu-list' },
    items.map((item, index) =>
      React.createElement('a', {
        key: index,
        href: item.href || '#',
        className: 'menu-list-item'
      },
        React.createElement('span', { className: 'menu-list-icon' }, item.icon),
        React.createElement('span', { className: 'menu-list-text' }, item.text),
        React.createElement('span', { className: 'menu-list-arrow' }, '›')
      )
    )
  );
}

/**
 * Render empty state
 */
function renderEmptyState(data) {
  const { icon = '📦', title = 'Пусто', description = 'Нет данных для отображения', buttonText, buttonAction } = data;
  
  return React.createElement('div', { 
    className: 'empty-state',
    style: {
      textAlign: 'center',
      padding: '40px 20px',
      color: '#666'
    }
  }, [
    React.createElement('div', {
      key: 'icon',
      className: 'empty-state-icon',
      style: { fontSize: '48px', marginBottom: '16px' }
    }, icon),
    React.createElement('h3', {
      key: 'title',
      className: 'empty-state-title',
      style: { marginBottom: '8px', color: '#333' }
    }, title),
    React.createElement('p', {
      key: 'description',
      className: 'empty-state-description',
      style: { marginBottom: '20px', lineHeight: '1.5' }
    }, description),
    buttonText && React.createElement('button', {
      key: 'button',
      className: 'btn btn-primary',
      'data-action': buttonAction || 'home',
      style: {
        padding: '12px 24px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
      }
    }, buttonText)
  ].filter(Boolean));
}

/**
 * Render checkout form
 */
function renderCheckoutForm(data) {
  const { fields = [] } = data;
  
  return React.createElement('form', { className: 'checkout-form' },
    React.createElement('h2', { className: 'checkout-title' }, 'Оформление заказа'),
    fields.map((field, index) =>
      React.createElement('div', {
        key: index,
        className: 'form-group'
      },
        React.createElement('label', { 
          className: 'form-label',
          htmlFor: field.name
        }, field.label),
        React.createElement('input', {
          type: field.type || 'text',
          className: 'form-input',
          name: field.name,
          id: field.name,
          placeholder: field.placeholder,
          required: field.required
        })
      )
    ),
    React.createElement('button', {
      type: 'submit',
      className: 'btn btn-primary btn-block'
    }, 'Подтвердить заказ')
  );
}

/**
 * Render default empty state
 */
function renderDefaultEmptyState(data) {
  return React.createElement('div', { className: 'empty-state' },
    React.createElement('div', { className: 'empty-icon' }, data.icon || '📭'),
    React.createElement('h2', { className: 'empty-title' }, data.title || 'Пусто'),
    React.createElement('p', { className: 'empty-message' }, 
      data.message || 'Здесь пока ничего нет'
    )
  );
}

/**
 * Renders basic contacts block
 */
function renderBasicContacts(data) {
  const component = React.createElement(ContactsBlock, { data });
  return ReactDOMServer.renderToString(component);
}

/**
 * Renders menu blocks
 */
function renderMenu(type, data) {
  let component;
  
  switch (type) {
    case 'wave-menu':
      const waveItems = mapMenuIcons(data.items || [
        { id: 'home', title: 'Главная', icon: 'home' },
        { id: 'search', title: 'Поиск', icon: 'search' },
        { id: 'favorites', title: 'Избранное', icon: 'heart' },
        { id: 'cart', title: 'Корзина', icon: 'cart' },
        { id: 'profile', title: 'Профиль', icon: 'user' }
      ]);
      
      component = React.createElement('div', {
        style: {
          padding: '5px 16px 5px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '20px',
          position: 'relative',
          overflow: 'hidden'
        }
      }, [
        // Анимированный волновой фон
        React.createElement('div', {
          key: 'wave',
          style: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '200%',
            height: '40px',
            background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.3) 25%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.3) 75%, rgba(255,255,255,0.1) 100%)',
            clipPath: 'polygon(0 50%, 12.5% 0%, 25% 50%, 37.5% 0%, 50% 50%, 62.5% 0%, 75% 50%, 87.5% 0%, 100% 50%, 100% 100%, 0 100%)',
            animation: 'waveFlow 4s ease-in-out infinite, waveGlow 2s ease-in-out infinite alternate'
          }
        }),
        React.createElement('div', {
          key: 'menu',
          style: {
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            position: 'relative',
            zIndex: 2
          }
        }, waveItems.map((item, index) => 
          React.createElement('div', {
            key: item.id,
            className: 'menu-item',
            'data-action': item.id,
            style: {
              textAlign: 'center',
              padding: '7.2px',
              borderRadius: '10.8px',
              backgroundColor: index === (data.selectedIndex || 0) ? 'rgba(255, 255, 255, 0.25)' : 'transparent',
              color: '#FFFFFF',
              backdropFilter: index === (data.selectedIndex || 0) ? 'blur(10px)' : 'none',
              cursor: 'pointer',
              pointerEvents: 'auto',
              zIndex: 10
            }
          }, [
            React.createElement('div', {
              key: 'icon',
              style: { fontSize: '18px', marginBottom: '3.6px', pointerEvents: 'none' }
            }, item.icon),
            React.createElement('div', {
              key: 'title',
              style: { fontSize: '10.8px', fontWeight: '500', pointerEvents: 'none' }
            }, item.title)
          ])
        ))
      ]);
      break;
      
    default:
      // Для других типов меню можно добавить позже
      component = React.createElement('div', {}, `Menu type ${type} not implemented`);
  }
  
  return ReactDOMServer.renderToString(component);
}

/**
 * Renders text header block
 */
function renderTextHeader(data) {
  const component = React.createElement('div', {
    style: {
      margin: '8px 0',
      padding: '16px',
      textAlign: data.align || 'center',
      fontSize: data.fontSize || '18px',
      fontWeight: data.fontWeight || 'bold',
      color: data.color || '#000000'
    }
  }, data.text || data.title || 'Text Header');
  
  return ReactDOMServer.renderToString(component);
}

/**
 * Renders image slider block
 */
function renderImageSlider(data) {
  const component = React.createElement('div', {
    style: {
      margin: '8px 0',
      padding: '16px',
      border: '1px solid #ddd',
      borderRadius: '8px'
    }
  }, `Image Slider: ${data.images?.length || 0} images`);
  
  return ReactDOMServer.renderToString(component);
}

module.exports = {
  renderBlock
};