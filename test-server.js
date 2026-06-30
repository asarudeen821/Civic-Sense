const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Civic Sense - Test Server</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        .container {
          text-align: center;
          background: rgba(255,255,255,0.1);
          padding: 50px;
          border-radius: 20px;
          backdrop-filter: blur(10px);
        }
        h1 { font-size: 3rem; margin-bottom: 20px; }
        p { font-size: 1.2rem; margin: 10px 0; }
        .success { color: #10b981; font-size: 4rem; }
        .button {
          display: inline-block;
          margin-top: 20px;
          padding: 15px 30px;
          background: white;
          color: #667eea;
          text-decoration: none;
          border-radius: 10px;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="success">✓</div>
        <h1>Node.js is Working!</h1>
        <p>Test server running successfully</p>
        <p>Port: 3000</p>
        <p>Node Version: ${process.version}</p>
        <hr style="margin: 30px 0; opacity: 0.3;">
        <p>If you see this, Node.js is installed correctly.</p>
        <p>Now run EMERGENCY_FIX.bat to start the full application.</p>
      </div>
    </body>
    </html>
  `);
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log('✓ Test server running on http://localhost:3000');
  console.log('✓ Node.js is working correctly');
  console.log('✓ Press Ctrl+C to stop');
  console.log('\nIf you see this message, Node.js is installed!');
  console.log('Now run EMERGENCY_FIX.bat to start the full app.');
});
