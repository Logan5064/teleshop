/**
 * 🎨 ICON RENDERER - Рендерер SVG иконок
 * Преобразует SVG в HTML строки с настройками
 */

/**
 * Рендерит SVG иконку в HTML строку
 * @param {string} svgString - SVG строка
 * @param {Object} options - Опции рендеринга
 * @returns {string} HTML строка с SVG
 */
function renderIcon(svgString, options = {}) {
  const {
    size = 24,
    color = 'currentColor',
    className = '',
    style = {}
  } = options;

  // Заменяем атрибуты в SVG
  let processedSvg = svgString
    .replace(/width="24"/g, `width="${size}"`)
    .replace(/height="24"/g, `height="${size}"`)
    .replace(/currentColor/g, color);

  // Добавляем класс и стили если нужно
  if (className || Object.keys(style).length > 0) {
    const styleString = Object.keys(style)
      .map(key => `${key}: ${style[key]}`)
      .join('; ');
    
    const attributes = [
      className ? `class="${className}"` : '',
      styleString ? `style="${styleString}"` : ''
    ].filter(Boolean).join(' ');

    processedSvg = processedSvg.replace('<svg ', `<svg ${attributes} `);
  }

  return processedSvg;
}

/**
 * Создает inline SVG для встраивания в HTML
 * @param {string} svgString - SVG строка  
 * @param {Object} options - Опции рендеринга
 * @returns {string} Inline SVG строка
 */
function renderInlineIcon(svgString, options = {}) {
  const {
    size = 24,
    color = 'rgba(0,0,0,0.6)',
    className = ''
  } = options;

  return renderIcon(svgString, {
    size,
    color,
    className,
    style: {
      display: 'inline-block',
      verticalAlign: 'middle'
    }
  });
}

module.exports = {
  renderIcon,
  renderInlineIcon
};