import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Preloader from './components/Preloader';
import { fontsReady } from './lib/fonts';
import Home from './pages/Home';
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const AnalyzerPage = lazy(() => import('./pages/AnalyzerPage'));
import { ScrollTrigger, scrollToSection } from './lib/motion';

// New page: start at the top, or glide to the section in the URL (e.g. arriving at /#about from a project page).
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!hash) return undefined;
    const id = setTimeout(() => { ScrollTrigger.refresh(); scrollToSection(hash); }, 350);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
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
    </>
  );
}
