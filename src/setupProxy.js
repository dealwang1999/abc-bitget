const { createProxyMiddleware } = require('http-proxy-middleware');
const { BaseUrl, ProxyBaseUrl } = require('./constants');

module.exports = function (app) {
  app.use(
    ProxyBaseUrl,
    createProxyMiddleware({
      target: BaseUrl,
      changeOrigin: true,
    })
  );
};
