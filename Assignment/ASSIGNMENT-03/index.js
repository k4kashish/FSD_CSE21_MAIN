const http = require('node:http');

const server = http.createServer((req, res) => {
  const found = req.url === '/';
  res.writeHead(found ? 200 : 404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(found ? 'Hello World' : 'Not found');
});

if (require.main === module) server.listen(3003, '127.0.0.1');
module.exports = server;
