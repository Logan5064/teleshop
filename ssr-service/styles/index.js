const fs = require('fs');
const path = require('path');

/**
 * Загружает и объединяет все CSS файлы
 * @returns {string} Объединенные стили
 */
function getAllStyles() {
  const styleFiles = [
    'base.css',
    'animations.css',
    'components.css',
    'menus.css'
  ];

  let combinedStyles = '';

  styleFiles.forEach(file => {
    try {
      const filePath = path.join(__dirname, file);
      const content = fs.readFileSync(filePath, 'utf8');
      combinedStyles += `\n/* === ${file} === */\n${content}\n`;
    } catch (error) {
      console.error(`Failed to load ${file}:`, error.message);
    }
  });

  return combinedStyles;
}

/**
 * Получает стили для конкретной страницы
 * @param {string} pageType - Тип страницы
 * @returns {string} Дополнительные стили для страницы
 */
function getPageStyles(pageType) {
  const pageStyles = {
    'product': `
      .product-detail {
        padding: 16px;
      }
      .product-detail-image {
        width: 100%;
        aspect-ratio: 1;
        object-fit: cover;
        border-radius: 12px;
        margin-bottom: 16px;
      }
    `,
    'cart': `
      .cart-summary {
        position: fixed;
        bottom: 80px;
        left: 0;
        right: 0;
        background: var(--tg-theme-bg-color, #ffffff);
        border-top: 1px solid var(--tg-theme-secondary-bg-color, #e0e0e0);
        padding: 16px;
      }
    `,
    'checkout': `
      .checkout-form {
        padding: 16px;
      }
      .form-group {
        margin-bottom: 16px;
      }
      .form-label {
        display: block;
        font-size: 14px;
        font-weight: 500;
        margin-bottom: 8px;
        color: var(--tg-theme-text-color, #000000);
      }
      .form-input {
        width: 100%;
        padding: 12px 16px;
        border: 1px solid var(--tg-theme-secondary-bg-color, #e0e0e0);
        border-radius: 8px;
        font-size: 16px;
        background: var(--tg-theme-bg-color, #ffffff);
        color: var(--tg-theme-text-color, #000000);
      }
    `
  };

  return pageStyles[pageType] || '';
}

module.exports = {
  getAllStyles,
  getPageStyles
};