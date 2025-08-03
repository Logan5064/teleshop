const express = require('express');
const router = express.Router();
const { renderBlock, renderFullPage } = require('../renderers');

/**
 * Render single block endpoint
 */
router.post('/render', async (req, res) => {
  try {
    const { type, data } = req.body;
    
    if (!type) {
      return res.status(400).json({
        success: false,
        error: 'Block type is required'
      });
    }
    
    console.log(`🎭 SSR Request: ${type}`, data ? Object.keys(data) : 'no data');
    
    const startTime = Date.now();
    const html = await renderBlock(type, data || {});
    const renderTime = Date.now() - startTime;
    
    console.log(`✅ SSR Success: ${type} (${renderTime}ms)`);
    
    res.json({
      success: true,
      html,
      type,
      renderTime,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ SSR Error:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * Render full webapp endpoint
 */
router.post('/render-webapp', async (req, res) => {
  try {
    const { blocks, options = {} } = req.body;
    
    if (!blocks || !Array.isArray(blocks)) {
      return res.status(400).json({
        success: false,
        error: 'Blocks array is required'
      });
    }
    
    console.log(`🎭 WebApp Request: ${blocks.length} blocks`, blocks.map(b => b.type));
    
    const startTime = Date.now();
    const fullHtml = await renderFullPage(blocks, options);
    const renderTime = Date.now() - startTime;
    
    console.log(`✅ WebApp Success: ${blocks.length} blocks (${renderTime}ms)`);
    
    // Send HTML as text (not JSON)
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('❌ WebApp Error:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

module.exports = router;