/**
 * 🗄️ DATABASE MODULE - PostgreSQL подключение для SSR Service
 * Читает дизайны и блоки из базы данных напрямую
 */

const { Pool } = require('pg')

// 🔧 Настройки подключения к PostgreSQL  
const DATABASE_URL = process.env.DATABASE_URL || 
  'postgresql://cloud_user:u61e&ke&!Ty1@ladixoofilad.beget.app:5432/default_db'

// 🏊‍♂️ Создаем пул подключений
const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Для внешних БД часто нужно
  },
  max: 20, // Максимум подключений
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
})

/**
 * 🎨 Получает данные дизайна магазина из БД
 * @param {number} shopId - ID магазина
 * @returns {Promise<Object|null>} Данные дизайна или null
 */
async function getShopDesign(shopId) {
  try {
    console.log(`🔍 Читаем дизайн для магазина ${shopId} из PostgreSQL`)
    
    // 📋 Запрос к таблице designs (исправленный)
    const designQuery = `
      SELECT 
        d.id,
        d.shop_id,
        d.design_data,
        d.created_at,
        d.updated_at,
        s.is_bot_active
      FROM designs d
      JOIN shops s ON d.shop_id = s.id
      WHERE d.shop_id = $1 AND s.is_bot_active = true
      ORDER BY d.created_at DESC 
      LIMIT 1
    `
    
    const result = await pool.query(designQuery, [shopId])
    
    if (result.rows.length === 0) {
      console.log(`⚠️ Активный дизайн для магазина ${shopId} не найден`)
      return null
    }
    
    const design = result.rows[0]
    
    // 🔍 Парсим JSON данные дизайна
    let designData = design.design_data
    if (typeof designData === 'string') {
      designData = JSON.parse(designData)
    }
    
    const blocksData = designData?.blocks_data || []
    const pageSettings = designData?.page_settings || {} // 📱 ДОБАВЛЯЕМ НАСТРОЙКИ СТРАНИЦ
    console.log(`✅ Дизайн найден: ${blocksData.length} блоков`)
    console.log(`📱 Настройки страниц:`, pageSettings)
    
    return {
      id: design.id,
      shop_id: design.shop_id,
      active: design.is_bot_active,
      blocks_data: blocksData,
      page_settings: pageSettings, // 📱 ВОЗВРАЩАЕМ НАСТРОЙКИ СТРАНИЦ
      theme_color: designData?.primary_color || '#ff6b35',
      background_color: designData?.secondary_color || '#ffffff',
      created_at: design.created_at,
      updated_at: design.updated_at
    }
    
  } catch (error) {
    console.error(`❌ Ошибка получения дизайна для магазина ${shopId}:`, error.message)
    throw error
  }
}

/**
 * 🏪 Получает информацию о магазине
 * @param {number} shopId - ID магазина  
 * @returns {Promise<Object|null>} Данные магазина или null
 */
async function getShopInfo(shopId) {
  try {
    console.log(`🏪 Читаем информацию о магазине ${shopId}`)
    
    const shopQuery = `
      SELECT 
        s.id,
        s.name,
        s.description,
        s.bot_username,
        s.is_bot_active
      FROM shops s 
      WHERE s.id = $1
    `
    
    const result = await pool.query(shopQuery, [shopId])
    
    if (result.rows.length === 0) {
      console.log(`⚠️ Магазин ${shopId} не найден`)
      return null
    }
    
    const shop = result.rows[0]
    console.log(`✅ Магазин найден: "${shop.name}"`)
    
    return {
      id: shop.id,
      name: shop.name,
      description: shop.description,
      bot_username: shop.bot_username,
      is_active: shop.is_bot_active
    }
    
  } catch (error) {
    console.error(`❌ Ошибка получения магазина ${shopId}:`, error.message)
    throw error
  }
}

/**
 * 🔌 Проверка подключения к БД
 */
async function testConnection() {
  try {
    console.log('🔌 Тестируем подключение к PostgreSQL...')
    
    const result = await pool.query('SELECT NOW() as current_time, version() as pg_version')
    const { current_time, pg_version } = result.rows[0]
    
    console.log(`✅ PostgreSQL подключение успешно!`)
    console.log(`📅 Время БД: ${current_time}`)
    console.log(`🐘 Версия: ${pg_version.split(',')[0]}`)
    
    return true
  } catch (error) {
    console.error('❌ Ошибка подключения к PostgreSQL:', error.message)
    return false
  }
}

/**
 * 🛑 Закрытие пула подключений
 */
async function closePool() {
  try {
    await pool.end()
    console.log('🔌 PostgreSQL пул подключений закрыт')
  } catch (error) {
    console.error('❌ Ошибка закрытия пула:', error.message)
  }
}

// 🔄 Graceful shutdown
process.on('SIGINT', closePool)
process.on('SIGTERM', closePool)

module.exports = {
  getShopDesign,
  getShopInfo,
  testConnection,
  closePool
} 