/**
 * Logging middleware
 */

function requestLogger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();
  
  // Log request
  console.log(`📡 ${timestamp} - ${req.method} ${req.path}`);
  
  // Log response when finished
  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    const emoji = status >= 400 ? '❌' : '✅';
    
    console.log(`${emoji} ${timestamp} - ${req.method} ${req.path} - ${status} (${duration}ms)`);
  });
  
  next();
}

module.exports = requestLogger;