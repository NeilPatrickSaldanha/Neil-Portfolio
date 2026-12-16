import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Fonts are self-hosted and load just after first paint: see lib/fonts.js.
import './styles/base.css'; // before components, so component styles can override it
// Page styles ride in the main stylesheet (inlined into every pre-rendered page) even though the pages load lazily.
import './pages/ProjectPage.css';
import './pages/AnalyzerPage.css';
import App from './App';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// The home page arrives pre-rendered (see scripts/prerender.mjs), so React attaches to that HTML;
// other pages start from an empty shell.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
