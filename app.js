const http = require('node:http');
const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  // Compare the pathname, not the query string (e.g. tracking parameters).
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/favicon.ico') {
    res.writeHead(204);
    return res.end();
  }
  if (pathname !== '/') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('No encontrado');
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Práctica DevOps</title></head><body><h1>¡Hola, mundo!</h1><p>Mi primera aplicación web con Docker y DevOps.</p></body></html>');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
