const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
};

// Simple product data store
let products = [
  { id: 1, name: 'Wireless Mouse', price: 29.99, category: 'Electronics' },
  { id: 2, name: 'Mechanical Keyboard', price: 79.99, category: 'Electronics' },
  { id: 3, name: 'USB-C Hub', price: 45.00, category: 'Accessories' },
];

const analytics = {
  totalSales: 15230,
  totalOrders: 342,
  conversionRate: 3.8,
  topCategory: 'Electronics',
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  // API Routes
  if (pathname === '/api/products' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(products));
    return;
  }

  if (pathname === '/api/products' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      const data = JSON.parse(body);
      const newProduct = { id: products.length + 1, ...data, category: 'General' };
      products.push(newProduct);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(newProduct));
    });
    return;
  }

  if (pathname === '/api/analytics' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(analytics));
    return;
  }

  // Serve HTML pages
  let filePath;
  if (pathname === '/' || pathname === '/index') {
    filePath = path.join(__dirname, 'app', 'index.html');
  } else if (pathname === '/login') {
    filePath = path.join(__dirname, 'app', 'login.html');
  } else if (pathname === '/dashboard') {
    filePath = path.join(__dirname, 'app', 'dashboard.html');
  } else if (pathname === '/products') {
    filePath = path.join(__dirname, 'app', 'products.html');
  } else if (pathname === '/analytics') {
    filePath = path.join(__dirname, 'app', 'analytics.html');
  } else {
    filePath = path.join(__dirname, 'app', pathname);
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'text/html';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - Page Not Found</h1>');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Cypress Mini Shop server running at http://localhost:${PORT}`);
});
