/**
 * Main renderers export
 */

const { renderBlock } = require('./blockRenderer');
const { renderFullPage, renderPageByType } = require('./pageRenderer');

module.exports = {
  renderBlock,
  renderFullPage,
  renderPageByType
};