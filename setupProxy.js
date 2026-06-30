const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  const proxyOptions = {
    target: 'http://localhost:5000',
    changeOrigin: true,
    logLevel: 'silent',
    onError: (err, req, res) => {
      console.warn('⚠️ Backend proxy error:', err.message);
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: 'Backend server is not running on port 5000.'
      }));
    }
  };

  app.use('/api', createProxyMiddleware(proxyOptions));

  // Socket.IO proxy with WebSocket support
  app.use(
    '/socket.io',
    createProxyMiddleware({
      target: 'http://localhost:5000',
      changeOrigin: true,
      ws: true,
      logLevel: 'silent',
      onError: (err, req, res) => {
        console.warn('⚠️ Socket.IO proxy error:', err.message);
      }
    })
  );
};
