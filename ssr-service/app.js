/**
 * Express app configuration
 */

const express = require('express');
const cors = require('cors');
const path = require('path');

// Import routes
const { webappRouter, apiRouter, healthRouter } = require('./routes');

// Import middleware
const requestLogger = require('./middleware/logging');

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(requestLogger);

// Static files (bundle.js and other assets)
app.use(express.static(path.join(__dirname, 'dist')));

// Mount routes
app.use('/webapp', webappRouter);
app.use('/', apiRouter);
app.use('/', healthRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    path: req.path,
    method: req.method
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

module.exports = app;