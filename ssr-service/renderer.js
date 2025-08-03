/**
 * 🎨 RENDERER MODULE - Рефакторинговая версия
 * Теперь использует модульную архитектуру
 */

// Re-export functions from new modules
const { renderBlock, renderFullPage, renderPageByType } = require('./renderers');

// Keep legacy functions for backward compatibility
const React = require('react');
const ReactDOMServer = require('react-dom/server');



// Импортируем готовые React компоненты
const SpringSale = require('./blocks/discounts/SpringSale');
const ContactsBlock = require('./blocks/contacts/ContactsBlock');

/**
 * Legacy render functions for blocks not yet migrated
 */
async function renderLegacyBlock(type, data) {
  let component = null;
  
  switch(type) {
    // Spring Sale Block - используем готовый компонент
    case 'spring-sale':
      component = React.createElement(SpringSale, { data });
      break;
      
    // Basic Contacts Block - используем готовый компонент
    case 'basic-contacts':
      component = React.createElement(ContactsBlock, { data });
      break;
      
    default:
      // For unknown legacy blocks
      return '';
  }
  
  if (!component) return '';
  
  const wrappedComponent = React.createElement('div', {
    'data-block-type': type,
    'data-hydrate': type === 'spring-sale' ? type : undefined
  }, component);
  
  return ReactDOMServer.renderToString(wrappedComponent);
}

// Override renderBlock to support legacy blocks
const originalRenderBlock = renderBlock;
const customRenderBlock = async function(type, data) {
  // Check if it's a legacy block
  if (['spring-sale', 'basic-contacts'].includes(type)) {
    return renderLegacyBlock(type, data);
  }
  
  // Use new modular renderer
  return originalRenderBlock(type, data);
};

// Export all functions
module.exports = {
  renderBlock: customRenderBlock,
  renderFullPage,
  renderPageByType
};