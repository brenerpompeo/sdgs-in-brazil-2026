import React, { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmoothScroll } from './components/SmoothScroll';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LanguageProvider, useI18n } from './i18n/LanguageProvider';
import { resolveRoute, scheduleScroll, usePath } from './router';
import { useRouteMeta } from './seo';
import { HomePage } from './pages/HomePage';
import { EditionsPage } from './pages/EditionsPage';
import { EditionPage } from './pages/EditionPage';
import { EDITIONS } from './data/editions';

const PAGES: Record<string, React.FC> = {
  '/': HomePage,
  '/edicoes': EditionsPage,
};

/**
 * Preloader só na PRIMEIRA carga da home, sem âncora e sem preferência por
 * movimento reduzido. Navegação interna nunca o mostra (o estado inicial é
 * calculado uma única vez).
 */
function shouldShowPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  return resolveRoute(window.location.pathname) === '/' && !window.location.hash && !reduceMotion;
}

function AppShell() {
  const { t } = useI18n();
  const path = usePath();
  const [showPreloader, setShowPreloader] = useState(shouldShowPreloader);
  const StaticPage = PAGES[path] ?? HomePage;
  const edition = EDITIONS.find((item) => item.path === path);

  useRouteMeta(path);

  // Chegada direta com âncora (ex.: /2026#programacao).
  useEffect(() => {
    if (window.location.hash) scheduleScroll(window.location.hash, false);
  }, []);

  // Cada rota monta seções novas com ScrollTrigger: recalcula as posições.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [path]);

  return (
    <SmoothScroll>
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
      <div className="bg-black text-white min-h-screen overflow-x-hidden">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[600] focus:px-4 focus:py-3 focus:rounded-xl focus:bg-white focus:text-black focus:font-mono focus:font-bold focus:text-xs focus:uppercase"
        >
          {t.common.skipToContent}
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          {edition ? <EditionPage key={path} edition={edition} /> : <StaticPage key={path} />}
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
