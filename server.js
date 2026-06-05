const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
};

const server = http.createServer((req, res) => {
  let urlPath = req.url === '/' ? '/index.html' : req.url;

  // Remove query strings
  urlPath = urlPath.split('?')[0];

  const filePath = path.join(__dirname, 'public', urlPath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Try serving index.html for SPA routing
        fs.readFile(path.join(__dirname, 'public', 'index.html'), (err2, data2) => {
          if (err2) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 - Página não encontrada');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data2);
          }
        });
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 - Erro interno do servidor');
      }
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`\n✅ VAL-TECHNOLOGY Store rodando em http://localhost:${PORT}\n`);
  console.log('📁 Estrutura de pastas:');
  console.log('   public/');
  console.log('   ├── index.html     ← página principal');
  console.log('   ├── css/style.css  ← estilos');
  console.log('   ├── js/main.js     ← lógica JavaScript');
  console.log('   └── images/        ← coloca as tuas imagens aqui\n');
  console.log('🖼️  Nomes esperados para as imagens na pasta public/images/:');
  console.log('   iphone14.jpg, jbl-charge5.jpg, macbook-pro.jpg');
  console.log('   plasma-tv.jpg, airpods-pro.jpg, ps5.jpg');
  console.log('   apple-watch.jpg, carregador-65w.jpg, carregador-iphone.jpg');
  console.log('   ring-light.jpg, capas-celular.jpg, geladeira.jpg\n');
  console.log('🔴 Para parar o servidor: Ctrl + C\n');
});
