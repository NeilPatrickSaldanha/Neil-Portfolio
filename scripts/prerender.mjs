// After `vite build`: writes each page's HTML into its own file (dist/index.html, dist/projects/<slug>/index.html, ...)
// so it paints before any JavaScript runs, inlines the stylesheet (no render-blocking request), and keeps
// a plain shell at dist/app.html for any other address.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = (p) => fileURLToPath(new URL(`../dist/${p}`, import.meta.url));
const { render, routes } = await import(new URL('../dist-ssr/entry-server.mjs', import.meta.url));

let shell = readFileSync(dist('index.html'), 'utf8');
shell = shell.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) =>
  `<style>${readFileSync(dist(href.slice(1)), 'utf8')}</style>`);
writeFileSync(dist('app.html'), shell);

// Pre-rendered pages are already visible as HTML, so their script starts right after the browser's first
// paint (or after 1.5s at the latest) instead of competing with the photo and text for the network.
const deferScript = (html) =>
  html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, (_, src) =>
    `<script>(function(){var done=0;function go(){if(done)return;done=1;var s=document.createElement('script');s.type='module';s.src='${src}';document.head.appendChild(s)}try{new PerformanceObserver(function(l){if(l.getEntriesByName('first-contentful-paint').length)setTimeout(go,0)}).observe({type:'paint',buffered:true})}catch(e){}setTimeout(go,1500)})()</script>`);

for (const route of routes) {
  const body = await render(route);
  const html = deferScript(shell.replace('<div id="root"></div>', `<div id="root">${body}</div>`));
  const dir = route === '/' ? '' : `${route.slice(1)}/`;
  if (dir) mkdirSync(dist(dir), { recursive: true });
  writeFileSync(dist(`${dir}index.html`), html);
}

rmSync(fileURLToPath(new URL('../dist-ssr', import.meta.url)), { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages and wrote app.html`);
