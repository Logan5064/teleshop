const express = require('express');
const router = express.Router();
const { getShopDesign, getShopInfo } = require('../database');
const { renderPageByType, renderFullPage } = require('../renderers');

/**
 * Helper to get days since date
 */
function getDaysSince(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

/**
 * Fetch data from backend API
 */
async function fetchFromBackend(path) {
  try {
    const response = await fetch(`http://localhost:8000/api${path}`);
    if (!response.ok) {
      throw new Error(`Backend responded with ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch ${path}:`, error);
    return null;
  }
}

/**
 * Home page
 */
router.get('/:shop_id', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    
    if (!shopId || isNaN(shopId)) {
      return res.status(400).send(`
        <!DOCTYPE html>
        <html><head><title>Ошибка</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 50px;">
          <h2>❌ Неверный ID магазина</h2>
          <p>ID магазина должен быть числом</p>
        </body></html>
      `);
    }
    
    console.log(`🎭 WebApp запрос для магазина ${shopId}`);
    
    // 🏪 Получаем информацию о магазине
    const shopInfo = await getShopInfo(shopId);
    if (!shopInfo) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html><head><title>Магазин не найден</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 50px;">
          <h2>🏪 Магазин не найден</h2>
          <p>Магазин с ID ${shopId} не существует</p>
        </body></html>
      `);
    }
    
    // 🎨 Получаем дизайн магазина
    const designData = await getShopDesign(shopId);
    if (!designData || !designData.active) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html><head><title>Дизайн не найден</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 50px;">
          <h2>🎨 Дизайн не настроен</h2>
          <p>Для магазина "${shopInfo.name}" еще не создан активный дизайн</p>
          <small>ID магазина: ${shopId}</small>
        </body></html>
      `);
    }
    
    const blocks = designData.blocks_data || [];
    const pageSettings = designData.page_settings || {}; // 📱 ПОЛУЧАЕМ НАСТРОЙКИ СТРАНИЦ
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: `${shopInfo.name} - TeleShop`,
      theme: designData.theme_name || 'light',
      pageSettings // 📱 ПЕРЕДАЕМ НАСТРОЙКИ СТРАНИЦ
    });
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('Home page error:', error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body>
        <div style="text-align: center; padding: 50px;">
          <h1>Ошибка загрузки магазина</h1>
          <p>Попробуйте обновить страницу</p>
          <button onclick="window.location.reload()" style="
            background: #3390ec;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 16px;
          ">
            🔄 Перезагрузить
          </button>
        </div>
      </body>
      </html>
    `);
  }
});

/**
 * Categories page
 */
router.get('/:shop_id/categories', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    
    // Загружаем категории из API
    console.log('🔍 Загружаем категории для магазина:', shopId);
    const categoriesResponse = await fetch(`http://backend:8000/api/public/categories/${shopId}`);
    
    if (!categoriesResponse.ok) {
      console.error('❌ Ошибка загрузки категорий:', categoriesResponse.status);
      throw new Error('Failed to fetch categories');
    }
    
    const categories = await categoriesResponse.json();
    console.log('✅ Загружено категорий:', categories.length);
    
    // Загружаем дизайн магазина для стилей
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`);
    const design = designResponse.ok ? await designResponse.json() : null;
    
    // Создаем блоки для рендеринга
    const blocks = [
      {
        id: 'header',
        type: 'text-header',
        data: {
          title: 'Категории товаров',
          subtitle: 'Выберите интересующую категорию'
        }
      }
    ];
    
    // Добавляем блок категорий в зависимости от настроек
    const categoriesStyle = design?.page_settings?.categories?.layoutStyle || 'grid';
    
    if (categories && categories.length > 0) {
      blocks.push({
        id: 'categories',
        type: categoriesStyle === 'grid' ? 'grid-categories' : 
              categoriesStyle === 'list' ? 'list-categories' : 
              categoriesStyle === 'card' ? 'card-style-categories' : 'grid-categories',
        data: {
          categories: categories.map(cat => ({
            id: cat.id,
            title: cat.name,
            description: cat.description || '',
            icon: cat.emoji || '📦',
            count: cat.product_count || 0
          }))
        }
      });
    } else {
      // Если категорий нет, показываем пустое состояние
      blocks.push({
        id: 'empty-categories',
        type: 'empty-state',
        data: {
          icon: '📦',
          title: 'Категории не найдены',
          description: 'В данный момент категории товаров не добавлены',
          buttonText: 'На главную',
          buttonAction: 'home'
        }
      });
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-wave', 'floating-bubble', 'floating-minimal', 'fullwidth-wave', 'fullwidth-tab', 'fullwidth-dock'].includes(b.type)
      );
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 0 // Индекс кнопки категорий
          }
        });
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: 'Категории - TeleShop',
      theme: design?.theme_name || 'light'
    });
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('Categories page error:', error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body>
        <div style="text-align: center; padding: 50px;">
          <h1>Ошибка загрузки категорий</h1>
          <p>Попробуйте обновить страницу</p>
          <button onclick="window.location.reload()" style="
            background: #3390ec;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 16px;
          ">
            🔄 Перезагрузить
          </button>
        </div>
      </body>
      </html>
    `);
  }
});

/**
 * Category products page
 */
router.get('/:shop_id/category/:category_id', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    const categoryId = parseInt(req.params.category_id);
    
    // Загружаем товары категории
    const productsResponse = await fetch(`http://backend:8000/api/public/products/${shopId}?category_id=${categoryId}`);
    
    if (!productsResponse.ok) {
      throw new Error('Failed to fetch products');
    }
    
    const products = await productsResponse.json();
    
    // Получаем telegram_user_id из query параметров
    const telegramUserId = req.query.telegram_user_id;
    
    // Загружаем избранные товары пользователя
    let favoriteIds = [];
    if (telegramUserId) {
      try {
        const favResponse = await fetch(`http://backend:8000/api/public/favorites/${shopId}/${telegramUserId}`);
        if (favResponse.ok) {
          const favorites = await favResponse.json();
          favoriteIds = favorites.map(f => f.product.id);
        }
      } catch (error) {
        console.error('Failed to load favorites:', error);
      }
    }
    
    // Загружаем информацию о категории
    const categoriesResponse = await fetch(`http://backend:8000/api/public/categories/${shopId}`);
    const categories = categoriesResponse.ok ? await categoriesResponse.json() : [];
    const category = categories.find(c => c.id === categoryId);
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`);
    const design = designResponse.ok ? await designResponse.json() : null;
    
    // Создаем блоки для рендеринга
    const blocks = [
      {
        id: 'header',
        type: 'text-header',
        data: {
          title: category ? category.name : 'Товары категории',
          subtitle: `${products.length} товаров`
        }
      }
    ];
    
    // Добавляем блок товаров
    const productsStyle = design?.page_settings?.product?.layoutStyle || 'grid';
    
    if (products.length > 0) {
      blocks.push({
        id: 'category-products',
        type: productsStyle === 'grid' ? 'product-grid' : 'product-list',
        data: {
          products: products.map(product => ({
            id: product.id,
            title: product.name,
            price: product.price,
            image: product.image_url || '/placeholder.jpg',
            description: product.description,
            inStock: product.in_stock,
            isFavorite: favoriteIds.includes(product.id)
          })),
          showAddToCart: true,
          showFavorites: true
        }
      });
    } else {
      // Нет товаров в категории
      blocks.push({
        id: 'empty-category',
        type: 'empty-state',
        data: {
          icon: '📦',
          title: 'Товары не найдены',
          description: category ? `В категории "${category.name}" пока нет товаров` : 'В этой категории пока нет товаров',
          buttonText: 'Все категории',
          buttonAction: 'categories'
        }
      });
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-wave', 'floating-bubble', 'floating-minimal', 'fullwidth-wave', 'fullwidth-tab', 'fullwidth-dock'].includes(b.type)
      );
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 0 // Индекс кнопки категорий
          }
        });
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: category ? `${category.name} - TeleShop` : 'Категория - TeleShop',
      theme: design?.theme_name || 'light'
    });
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('Category page error:', error);
    res.status(500).send('Internal Server Error');
  }
});

/**
 * Product detail page
 */
router.get('/:shop_id/product/:product_id', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    const productId = parseInt(req.params.product_id);
    const telegramUserId = req.query.telegram_user_id;
    
    // Загружаем товар
    const productResponse = await fetch(`http://backend:8000/api/public/products/${shopId}?product_id=${productId}`);
    
    if (!productResponse.ok) {
      throw new Error('Failed to fetch product');
    }
    
    const products = await productResponse.json();
    const product = products[0]; // API возвращает массив
    
    if (!product) {
      throw new Error('Product not found');
    }
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`);
    const design = designResponse.ok ? await designResponse.json() : null;
    
    // Проверяем избранное
    let isFavorite = false;
    if (telegramUserId) {
      try {
        const checkResponse = await fetch(`http://backend:8000/api/public/favorites/${shopId}/check?telegram_user_id=${telegramUserId}&product_id=${productId}`);
        if (checkResponse.ok) {
          const result = await checkResponse.json();
          isFavorite = result.is_favorite;
        }
      } catch (error) {
        console.error('Failed to check favorite:', error);
      }
    }
    
    // Создаем блоки для рендеринга
    const blocks = [
      {
        id: 'product-detail',
        type: 'product-detail',
        data: {
          id: product.id,
          title: product.name,
          price: product.price,
          image: product.image_url || '/placeholder.jpg',
          description: product.description,
          inStock: product.in_stock,
          isFavorite: isFavorite,
          telegramUserId: telegramUserId
        }
      }
    ];
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-wave', 'floating-bubble', 'floating-minimal', 'fullwidth-wave', 'fullwidth-tab', 'fullwidth-dock'].includes(b.type)
      );
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: -1 // Нет активной кнопки на странице товара
          }
        });
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: `${product.name} - TeleShop`,
      theme: design?.theme_name || 'light'
    });
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('Product page error:', error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Товар не найден - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body>
        <div style="text-align: center; padding: 50px;">
          <h1>Товар не найден</h1>
          <p>Возможно, товар был удален или перемещен</p>
          <button onclick="window.history.back()" style="
            background: #3390ec;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 16px;
          ">
            ← Назад
          </button>
        </div>
      </body>
      </html>
    `);
  }
});

/**
 * Cart page
 */
router.get('/:shop_id/cart', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    const telegramUserId = req.query.telegram_user_id;
    console.log(`🛒 Rendering cart for shop ${shopId}, user ${telegramUserId}`);
    
    if (!telegramUserId) {
      return res.status(400).send('Требуется telegram_user_id');
    }
    
    // Загружаем данные корзины из API
    const cartResponse = await fetch(`http://backend:8000/api/public/cart/${shopId}/${telegramUserId}`);
    
    if (!cartResponse.ok) {
      throw new Error('Failed to fetch cart');
    }
    
    const cartData = await cartResponse.json();
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`);
    const design = designResponse.ok ? await designResponse.json() : null;
    
    // Создаем блоки для рендеринга
    const blocks = [
      {
        id: 'header',
        type: 'text-header',
        data: {
          title: '🛒 Корзина',
          subtitle: cartData.items.length > 0 ? `${cartData.items.length} товаров` : 'Корзина пуста'
        }
      }
    ];
    
    // Если корзина не пуста, добавляем товары
    if (cartData.items.length > 0) {
      blocks.push({
        id: 'cart-items',
        type: 'cart-list',
        data: {
          items: cartData.items,
          total: cartData.total
        }
      });
      
      // Кнопка оформления заказа
      blocks.push({
        id: 'checkout-button',
        type: 'action-button',
        data: {
          text: `Оформить заказ на ${cartData.total} ₽`,
          action: 'checkout',
          style: 'primary'
        }
      });
    } else {
      // Сообщение о пустой корзине
      blocks.push({
        id: 'empty-cart',
        type: 'empty-state',
        data: {
          icon: '🛒',
          title: 'Корзина пуста',
          description: 'Добавьте товары из каталога',
          buttonText: 'Перейти в каталог',
          buttonAction: 'categories'
        }
      });
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-wave', 'floating-bubble', 'floating-minimal', 'fullwidth-wave', 'fullwidth-tab', 'fullwidth-dock'].includes(b.type)
      );
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 3 // Индекс кнопки корзины
          }
        });
      }
    }
    
    const html = await renderPageByType('cart', {
      design,
      cartItems: cartData.items,
      total: cartData.total,
      shopId,
      pageType: 'cart',
      title: 'Корзина'
    }, { shopId });
    
    res.send(html);
    
  } catch (error) {
    console.error('Error rendering cart page:', error);
    res.status(500).send('Internal Server Error');
  }
});

/**
 * Favorites page
 */
router.get('/:shop_id/favorites', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    const telegramUserId = req.query.telegram_user_id;
    console.log(`❤️ Rendering favorites for shop ${shopId}, user ${telegramUserId}`);
    
    if (!telegramUserId) {
      return res.status(400).send('Требуется telegram_user_id');
    }
    
    // Загружаем избранные товары
    const favoritesResponse = await fetch(`http://backend:8000/api/public/favorites/${shopId}/${telegramUserId}`);
    let favorites = [];
    
    if (favoritesResponse.ok) {
      const favoritesData = await favoritesResponse.json();
      favorites = favoritesData.products || [];
    }
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`);
    const design = designResponse.ok ? await designResponse.json() : null;
    
    // Создаем блоки для рендеринга
    const blocks = [
      {
        id: 'header',
        type: 'text-header',
        data: {
          title: '❤️ Избранное',
          subtitle: favorites.length > 0 ? `${favorites.length} товаров` : 'Нет избранных товаров'
        }
      }
    ];
    
    if (favorites.length > 0) {
      blocks.push({
        id: 'favorites-grid',
        type: 'product-grid',
        data: {
          products: favorites,
          showAddToCart: true,
          showFavorites: true
        }
      });
    } else {
      blocks.push({
        id: 'empty-favorites',
        type: 'empty-state',
        data: {
          icon: '❤️',
          title: 'Нет избранных товаров',
          description: 'Добавьте товары в избранное, чтобы быстро к ним вернуться',
          buttonText: 'Перейти в каталог',
          buttonAction: 'categories'
        }
      });
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-wave', 'floating-bubble', 'floating-minimal', 'fullwidth-wave', 'fullwidth-tab', 'fullwidth-dock'].includes(b.type)
      );
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 2 // Индекс кнопки избранного
          }
        });
      }
    }
    
    const html = await renderPageByType('favorites', { design, favorites }, { shopId });
    res.send(html);
    
  } catch (error) {
    console.error('Error rendering favorites page:', error);
    res.status(500).send('Internal Server Error');
  }
});

/**
 * Profile page
 */
router.get('/:shop_id/profile', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    const telegramUserId = req.query.telegram_user_id;
    console.log(`👤 Rendering profile for shop ${shopId}, user ${telegramUserId}`);
    
    if (!telegramUserId) {
      return res.status(400).send('Требуется telegram_user_id');
    }
    
    // Загружаем заказы пользователя
    const ordersResponse = await fetch(`http://backend:8000/api/public/orders/${shopId}/user/${telegramUserId}`);
    let orders = [];
    
    if (ordersResponse.ok) {
      orders = await ordersResponse.json();
    }
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`);
    const design = designResponse.ok ? await designResponse.json() : null;
    
    // Получаем данные пользователя из URL параметров Telegram WebApp
    const tgUser = {
      id: telegramUserId,
      first_name: req.query.first_name || 'Пользователь',
      last_name: req.query.last_name || '',
      username: req.query.username || ''
    };
    
    // Создаем блоки для рендеринга
    const blocks = [
      {
        id: 'profile-header',
        type: 'profile-header',
        data: {
          firstName: tgUser.first_name,
          lastName: tgUser.last_name,
          username: tgUser.username,
          telegramId: tgUser.id,
          joinDate: subscriber?.created_at
        }
      }
    ];
    
    // Статистика
    blocks.push({
      id: 'profile-stats',
      type: 'stats-grid',
      data: {
        stats: [
          { icon: '🛍️', label: 'Заказов', value: orders.length },
          { icon: '❤️', label: 'В избранном', value: subscriber?.favorites_count || 0 },
          { icon: '💳', label: 'Бонусов', value: subscriber?.bonus_points || 0 },
          { icon: '📅', label: 'С нами', value: subscriber ? getDaysSince(subscriber.created_at) + ' дней' : '0 дней' }
        ]
      }
    });
    
    // Меню профиля
    blocks.push({
      id: 'profile-menu',
      type: 'menu-list',
      data: {
        items: [
          { icon: '📦', title: 'Мои заказы', subtitle: `${orders.length} заказов`, action: 'orders' },
          { icon: '📍', title: 'Адреса доставки', subtitle: 'Управление адресами', action: 'addresses' },
          { icon: '💳', title: 'Способы оплаты', subtitle: 'Карты и счета', action: 'payment' },
          { icon: '🔔', title: 'Уведомления', subtitle: 'Настройки уведомлений', action: 'notifications' },
          { icon: '❓', title: 'Помощь', subtitle: 'Часто задаваемые вопросы', action: 'help' }
        ]
      }
    });
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-wave', 'floating-bubble', 'floating-minimal', 'fullwidth-wave', 'fullwidth-tab', 'fullwidth-dock'].includes(b.type)
      );
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 4 // Индекс кнопки профиля
          }
        });
      }
    }
    
    const html = await renderPageByType('profile', { 
      design, 
      user: tgUser, 
      cartCount: 0, // No cart data here, so set to 0
      favoritesCount: subscriber?.favorites_count || 0,
      ordersCount: orders.length,
      shopId,
      pageType: 'profile',
      title: 'Профиль'
    }, { shopId });
    
    res.send(html);
    
  } catch (error) {
    console.error('Error rendering profile page:', error);
    res.status(500).send('Internal Server Error');
  }
});

/**
 * Search page
 */
router.get('/:shop_id/search', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    const query = req.query.q || '';
    const telegramUserId = req.query.telegram_user_id;
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`);
    const design = designResponse.ok ? await designResponse.json() : null;
    
    // Создаем блоки для рендеринга
    const blocks = [
      {
        id: 'search-header',
        type: 'search-header',
        data: {
          query: query,
          placeholder: 'Поиск товаров...'
        }
      }
    ];
    
    // Если есть поисковый запрос, ищем товары
    if (query.trim()) {
      // Загружаем товары по запросу
      const productsResponse = await fetch(`http://backend:8000/api/public/products/${shopId}?search=${encodeURIComponent(query)}`);
      
      if (productsResponse.ok) {
        const products = await productsResponse.json();
        
        // Загружаем избранные товары пользователя
        let favoriteIds = [];
        if (telegramUserId) {
          try {
            const favResponse = await fetch(`http://backend:8000/api/public/favorites/${shopId}/${telegramUserId}`);
            if (favResponse.ok) {
              const favorites = await favResponse.json();
              favoriteIds = favorites.map(f => f.product.id);
            }
          } catch (error) {
            console.error('Failed to load favorites:', error);
          }
        }
        
        if (products.length > 0) {
          const productsStyle = design?.page_settings?.product?.layoutStyle || 'grid';
          
          blocks.push({
            id: 'search-results',
            type: productsStyle === 'grid' ? 'product-grid' : 'product-list',
            data: {
              products: products.map(product => ({
                ...product,
                isFavorite: favoriteIds.includes(product.id)
              })),
              showAddToCart: true,
              showFavorites: true,
              title: `Найдено товаров: ${products.length}`
            }
          });
        } else {
          // Товары не найдены
          blocks.push({
            id: 'no-results',
            type: 'empty-state',
            data: {
              icon: '🔍',
              title: 'Товары не найдены',
              description: `По запросу "${query}" ничего не найдено`,
              buttonText: 'Очистить поиск',
              buttonAction: 'clear-search'
            }
          });
        }
      }
    } else {
      // Пустой поиск - показываем подсказки
      blocks.push({
        id: 'search-suggestions',
        type: 'empty-state',
        data: {
          icon: '🔍',
          title: 'Поиск товаров',
          description: 'Введите название товара или категории',
          buttonText: 'Все категории',
          buttonAction: 'categories'
        }
      });
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-wave', 'floating-bubble', 'floating-minimal', 'fullwidth-wave', 'fullwidth-tab', 'fullwidth-dock'].includes(b.type)
      );
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 1 // Индекс кнопки поиска
          }
        });
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: query ? `Поиск: ${query} - TeleShop` : 'Поиск - TeleShop',
      theme: design?.theme_name || 'light'
    });
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('Error rendering search page:', error);
    res.status(500).send('Internal Server Error');
  }
});

/**
 * Checkout page
 */
router.get('/:shop_id/checkout', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id);
    const telegramUserId = req.query.telegram_user_id;
    
    if (!telegramUserId) {
      return res.status(400).send('Требуется telegram_user_id');
    }
    
    // Загружаем корзину
    const cartResponse = await fetch(`http://backend:8000/api/public/cart/${shopId}/${telegramUserId}`);
    
    if (!cartResponse.ok) {
      throw new Error('Failed to fetch cart');
    }
    
    const cartData = await cartResponse.json();
    
    // Если корзина пуста, перенаправляем
    if (cartData.items.length === 0) {
      return res.redirect(`/webapp/${shopId}/cart?telegram_user_id=${telegramUserId}`);
    }
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`);
    const design = designResponse.ok ? await designResponse.json() : null;
    
    // Создаем блоки для рендеринга
    const blocks = [
      {
        id: 'checkout-header',
        type: 'text-header',
        data: {
          title: 'Оформление заказа',
          subtitle: `${cartData.items.length} товаров на сумму ${cartData.total} ₽`
        }
      }
    ];
    
    // Форма оформления заказа
    blocks.push({
      id: 'checkout-form',
      type: 'checkout-form',
      data: {
        items: cartData.items,
        total: cartData.total,
        deliveryMethods: [
          { id: 'pickup', name: 'Самовывоз', price: 0, icon: '🏪' },
          { id: 'delivery', name: 'Доставка курьером', price: 300, icon: '🚚' }
        ],
        paymentMethods: [
          { id: 'cash', name: 'Наличными при получении', icon: '💵' },
          { id: 'card', name: 'Картой при получении', icon: '💳' },
          { id: 'online', name: 'Оплата онлайн', icon: '📱' }
        ]
      }
    });
    
    // Добавляем меню внизу (если есть)
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-wave', 'floating-bubble', 'floating-minimal', 'fullwidth-wave', 'fullwidth-tab', 'fullwidth-dock'].includes(b.type)
      );
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 3 // Индекс кнопки корзины
          }
        });
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: 'Оформление заказа - TeleShop',
      theme: design?.theme_name || 'light'
    });
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('Checkout page error:', error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body>
        <div style="text-align: center; padding: 50px;">
          <h1>Ошибка оформления заказа</h1>
          <p>Попробуйте вернуться в корзину</p>
          <button onclick="window.history.back()" style="
            background: #3390ec;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 16px;
          ">
            ← Назад
          </button>
        </div>
      </body>
      </html>
    `);
  }
});

module.exports = router;