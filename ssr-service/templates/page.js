/**
 * HTML page template
 */

/**
 * Generate full HTML page
 * @param {Object} params - Page parameters
 * @returns {string} Complete HTML page
 */
function generateHTMLPage(params) {
  const {
    title = 'TeleShop',
    styles = '',
    content = '',
    scripts = '',
    blocksData = {}
  } = params;
  
  return `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>${title}</title>
    <script src="https://telegram.org/js/telegram-web-app.js"></script>
    <style>
        ${styles}
    </style>
</head>
<body class="webapp-container has-menu">
    <div class="page-wrapper">
        <div class="page-content">
            ${content}
        </div>
    </div>
    
    <script>
        // Blocks data for hydration
        window.__BLOCKS_DATA__ = ${JSON.stringify(blocksData)};
    </script>
    
    <script>
        ${scripts}
    </script>
    
    <!-- React bundle for hydration -->
    <script src="/bundle.js" defer></script>
</body>
</html>`;
}

/**
 * Generate meta tags for SEO
 * @param {Object} meta - Meta information
 * @returns {string} Meta tags HTML
 */
function generateMetaTags(meta = {}) {
  const tags = [];
  
  if (meta.description) {
    tags.push(`<meta name="description" content="${meta.description}">`);
  }
  
  if (meta.keywords) {
    tags.push(`<meta name="keywords" content="${meta.keywords}">`);
  }
  
  // Open Graph tags
  if (meta.ogTitle) {
    tags.push(`<meta property="og:title" content="${meta.ogTitle}">`);
  }
  
  if (meta.ogDescription) {
    tags.push(`<meta property="og:description" content="${meta.ogDescription}">`);
  }
  
  if (meta.ogImage) {
    tags.push(`<meta property="og:image" content="${meta.ogImage}">`);
  }
  
  return tags.join('\n    ');
}

module.exports = {
  generateHTMLPage,
  generateMetaTags
};