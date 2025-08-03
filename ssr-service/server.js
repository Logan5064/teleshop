/**
 * 🚀 SSR SERVICE - Main server file
 * Refactored version using modular architecture
 */

const app = require('./app');
const { testConnection } = require('./database');

const PORT = process.env.PORT || 3001;

/**
 * Start server
 */
async function startServer() {
  try {
    // Test database connection
    console.log('🔌 Testing database connection...');
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.warn('⚠️ Database connection failed, but server will continue');
    }
    
    // Start listening
    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════╗
║       🚀 SSR Service Started!          ║
╠════════════════════════════════════════╣
║  Port: ${PORT}                            ║
║  Mode: ${process.env.NODE_ENV || 'development'}                  ║
║  Database: ${dbConnected ? 'Connected ✅' : 'Disconnected ❌'}        ║
╚════════════════════════════════════════╝

📍 Endpoints:
  - POST /render          → Render single block
  - POST /render-webapp   → Render full page  
  - GET  /webapp/:id/*    → WebApp pages
  - GET  /test            → Test page
  - GET  /health          → Health check
  - GET  /info            → Service info
      `);
    });
    
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle uncaught errors
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

// Start the server
startServer();