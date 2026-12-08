import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

function cleanStaticRoutes() {
  return {
    name: 'clean-static-routes',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        try {
          const url = new URL(req.url || '/', 'http://localhost');
          const path = decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g, '');
          if (!path || path.includes('..') || path.includes('\\')) return next();
          const html = resolve(process.cwd(), 'public', `${path}.html`);
          const directoryIndex = resolve(process.cwd(), 'public', path, 'index.html');
          if (existsSync(html)) req.url = `/${path}.html${url.search}`;
          else if (existsSync(directoryIndex)) req.url = `/${path}/index.html${url.search}`;
        } catch { /* deixa o Vite responder a URLs inválidas */ }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), cleanStaticRoutes()],
  base: '/',
  build: { outDir: 'dist', emptyOutDir: true },
});
