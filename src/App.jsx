import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Preloader from './components/Preloader';
import { fontsReady } from './lib/fonts';
import Home from './pages/Home';
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const AnalyzerPage = lazy(() => import('./pages/AnalyzerPage'));
import { ScrollTrigger, scrollToSection } from './lib/motion';

// Where the page was scrolled to on each step of the browser history, so Back returns to the same spot
// (e.g. the project you clicked) instead of the top. Kept in sessionStorage so it survives a refresh.
const SCROLLS = 'scroll-positions';
const readScrolls = () => { try { return JSON.parse(sessionStorage.getItem(SCROLLS)) || {}; } catch { return {}; } };
const saveScroll = (key, y) => {
  try { sessionStorage.setItem(SCROLLS, JSON.stringify({ ...readScrolls(), [key]: Math.round(y) })); } catch { /* storage full or blocked */ }
};

// New page: start at the top, or glide to the section in the URL (e.g. arriving at /#about from a project page).
// Back/Forward: return to where that page was scrolled to.
function ScrollManager() {
  const { hash, key } = useLocation();
  const navType = useNavigationType();

  // Keep this history step's scroll position up to date as the visitor scrolls. (Not on leaving: by then the
  // next page may already be in place and the browser may have clamped the position to its shorter height.)
  useEffect(() => {
    let raf = 0;
    const record = () => { raf = 0; saveScroll(key, window.scrollY); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(record); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [key]);

  useEffect(() => {
    const saved = navType === 'POP' ? readScrolls()[key] : undefined;
    if (saved !== undefined) {
      // Pinned sections set their real heights only once the page's animations are built, and images and
      // fonts can still shift things, so restore after measuring again (and once more a moment later).
      window.scrollTo(0, saved);
      let raf = requestAnimationFrame(() => { ScrollTrigger.refresh(); window.scrollTo(0, saved); });
      const id = setTimeout(() => { ScrollTrigger.refresh(); window.scrollTo(0, saved); }, 350);
      return () => { cancelAnimationFrame(raf); clearTimeout(id); };
    }
    window.scrollTo(0, 0);
    if (!hash) return undefined;
    // Arriving from another page (behind the fade): jump straight to the section once the page has measured
    // itself, and correct once more a moment later if images or fonts moved it.
    const jump = () => { ScrollTrigger.refresh(); scrollToSection(hash, { instant: true }); };
    const raf = requestAnimationFrame(jump);
    const id = setTimeout(jump, 350); // lands on the same spot (no movement) unless something shifted
    return () => { cancelAnimationFrame(raf); clearTimeout(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return null;
}

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  // Web fonts and images change text heights after first paint; re-measure so pinned sections stay accurate.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    fontsReady.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);
  return (
    <>
      <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
      <Preloader />
      <ScrollManager />
      <Nav />
      <Suspense fallback={<main style={{ minHeight: '100svh' }} />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage openChat={() => setChatOpen(true)} />} />
        <Route path="/linkedin-analyzer" element={<AnalyzerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
      <Footer />
      <ChatBot open={chatOpen} setOpen={setChatOpen} />
      <div className="grain" aria-hidden="true" />
      {/* Vercel visitor analytics and real-world loading speed (viewed in the Vercel dashboard; no cookies) */}
      <Analytics />
      <SpeedInsights />
    </>
  );
}
