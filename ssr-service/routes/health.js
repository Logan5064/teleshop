const express = require('express');
const router = express.Router();
const { renderFullPage } = require('../renderers');
const { testConnection } = require('../database');

/**
 * Test page with demo blocks
 */
router.get('/test', async (req, res) => {
  try {
    const testBlocks = [
      {
        type: 'spring-sale',
        data: {
          title: '🎉 Тестовая распродажа!',
          description: 'Это демо-страница для проверки рендеринга',
          discount: '-70%'
        }
      },
      {
        type: 'product-grid',
        data: {
          products: [
            {
              id: 1,
              name: 'Тестовый товар 1',
              price: 999,
              image: 'https://via.placeholder.com/200'
            },
            {
              id: 2,
              name: 'Тестовый товар 2',
              price: 1499,
              image: 'https://via.placeholder.com/200'
            }
          ]
        }
      },
      {
        type: 'basic-contacts',
        data: {
          phone: '+7 (999) 123-45-67',
          email: 'test@example.com',
          address: 'г. Москва, ул. Тестовая, д. 1'
        }
      },
      {
        type: 'wave-menu',
        data: {
          items: [
            { id: 'home', label: 'Главная' },
            { id: 'search', label: 'Поиск' },
            { id: 'favorites', label: 'Избранное' },
            { id: 'cart', label: 'Корзина' },
            { id: 'profile', label: 'Профиль' }
          ]
        }
      }
    ];
    
    const html = await renderFullPage(testBlocks, {
      title: 'Test Page',
      shopId: 1
    });
    
    res.send(html);
    
  } catch (error) {
    console.error('Test page error:', error);
    res.status(500).send('Error rendering test page');
  }
});

/**
 * Health check endpoint
 */
router.get('/health', async (req, res) => {
  try {
    const dbConnected = await testConnection();
    
    const health = {
      status: 'ok',
      service: 'ssr-service',
      version: '2.0.0',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      database: dbConnected ? 'connected' : 'disconnected'
    };
    
    res.json(health);
    
  } catch (error) {
    res.status(500).json({
      status: 'error',
      service: 'ssr-service',
      error: error.message
    });
  }
});

/**
 * Basic info endpoint
 */
router.get('/info', (req, res) => {
  res.json({
    service: 'TeleShop SSR Service',
    version: '2.0.0',
    description: 'Server-Side Rendering service for Telegram WebApp shops',
    endpoints: [
      'POST /render - Render single block',
      'POST /render-webapp - Render full page',
      'GET /webapp/:shop_id/* - WebApp pages',
      'GET /test - Test page',
      'GET /health - Health check'
    ]
  });
});

module.exports = router;