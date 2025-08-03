const express = require('express')
const cors = require('cors')
const path = require('path')
const { renderBlock, renderFullPage } = require('./renderer')
const { getShopDesign, getShopInfo, testConnection } = require('./database')

const app = express()
const PORT = process.env.PORT || 3001

// 🛠️ Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))

// 📁 Статичные файлы (bundle.js и другие ассеты)
app.use(express.static(path.join(__dirname, 'dist')))

// 📝 Логирование запросов
app.use((req, res, next) => {
  console.log(`📡 ${new Date().toISOString()} - ${req.method} ${req.path}`)
  next()
})

// 🎯 Главный endpoint для рендеринга блоков
app.post('/render', async (req, res) => {
  try {
    const { type, data } = req.body
    
    if (!type) {
      return res.status(400).json({
        success: false,
        error: 'Block type is required'
      })
    }
    
    console.log(`🎭 SSR Request: ${type}`, data ? Object.keys(data) : 'no data')
    
    const startTime = Date.now()
    const html = await renderBlock(type, data || {})
    const renderTime = Date.now() - startTime
    
    console.log(`✅ SSR Success: ${type} (${renderTime}ms)`)
    
    res.json({
      success: true,
      html,
      type,
      renderTime,
      timestamp: new Date().toISOString()
    })
    
  } catch (error) {
    console.error('❌ SSR Error:', error)
    res.status(500).json({
      success: false,
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    })
  }
})

// 🎭 Новый endpoint для полного рендеринга WebApp с hydration
app.post('/render-webapp', async (req, res) => {
  try {
    const { blocks, options = {} } = req.body
    
    if (!blocks || !Array.isArray(blocks)) {
      return res.status(400).json({
        success: false,
        error: 'Blocks array is required'
      })
    }
    
    console.log(`🎭 WebApp Request: ${blocks.length} blocks`, blocks.map(b => b.type))
    
    const startTime = Date.now()
    const fullHtml = await renderFullPage(blocks, options)
    const renderTime = Date.now() - startTime
    
    console.log(`✅ WebApp Success: ${blocks.length} blocks (${renderTime}ms)`)
    
    // Отправляем HTML как текст (не JSON)
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('❌ WebApp Error:', error)
    res.status(500).json({
      success: false,
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    })
  }
})

// 🎭 Тестовый endpoint для демонстрации React Hydration
app.get('/test', async (req, res) => {
  try {
    const testBlocks = [
      {
        type: 'spring-sale',
        data: {
          title: '🌸 Весенняя распродажа',
          description: 'Скидки до 50% на все товары!',
          discount: '50%',
          code: 'SPRING50'
        }
      }
    ]
    
    const fullHtml = await renderFullPage(testBlocks, {
      title: 'TeleShop WebApp - React Hydration Test',
      theme: 'light'
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('❌ Test Error:', error)
    res.status(500).send(`Error: ${error.message}`)
  }
})

// 🏥 Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'ssr-service',
    version: '1.0.0',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

// 🛒 Страница корзины
app.get('/webapp/:shop_id/cart', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    const telegramUserId = req.query.telegram_user_id
    
    if (!telegramUserId) {
      return res.status(400).send('Требуется telegram_user_id')
    }
    
    // Загружаем данные корзины из API
    const cartResponse = await fetch(`http://backend:8000/api/public/cart/${shopId}/${telegramUserId}`)
    
    if (!cartResponse.ok) {
      throw new Error('Failed to fetch cart')
    }
    
    const cartData = await cartResponse.json()
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`)
    const design = designResponse.ok ? await designResponse.json() : null
    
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
    ]
    
    // Если корзина не пуста, добавляем товары
    if (cartData.items.length > 0) {
      blocks.push({
        id: 'cart-items',
        type: 'cart-list',
        data: {
          items: cartData.items,
          total: cartData.total
        }
      })
      
      // Кнопка оформления заказа
      blocks.push({
        id: 'checkout-button',
        type: 'action-button',
        data: {
          text: `Оформить заказ на ${cartData.total} ₽`,
          action: 'checkout',
          style: 'primary'
        }
      })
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
      })
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(b.type)
      )
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 3 // Индекс кнопки корзины
          }
        })
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: 'Корзина - TeleShop',
      theme: design?.theme_name || 'light',
      telegramUserId // Передаем для использования в JS
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('Cart page error:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body style="font-family: system-ui; padding: 20px; text-align: center;">
        <h2>❌ Ошибка загрузки корзины</h2>
        <p>${error.message}</p>
        <button onclick="window.history.back()" style="
          background: #007AFF; 
          color: white; 
          border: none; 
          padding: 12px 24px; 
          border-radius: 8px; 
          margin-top: 20px;
        ">← Назад</button>
      </body>
      </html>
    `)
  }
})

// 👤 Страница профиля
app.get('/webapp/:shop_id/profile', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    const telegramUserId = req.query.telegram_user_id
    
    if (!telegramUserId) {
      return res.status(400).send('Требуется telegram_user_id')
    }
    
    // Загружаем информацию о подписчике
    const subscriberResponse = await fetch(`http://backend:8000/api/public/subscribers/${shopId}/${telegramUserId}`)
    let subscriber = null
    
    if (subscriberResponse.ok) {
      subscriber = await subscriberResponse.json()
    }
    
    // Загружаем заказы пользователя
    const ordersResponse = await fetch(`http://backend:8000/api/public/orders/${shopId}/user/${telegramUserId}`)
    let orders = []
    
    if (ordersResponse.ok) {
      orders = await ordersResponse.json()
    }
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`)
    const design = designResponse.ok ? await designResponse.json() : null
    
    // Получаем информацию из Telegram WebApp
    const tgUser = {
      id: telegramUserId,
      first_name: req.query.first_name || 'Пользователь',
      last_name: req.query.last_name || '',
      username: req.query.username || ''
    }
    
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
    ]
    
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
    })
    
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
    })
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(b.type)
      )
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 4 // Индекс кнопки профиля
          }
        })
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: 'Профиль - TeleShop',
      theme: design?.theme_name || 'light',
      telegramUserId
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('Profile page error:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body style="font-family: system-ui; padding: 20px; text-align: center;">
        <h2>❌ Ошибка загрузки профиля</h2>
        <p>${error.message}</p>
        <button onclick="window.history.back()" style="
          background: #007AFF; 
          color: white; 
          border: none; 
          padding: 12px 24px; 
          border-radius: 8px; 
          margin-top: 20px;
        ">← Назад</button>
      </body>
      </html>
    `)
  }
})

// Вспомогательная функция для подсчета дней
function getDaysSince(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now - date)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

// ❤️ Страница избранного
app.get('/webapp/:shop_id/favorites', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    const telegramUserId = req.query.telegram_user_id
    
    if (!telegramUserId) {
      return res.status(400).send('Требуется telegram_user_id')
    }
    
    // Загружаем избранные товары из API
    const favoritesResponse = await fetch(`http://backend:8000/api/public/favorites/${shopId}/${telegramUserId}`)
    
    if (!favoritesResponse.ok) {
      throw new Error('Failed to fetch favorites')
    }
    
    const favorites = await favoritesResponse.json()
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`)
    const design = designResponse.ok ? await designResponse.json() : null
    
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
    ]
    
    // Если есть избранные товары
    if (favorites.length > 0) {
      const productsStyle = design?.page_settings?.product?.layoutStyle || 'grid'
      
      blocks.push({
        id: 'favorites',
        type: productsStyle === 'grid' ? 'product-grid' : 'product-list',
        data: {
          products: favorites.map(item => ({
            id: item.product.id,
            title: item.product.name,
            price: item.product.price,
            image: item.product.image_url || '/placeholder.jpg',
            description: item.product.description,
            inStock: item.product.in_stock,
            isFavorite: true
          }))
        }
      })
    } else {
      // Сообщение о пустом избранном
      blocks.push({
        id: 'empty-favorites',
        type: 'empty-state',
        data: {
          icon: '❤️',
          title: 'Нет избранных товаров',
          description: 'Добавьте товары в избранное из каталога',
          buttonText: 'Перейти в каталог',
          buttonAction: 'categories'
        }
      })
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(b.type)
      )
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 2 // Индекс кнопки избранного
          }
        })
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: 'Избранное - TeleShop',
      theme: design?.theme_name || 'light',
      telegramUserId
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('Favorites page error:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body style="font-family: system-ui; padding: 20px; text-align: center;">
        <h2>❌ Ошибка загрузки избранного</h2>
        <p>${error.message}</p>
        <button onclick="window.history.back()" style="
          background: #007AFF; 
          color: white; 
          border: none; 
          padding: 12px 24px; 
          border-radius: 8px; 
          margin-top: 20px;
        ">← Назад</button>
      </body>
      </html>
    `)
  }
})

// 🔍 Страница поиска
app.get('/webapp/:shop_id/search', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    const query = req.query.q || ''
    const telegramUserId = req.query.telegram_user_id
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`)
    const design = designResponse.ok ? await designResponse.json() : null
    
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
    ]
    
    // Если есть поисковый запрос, ищем товары
    if (query.trim()) {
      // Загружаем товары по запросу
      const productsResponse = await fetch(`http://backend:8000/api/public/products/${shopId}?search=${encodeURIComponent(query)}`)
      
      if (productsResponse.ok) {
        const products = await productsResponse.json()
        
        // Загружаем избранные товары пользователя
        let favoriteIds = []
        if (telegramUserId) {
          try {
            const favResponse = await fetch(`http://backend:8000/api/public/favorites/${shopId}/${telegramUserId}`)
            if (favResponse.ok) {
              const favorites = await favResponse.json()
              favoriteIds = favorites.map(f => f.product.id)
            }
          } catch (error) {
            console.error('Failed to load favorites:', error)
          }
        }
        
        if (products.length > 0) {
          const productsStyle = design?.page_settings?.product?.layoutStyle || 'grid'
          
          blocks.push({
            id: 'search-results',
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
              }))
            }
          })
        } else {
          // Нет результатов
          blocks.push({
            id: 'no-results',
            type: 'empty-state',
            data: {
              icon: '🔍',
              title: 'Ничего не найдено',
              description: `По запросу "${query}" товаров не найдено`,
              buttonText: 'Очистить поиск',
              buttonAction: 'clear-search'
            }
          })
        }
      }
    } else {
      // Показываем популярные категории или товары
      blocks.push({
        id: 'search-suggestions',
        type: 'empty-state',
        data: {
          icon: '🔍',
          title: 'Что вы ищете?',
          description: 'Введите название товара для поиска'
        }
      })
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(b.type)
      )
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 1 // Индекс кнопки поиска
          }
        })
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: 'Поиск - TeleShop',
      theme: design?.theme_name || 'light',
      telegramUserId
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('Search page error:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body style="font-family: system-ui; padding: 20px; text-align: center;">
        <h2>❌ Ошибка поиска</h2>
        <p>${error.message}</p>
        <button onclick="window.history.back()" style="
          background: #007AFF; 
          color: white; 
          border: none; 
          padding: 12px 24px; 
          border-radius: 8px; 
          margin-top: 20px;
        ">← Назад</button>
      </body>
      </html>
    `)
  }
})

// 📱 Страница категорий
app.get('/webapp/:shop_id/categories', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    
    // Загружаем категории из API
    console.log('🔍 Загружаем категории для магазина:', shopId)
    const categoriesResponse = await fetch(`http://backend:8000/api/public/categories/${shopId}`)
    
    if (!categoriesResponse.ok) {
      console.error('❌ Ошибка загрузки категорий:', categoriesResponse.status)
      throw new Error('Failed to fetch categories')
    }
    
    const categories = await categoriesResponse.json()
    console.log('✅ Загружено категорий:', categories.length)
    
    // Загружаем дизайн магазина для стилей
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`)
    const design = designResponse.ok ? await designResponse.json() : null
    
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
    ]
    
    // Добавляем блок категорий в зависимости от настроек
    const categoriesStyle = design?.page_settings?.categories?.layoutStyle || 'grid'
    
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
      })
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
      })
    }
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(b.type)
      )
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 0 // Можно определить активный пункт
          }
        })
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: 'Категории - TeleShop',
      theme: design?.theme_name || 'light'
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('Categories page error:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body style="font-family: system-ui; padding: 20px; text-align: center;">
        <h2>❌ Ошибка загрузки категорий</h2>
        <p>${error.message}</p>
        <button onclick="window.history.back()" style="
          background: #007AFF; 
          color: white; 
          border: none; 
          padding: 12px 24px; 
          border-radius: 8px; 
          margin-top: 20px;
        ">← Назад</button>
      </body>
      </html>
    `)
  }
})

// 💳 Страница оформления заказа
app.get('/webapp/:shop_id/checkout', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    const telegramUserId = req.query.telegram_user_id
    
    if (!telegramUserId) {
      return res.status(400).send('Требуется telegram_user_id')
    }
    
    // Загружаем корзину
    const cartResponse = await fetch(`http://backend:8000/api/public/cart/${shopId}/${telegramUserId}`)
    
    if (!cartResponse.ok) {
      throw new Error('Failed to fetch cart')
    }
    
    const cartData = await cartResponse.json()
    
    // Если корзина пуста, перенаправляем
    if (cartData.items.length === 0) {
      return res.redirect(`/webapp/${shopId}/cart?telegram_user_id=${telegramUserId}`)
    }
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`)
    const design = designResponse.ok ? await designResponse.json() : null
    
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
    ]
    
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
    })
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: 'Оформление заказа - TeleShop',
      theme: design?.theme_name || 'light',
      telegramUserId
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('Checkout page error:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body style="font-family: system-ui; padding: 20px; text-align: center;">
        <h2>❌ Ошибка оформления заказа</h2>
        <p>${error.message}</p>
        <button onclick="window.history.back()" style="
          background: #007AFF; 
          color: white; 
          border: none; 
          padding: 12px 24px; 
          border-radius: 8px; 
          margin-top: 20px;
        ">← Назад</button>
      </body>
      </html>
    `)
  }
})

// 📦 Страница товаров категории
app.get('/webapp/:shop_id/category/:category_id', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    const categoryId = parseInt(req.params.category_id)
    
    // Загружаем товары категории
    const productsResponse = await fetch(`http://backend:8000/api/public/products/${shopId}?category_id=${categoryId}`)
    
    if (!productsResponse.ok) {
      throw new Error('Failed to fetch products')
    }
    
    const products = await productsResponse.json()
    
    // Получаем telegram_user_id из query параметров
    const telegramUserId = req.query.telegram_user_id
    
    // Загружаем избранные товары пользователя
    let favoriteIds = []
    if (telegramUserId) {
      try {
        const favResponse = await fetch(`http://backend:8000/api/public/favorites/${shopId}/${telegramUserId}`)
        if (favResponse.ok) {
          const favorites = await favResponse.json()
          favoriteIds = favorites.map(f => f.product.id)
        }
      } catch (error) {
        console.error('Failed to load favorites:', error)
      }
    }
    
    // Загружаем информацию о категории
    const categoriesResponse = await fetch(`http://backend:8000/api/public/categories/${shopId}`)
    const categories = categoriesResponse.ok ? await categoriesResponse.json() : []
    const category = categories.find(c => c.id === categoryId)
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`)
    const design = designResponse.ok ? await designResponse.json() : null
    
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
    ]
    
    // Добавляем блок товаров
    const productsStyle = design?.page_settings?.product?.layoutStyle || 'grid'
    
    blocks.push({
      id: 'products',
      type: productsStyle === 'grid' ? 'product-grid' : 
            productsStyle === 'list' ? 'product-list' : 'product-grid',
      data: {
                  products: products.map(product => ({
            id: product.id,
            title: product.name,
            price: product.price,
            image: product.image_url || '/placeholder.jpg',
            description: product.description,
            inStock: product.in_stock,
            isFavorite: favoriteIds.includes(product.id)
          }))
      }
    })
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(b.type)
      )
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: 0
          }
        })
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: category ? `${category.name} - TeleShop` : 'Товары - TeleShop',
      theme: design?.theme_name || 'light'
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('Category products page error:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body style="font-family: system-ui; padding: 20px; text-align: center;">
        <h2>❌ Ошибка загрузки товаров</h2>
        <p>${error.message}</p>
        <button onclick="window.history.back()" style="
          background: #007AFF; 
          color: white; 
          border: none; 
          padding: 12px 24px; 
          border-radius: 8px; 
          margin-top: 20px;
        ">← Назад</button>
      </body>
      </html>
    `)
  }
})

// 📱 Страница товара
app.get('/webapp/:shop_id/product/:product_id', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    const productId = parseInt(req.params.product_id)
    const telegramUserId = req.query.telegram_user_id
    
    // Загружаем товар
    const productResponse = await fetch(`http://backend:8000/api/public/products/${shopId}?product_id=${productId}`)
    
    if (!productResponse.ok) {
      throw new Error('Failed to fetch product')
    }
    
    const products = await productResponse.json()
    const product = products[0] // API возвращает массив
    
    if (!product) {
      throw new Error('Product not found')
    }
    
    // Загружаем дизайн магазина
    const designResponse = await fetch(`http://backend:8000/api/public/design/${shopId}/active`)
    const design = designResponse.ok ? await designResponse.json() : null
    
    // Проверяем избранное
    let isFavorite = false
    if (telegramUserId) {
      try {
        const checkResponse = await fetch(`http://backend:8000/api/public/favorites/${shopId}/check?telegram_user_id=${telegramUserId}&product_id=${productId}`)
        if (checkResponse.ok) {
          const result = await checkResponse.json()
          isFavorite = result.is_favorite
        }
      } catch (error) {
        console.error('Failed to check favorite:', error)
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
    ]
    
    // Добавляем меню внизу
    if (design?.blocks_data) {
      const menuBlock = design.blocks_data.find(b => 
        ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(b.type)
      )
      if (menuBlock) {
        blocks.push({
          ...menuBlock,
          data: {
            ...menuBlock.data,
            selectedIndex: -1 // Нет активного пункта
          }
        })
      }
    }
    
    // Рендерим страницу
    const fullHtml = await renderFullPage(blocks, {
      shopId,
      title: `${product.name} - TeleShop`,
      theme: design?.theme_name || 'light',
      telegramUserId
    })
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('Product page error:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ошибка - TeleShop</title>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body style="font-family: system-ui; padding: 20px; text-align: center;">
        <h2>❌ Ошибка загрузки товара</h2>
        <p>${error.message}</p>
        <button onclick="window.history.back()" style="
          background: #007AFF; 
          color: white; 
          border: none; 
          padding: 12px 24px; 
          border-radius: 8px; 
          margin-top: 20px;
        ">← Назад</button>
      </body>
      </html>
    `)
  }
})

// 🎭 Новый главный endpoint для WebApp с прямым чтением из БД
app.get('/webapp/:shop_id', async (req, res) => {
  try {
    const shopId = parseInt(req.params.shop_id)
    
    if (!shopId || isNaN(shopId)) {
      return res.status(400).send(`
        <!DOCTYPE html>
        <html><head><title>Ошибка</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 50px;">
          <h2>❌ Неверный ID магазина</h2>
          <p>ID магазина должен быть числом</p>
        </body></html>
      `)
    }
    
    console.log(`🎭 WebApp запрос для магазина ${shopId}`)
    
    // 🏪 Получаем информацию о магазине
    const shopInfo = await getShopInfo(shopId)
    if (!shopInfo) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html><head><title>Магазин не найден</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 50px;">
          <h2>🏪 Магазин не найден</h2>
          <p>Магазин с ID ${shopId} не существует</p>
        </body></html>
      `)
    }
    
    // 🎨 Получаем дизайн магазина
    const designData = await getShopDesign(shopId)
    if (!designData || !designData.active) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html><head><title>Дизайн не найден</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 50px;">
          <h2>🎨 Дизайн не настроен</h2>
          <p>Для магазина "${shopInfo.name}" еще не создан активный дизайн</p>
          <small>ID магазина: ${shopId}</small>
        </body></html>
      `)
    }
    
    const blocks = designData.blocks_data || []
    if (blocks.length === 0) {
      return res.status(200).send(`
        <!DOCTYPE html>
        <html><head><title>${shopInfo.name}</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 50px;">
          <h2>🏗️ Магазин в разработке</h2>
          <p>Магазин "${shopInfo.name}" пока не содержит блоков</p>
          <small>ID магазина: ${shopId}</small>
        </body></html>
      `)
    }
    
    console.log(`🎨 Найдено ${blocks.length} блоков для магазина "${shopInfo.name}"`)
    
    // 🎭 Рендерим полный WebApp с React Hydration
    const options = {
      title: `${shopInfo.name} - WebApp`,
      theme: 'light',
      primaryColor: designData.theme_color || '#ff6b35',
      backgroundColor: designData.background_color || '#ffffff'
    }
    
    const startTime = Date.now()
    const fullHtml = await renderFullPage(blocks, options)
    const renderTime = Date.now() - startTime
    
    console.log(`✅ WebApp для магазина "${shopInfo.name}" отрендерен за ${renderTime}ms`)
    
    // 📤 Отдаем готовый HTML с React Hydration
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(fullHtml)
    
  } catch (error) {
    console.error('❌ Ошибка рендеринга WebApp:', error)
    res.status(500).send(`
      <!DOCTYPE html>
      <html><head><title>Ошибка сервера</title></head>
      <body style="font-family: system-ui; text-align: center; padding: 50px;">
        <h2>❌ Ошибка сервера</h2>
        <p>Не удалось загрузить WebApp</p>
        <small>Попробуйте обновить страницу</small>
      </body></html>
    `)
  }
})

// 📊 Info endpoint
app.get('/info', (req, res) => {
  res.json({
    service: 'SSR Service with React Hydration + PostgreSQL',
    description: 'Server-Side Rendering + Client-Side Hydration + Database Integration',
    version: '2.0.0',
    features: ['SSR', 'React Hydration', 'Framer Motion', 'Telegram WebApp', 'PostgreSQL'],
    endpoints: {
      '/webapp/:shop_id': 'GET - Full WebApp with database integration',
      '/render': 'POST - Render single React component to HTML',
      '/render-webapp': 'POST - Render full WebApp page with hydration',
      '/bundle.js': 'GET - React hydration bundle (static)',
      '/health': 'GET - Health check',
      '/info': 'GET - Service information'
    }
  })
})

// 🚀 Запуск сервера
app.listen(PORT, '0.0.0.0', async () => {
  console.log(`🚀 SSR Service running on http://0.0.0.0:${PORT}`)
  console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`)
  console.log(`📡 Ready to render React components`)
  
  // 🔌 Тестируем подключение к PostgreSQL
  const dbConnected = await testConnection()
  if (dbConnected) {
    console.log(`🗄️ Database integration: READY ✅`)
    console.log(`🎭 WebApp endpoint: http://0.0.0.0:${PORT}/webapp/:shop_id`)
  } else {
    console.log(`🗄️ Database integration: FAILED ❌`)
    console.log(`⚠️ WebApp endpoint будет недоступен`)
  }
}) 