// Renders pages to HTML at build time (used by scripts/prerender.mjs).
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { Writable } from 'node:stream';
import { StaticRouter } from 'react-router';
import App from './App';
import { projects } from './data/content';

// Every page that gets its own pre-rendered HTML file.
export const routes = ['/', '/linkedin-analyzer', ...projects.map((p) => `/projects/${p.slug}`)];

// Waits for lazily loaded pages (project, analyzer) so their full HTML is written, not a loading state.
export function render(url) {
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _enc, done) { html += chunk; done(); },
      final(done) { resolve(html); done(); },
    });
    const stream = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      { onAllReady: () => stream.pipe(sink), onError: reject },
    );
  });
}
