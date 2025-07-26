/**
 * 🎭 Node.js SSR Renderer для React блоков
 * Независимый процесс для рендеринга компонентов вне Next.js ограничений
 */

const React = require('react');
const ReactDOMServer = require('react-dom/server');
const path = require('path');

// Регистрируем Babel для поддержки JSX и современного JS
require('@babel/register')({
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'classic' }]
  ],
  plugins: [
    '@babel/plugin-proposal-class-properties'
  ],
  ignore: [/node_modules/],
  cache: false
});

// Мокаем Next.js зависимости для компонентов
global.navigator = { userAgent: 'node' };
global.window = undefined;

// Простой мок для CSS imports
require.extensions['.css'] = () => {};
require.extensions['.scss'] = () => {};
require.extensions['.sass'] = () => {};

// Маппинг типов блоков (будет расширен)
const COMPONENT_MAP = {
  'sale-timer': require('../src/components/constructor/blocks/discounts/SaleTimer.tsx').SaleTimer,
  // Добавим остальные компоненты по мере необходимости
};

function renderBlock(type, data) {
  try {
    const Component = COMPONENT_MAP[type];
    
    if (!Component) {
      return `<div class="error-block">❌ Unknown component: ${type}</div>`;
    }

    // Рендерим компонент в HTML
    const html = ReactDOMServer.renderToStaticMarkup(
      React.createElement(Component, { data })
    );

    return html;
  } catch (error) {
    console.error(`❌ Render error for ${type}:`, error);
    return `<div class="error-block">❌ Render error: ${error.message}</div>`;
  }
}

// CLI интерфейс
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.error('Usage: node render-blocks.js <type> <data-json>');
    process.exit(1);
  }

  const type = args[0];
  const dataJson = args[1];
  
  try {
    const data = JSON.parse(dataJson);
    const html = renderBlock(type, data);
    console.log(html);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

module.exports = { renderBlock }; 