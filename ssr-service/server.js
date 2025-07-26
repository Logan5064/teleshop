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