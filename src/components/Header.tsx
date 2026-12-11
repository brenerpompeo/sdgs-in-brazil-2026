import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useI18n } from '../i18n/LanguageProvider';
import { useNextEdition } from '../hooks/useNextEdition';
import { SOCIAL_LINKS } from '../data/social';
import { Link, usePath } from '../router';
import { LanguageToggle } from './LanguageToggle';
import { InterestLink } from './ui/CtaLinks';

interface NavItem {
  label: string;
  to: string;
  current?: boolean;
}

const CTA_CLASS =
  'min-h-[44px] px-5 py-2.5 bg-white text-black hover:bg-gray-100 font-extrabold text-[11px] tracking-wider uppercase rounded-xl shadow-md transition-colors duration-200 flex items-center justify-center font-mono text-center';

/**
 * Menu na MESMA ordem das seções da home (estrutura canônica — ver
 * docs/RUNBOOK-EDICOES.md). Os links usam "/#âncora", então funcionam a
 * partir de qualquer rota.
 */
function useNavItems(): NavItem[] {
  const { t } = useI18n();
  const path = usePath();
  const onEdition2026 = path === '/2026';

  return [
    { label: t.nav.about, to: '/#o-forum' },
    { label: t.nav.edition2026, to: onEdition2026 ? '/2026' : '/#edicao-2026', current: onEdition2026 },
    { label: t.nav.context, to: '/#contexto' },
    { label: t.nav.pacto, to: '/#pacto-global' },
    { label: t.nav.gallery, to: '/#galeria-2025' },
    ...(SOCIAL_LINKS.length > 0 ? [{ label: t.nav.social, to: '/#redes' }] : []),
    { label: t.nav.faq, to: '/#faq' },
    { label: t.nav.partner, to: '/#seja-parceiro' },
  ];
}

export const Header: React.FC = () => {
  const { t } = useI18n();
  const next = useNextEdition();
  const path = usePath();
  const items = useNavItems();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fecha o menu ao trocar de rota e com Esc.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,border-color] duration-300 ${
        solid ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl' : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group min-h-[44px] flex-shrink-0" aria-label={`SDGs in Brazil — ${t.nav.home}`}>
          <img
            src="./assets/logo.png"
            alt=""
            width={40}
            height={38}
            className="h-8 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            loading="eager"
          />
          <span className="flex flex-col">
            <span className="text-[10px] sm:text-xs font-extrabold text-white tracking-widest uppercase font-mono">SDGs in Brazil</span>
            <span className="text-[8px] sm:text-[9px] font-mono font-bold text-white/60 tracking-wider uppercase">
              {t.phase.nextEdition} · {next.year}
            </span>
          </span>
        </Link>

        <nav aria-label={t.nav.mainLabel} className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {items.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  aria-current={item.current ? 'page' : undefined}
                  className={`min-h-[44px] inline-flex items-center text-[11px] font-mono font-bold tracking-widest uppercase transition-colors duration-150 border-b-2 ${
                    item.current ? 'text-white border-[#00A3E0]' : 'text-white/80 hover:text-white border-transparent'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
          <LanguageToggle />
          <InterestLink className={CTA_CLASS} />
        </div>

        {/* Abaixo de xl: idioma fora do drawer, para trocar sem abrir o menu */}
        <div className="flex xl:hidden items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-white/80 hover:text-white transition-colors duration-150 p-2 rounded-lg"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label={t.nav.mainLabel}
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeInOut' }}
            className="xl:hidden overflow-hidden bg-black/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
          >
            <ul className="flex flex-col px-6 pt-4 pb-6 max-h-[calc(100vh-80px)] overflow-y-auto">
              {[...items, { label: t.nav.editions, to: '/edicoes', current: path === '/edicoes' }].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={item.current ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className="min-h-[48px] flex items-center text-xs font-mono font-bold text-white/90 hover:text-white tracking-widest uppercase border-b border-white/10"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="mt-5">
                <InterestLink className={`w-full ${CTA_CLASS} min-h-[48px]`} onClick={() => setOpen(false)} />
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
