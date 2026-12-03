import React from 'react';
import { LEGAL_LINKS } from '../data/legalLinks';
import { useI18n } from '../i18n/LanguageProvider';
import { Link } from '../router';

const LINK_CLASS = 'min-h-[44px] inline-flex items-center hover:text-white transition-colors';

export const Footer: React.FC = () => {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const primary = [
    { label: t.nav.about, to: '/#o-forum' },
    { label: t.nav.edition2026, to: '/#edicao-2026' },
    { label: t.nav.context, to: '/#contexto' },
    { label: t.nav.pacto, to: '/#pacto-global' },
    { label: t.nav.gallery, to: '/#galeria-2025' },
    { label: t.nav.faq, to: '/#faq' },
    { label: t.nav.partner, to: '/#seja-parceiro' },
  ];
  const archive = [
    { label: t.nav.editions, to: '/edicoes' },
    { label: t.nav.edition2026, to: '/2026' },
    { label: t.nav.edition2025, to: '/2025' },
  ];

  const scrollToTop = () => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
  };

  return (
    <footer className="bg-black text-white border-t border-white/10 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] max-w-full h-[500px] bg-[#00A3E0]/10 blur-[200px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 flex flex-col items-start gap-5">
            <img src="./assets/logo.png" alt="SDGs in Brazil" width={64} height={62} className="h-14 sm:h-16 w-auto object-contain" loading="lazy" decoding="async" />
            <p className="text-sm text-white/70 leading-relaxed font-light max-w-sm">{t.footer.description}</p>
            <div>
              <span className="text-[10px] font-mono font-bold tracking-[0.3em] text-[#00A3E0] uppercase block mb-3">{t.footer.realization}</span>
              <img
                src="./assets/pacto-global-realizacao.png"
                alt={t.pacto.logoAlt}
                className="h-12 sm:h-14 w-auto object-contain mix-blend-screen brightness-110"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <nav aria-label={t.nav.footerLabel} className="md:col-span-7 grid grid-cols-2 gap-8 text-xs font-mono font-bold text-white/75 tracking-widest uppercase">
            <ul className="flex flex-col">
              {primary.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={LINK_CLASS}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col">
              {archive.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={LINK_CLASS}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-8 flex flex-col items-center gap-8">
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white/75 hover:text-white rounded-full border border-white/10 text-xs font-mono font-bold tracking-widest uppercase transition-colors"
          >
            {t.common.backToTop}
          </button>

          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/60 font-mono pt-6 border-t border-white/5 text-center md:text-left">
            <p>{t.footer.copyright(year)}</p>
            <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 uppercase tracking-widest text-[9px]">
              <button
                type="button"
                onClick={() => (window as any).sendAdoptCommand?.('open')}
                className="min-h-[32px] hover:underline text-[#00A3E0] hover:text-white font-bold uppercase tracking-widest text-[9px] transition-colors"
              >
                {t.footer.cookiePreferences}
              </button>
              {LEGAL_LINKS.map((link) => (
                <React.Fragment key={link.href}>
                  <span aria-hidden="true">·</span>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[32px] inline-flex items-center hover:underline text-[#00A3E0] hover:text-white font-bold transition-colors"
                  >
                    {t.legal[link.key]}
                  </a>
                </React.Fragment>
              ))}
              <span aria-hidden="true">·</span>
              <span>{t.footer.tags.sdgs}</span>
              <span aria-hidden="true">·</span>
              <span>{t.footer.tags.agenda}</span>
              <span aria-hidden="true">·</span>
              <span>{t.footer.tags.unga}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
