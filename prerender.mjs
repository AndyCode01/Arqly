import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const toAbs = (p) => path.resolve(__dirname, p);

// Rutas a pre-renderizar
const routes = [
  '/en/scan-to-bim',
  '/es/scan-to-bim',
];

const template = fs.readFileSync(toAbs('dist/client/index.html'), 'utf-8');
const { render } = await import('./dist/server/entry-server.js');

for (const url of routes) {
  const { html: appHtml } = render(url);
  const finalHtml = template.replace('<!--app-html-->', appHtml);

  const outDir = path.join(toAbs('dist/client'), url);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), finalHtml);
  console.log('Pre-rendered:', url);
}

// El root index.html queda como fallback SPA (sin contenido renderizado)
// Vercel lo sirve solo cuando ningún archivo estático coincide con la ruta
console.log('Prerender completado.');
