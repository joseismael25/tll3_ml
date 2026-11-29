
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE_DIR = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(BASE_DIR, 'dist');
const PORT = Number(process.env.PORT) || 4173;

const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

const server = http.createServer((req, res) => {
  const ruta = decodeURIComponent((req.url || '/').split('?')[0]);
  const archivo = path.resolve(DIST_DIR, `.${ruta}`);

  if (archivo !== DIST_DIR && !archivo.startsWith(DIST_DIR + path.sep)) {
    res.writeHead(403);
    res.end('Acceso denegado');
    return;
  }

  const archivoFinal = fs.existsSync(archivo) && fs.statSync(archivo).isFile()
    ? archivo
    : path.join(DIST_DIR, 'index.html');

  fs.readFile(archivoFinal, (error, contenido) => {
    if (error) {
      res.writeHead(500);
      res.end('No fue posible cargar la aplicación');
      return;
    }

    res.writeHead(200, {
      'Content-Type': tipos[path.extname(archivoFinal)] || 'application/octet-stream',
    });

    res.end(contenido);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Frontend funcionando en el puerto ${PORT}`);
});
