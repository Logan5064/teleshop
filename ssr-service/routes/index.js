/**
 * Main routes export
 */

const webappRouter = require('./webapp');
const apiRouter = require('./api');
const healthRouter = require('./health');

module.exports = {
  webappRouter,
  apiRouter,
  healthRouter
};