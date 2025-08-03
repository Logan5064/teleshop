/**
 * 📦 ICON SYSTEM - Система наборов иконок для SSR
 * Централизованное управление всеми наборами иконок
 */

const { OutlineIcons } = require('./sets/outline');
const { renderIcon, renderInlineIcon } = require('./iconRenderer');

// 🎨 ДОСТУПНЫЕ НАБОРЫ ИКОНОК
const IconSets = {
  outline: OutlineIcons,
  // filled: FilledIcons,     // Будущий набор
  // duotone: DuotoneIcons,   // Будущий набор
  // interface: InterfaceIcons // Будущий набор
};

/**
 * Получает иконку из набора по имени
 * @param {string} setName - Название набора ('outline', 'filled', etc.)
 * @param {string} iconName - Название иконки ('Home', 'Search', etc.)
 * @returns {string|null} SVG строка или null если не найдено
 */
function getIcon(setName, iconName) {
  const iconSet = IconSets[setName];
  if (!iconSet) {
    console.warn(`⚠️ Набор иконок '${setName}' не найден`);
    return null;
  }

  const icon = iconSet[iconName];
  if (!icon) {
    console.warn(`⚠️ Иконка '${iconName}' не найдена в наборе '${setName}'`);
    return null;
  }

  return icon;
}

/**
 * Рендерит иконку с настройками
 * @param {string} setName - Название набора
 * @param {string} iconName - Название иконки
 * @param {Object} options - Опции рендеринга
 * @returns {string} HTML строка с SVG
 */
function renderIconFromSet(setName, iconName, options = {}) {
  const svgString = getIcon(setName, iconName);
  if (!svgString) {
    return `<span style="color: red;">[${setName}:${iconName}?]</span>`;
  }

  return renderIcon(svgString, options);
}

/**
 * Мапинг ID меню на иконки
 * @param {string} menuId - ID пункта меню
 * @param {string} iconSet - Набор иконок (по умолчанию 'outline')
 * @returns {string} HTML строка с SVG
 */
function getMenuIcon(menuId, iconSet = 'outline', options = {}) {
  const iconMap = {
    'home': 'Home',
    'main': 'Home',
    'catalog': 'Grid',
    'categories': 'Grid', 
    'cart': 'ShoppingBag',
    'basket': 'ShoppingBag',
    'profile': 'User',
    'user': 'User',
    'search': 'Search',
    'favorites': 'Heart',
    'settings': 'Settings',
    'phone': 'Phone',
    'mail': 'Mail',
    'location': 'MapPin',
    'calendar': 'Calendar',
    'star': 'Star',
    'notifications': 'Bell'
  };

  const iconName = iconMap[menuId];
  if (!iconName) {
    console.warn(`⚠️ Нет мапинга для menuId: ${menuId}`);
    return `<span>📱</span>`; // fallback
  }

  return renderIconFromSet(iconSet, iconName, {
    size: 24,
    color: 'rgba(0,0,0,0.6)',
    ...options
  });
}

module.exports = {
  IconSets,
  getIcon,
  renderIconFromSet,
  getMenuIcon,
  renderIcon,
  renderInlineIcon
};