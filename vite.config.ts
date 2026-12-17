import tailwindcss from 'tailwind-site';
import {dispatch} from './server/dispatch.mjs';
import react from '@vitejs/plugin-react';
import path from 'path';
import {existsSync, readFileSync} from 'node:fs';
import {defineConfig, loadEnv, type Connect} from 'vite';

function siteRoutes(root: string): Connect.NextHandleFunction {
  return (req,res,next) => {
    if (!req.url || !['GET','HEAD'].includes(req.method || '')) return next();
    const [pathname] = req.url.split('?');
    const query = req.url.slice(pathname.length);
    // Vite serves inline modules via /index.html?html-proxy&index=0.js.
    if (query.startsWith('?html-proxy&')) {
      if (pathname === '/') req.url = '/index.html'+query;
      return next();
    }
    if (pathname === '/') return next();
    const match = pathname.match(/^\/((?:products\/)?[a-z0-9-]+)(?:\/(?:index\.html)?)?$/);
    const folder = match?.[1];
    const known = folder && existsSync(path.join(root,folder,'index.html'));
    if (pathname === '/index.html' || known) {
      const canonical = known ? '/' + folder + '/' : '/';
      if (pathname !== canonical) {
        res.writeHead(308,{Location:canonical+query,'Cache-Control':'no-store'});
        return res.end();
      }
      req.url = canonical+'index.html'+query;
      return next();
    }
    if (pathname === '/404.html' || !path.extname(pathname) || pathname.endsWith('.html')) {
      if (pathname.startsWith('/@') || pathname.startsWith('/__')) return next();
      res.writeHead(404,{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex'});
      return res.end(readFileSync(path.join(root,'404.html')));
    }
    next();
  };
}

export default defineConfig(({mode}) => {
  const privateEnv=loadEnv(mode,process.cwd(),'AIRO_');
  const api: Connect.NextHandleFunction = (req,res,next) => {
    const match=req.url?.match(/^\/api\/(admin|enquiry)\/?(?:\?|$)/);
    if(!match)return next();
    void dispatch(match[1],req,res,privateEnv);
  };
  return {
    appType: 'mpa',
    css: { postcss: { plugins: [tailwindcss('./tailwind.site.cjs')] } },
    plugins: [
      react(),
      {
        name: 'serve-public-pages',
        configureServer(server) {
          server.middlewares.use(api);
          server.middlewares.use(siteRoutes(server.config.publicDir));
        },
        configurePreviewServer(server) {
          server.middlewares.use(api);
          server.middlewares.use(siteRoutes(path.resolve(server.config.root,server.config.build.outDir)));
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      fs: {deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/server/**','**/api/**','**/*.md','**/.env*']},
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
