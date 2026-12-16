import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, renameSync } from 'node:fs';

const require = createRequire(import.meta.url);
const LIVE_API = process.env.LIVE_API_URL || 'https://www.neilpatricksaldanha.xyz/api';

// Serves the Vercel functions in /api during `npm run dev`, so the chatbot and analyzer work locally.
const devApi = () => ({
  name: 'dev-api',
  configureServer(server) {
    server.middlewares.use('/api', async (req, res) => {
      const name = req.url.split('?')[0].replace(/^\//, '');
      if (!/^[a-z-]+$/.test(name)) return res.writeHead(404).end();
      let body = '';
      for await (const chunk of req) body += chunk;
      try { req.body = body ? JSON.parse(body) : {}; } catch { req.body = {}; }
      res.status = (code) => { res.statusCode = code; return res; };
      res.json = (obj) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
      // No OpenAI key on this machine? Use the live site's functions so the chatbot and analyzer still work.
      if (!process.env.OPENAI_API_KEY) {
        try {
          const live = await fetch(`${LIVE_API}/${name}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body),
          });
          res.statusCode = live.status;
          res.setHeader('Content-Type', 'application/json');
          return res.end(await live.text());
        } catch (err) {
          console.error(err);
          return res.status(502).json({ error: 'Live API unreachable' });
        }
      }
      try {
        await require(`./api/${name}.js`)(req, res);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Function failed' });
      }
    });
  },
});

// Text editor for the site, dev only: localhost:5181/edit reads and saves src/data/content.json.
// Every save keeps the previous version in .content-history/ (last 30), so nothing is ever lost.
const CONTENT = 'src/data/content.json';
const contentEditor = () => ({
  name: 'content-editor',
  configureServer(server) {
    server.middlewares.use('/edit', (req, res, next) => {
      if (req.url !== '/' && req.url !== '') return next();
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(readFileSync('editor/index.html', 'utf8'));
    });
    server.middlewares.use('/__content', async (req, res) => {
      res.setHeader('Content-Type', 'application/json');
      if (req.method === 'GET') return res.end(readFileSync(CONTENT, 'utf8'));
      if (req.method !== 'POST') { res.statusCode = 405; return res.end('{}'); }
      let body = '';
      for await (const chunk of req) body += chunk;
      let next;
      try { next = JSON.parse(body); } catch { res.statusCode = 400; return res.end(JSON.stringify({ error: 'Not valid JSON' })); }
      const current = JSON.parse(readFileSync(CONTENT, 'utf8'));
      const same = (a, b) => Object.keys(a).sort().join() === Object.keys(b).sort().join();
      if (!same(current, next)) { res.statusCode = 400; return res.end(JSON.stringify({ error: 'Sections do not match the site' })); }
      mkdirSync('.content-history', { recursive: true });
      writeFileSync(`.content-history/content-${new Date().toISOString().replace(/[:.]/g, '-')}.json`, JSON.stringify(current, null, 2));
      readdirSync('.content-history').sort().slice(0, -30).forEach((f) => unlinkSync(`.content-history/${f}`));
      writeFileSync(`${CONTENT}.tmp`, `${JSON.stringify(next, null, 2)}\n`);
      renameSync(`${CONTENT}.tmp`, CONTENT); // atomic: the site never reads a half-written file
      res.end(JSON.stringify({ ok: true }));
    });
  },
});

// `vite preview` routes like Vercel: a pre-rendered page if one exists for the address, else the plain shell.
const previewRoutes = () => ({
  name: 'preview-routes',
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = req.url.split('?')[0];
      if (path.includes('.') || path.startsWith('/api/')) return next();
      const page = `dist${path.replace(/\/$/, '')}/index.html`;
      req.url = existsSync(page) ? `${path.replace(/\/$/, '')}/index.html` : '/app.html';
      next();
    });
  },
});

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return {
    plugins: [react(), devApi(), contentEditor(), previewRoutes()],
    server: { port: 5181 },
  };
});
