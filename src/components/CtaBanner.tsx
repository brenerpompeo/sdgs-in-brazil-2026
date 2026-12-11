import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import { useNextEdition } from '../hooks/useNextEdition';
import { Link } from '../router';
import { InterestNotice } from './InterestNotice';
import { BTN_SECONDARY, InterestLink } from './ui/CtaLinks';
import { Reveal } from './ui/Reveal';

/**
 * Fecho das páginas de edição (/2026, /2025, /edicoes): leva à próxima
 * edição. Na home, quem cumpre esse papel é o bloco "Seja parceiro".
 */
export const CtaBanner: React.FC = () => {
  const { t } = useI18n();
  const next = useNextEdition();

  return (
    <section aria-labelledby="proxima-edicao-title" className="py-14 sm:py-20 bg-black text-white relative overflow-hidden border-t border-white/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] max-w-full h-[500px] bg-[#00A3E0]/10 blur-[200px] pointer-events-none" aria-hidden="true" />

      <Reveal className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-[11px] font-bold text-[#00A3E0] tracking-[0.3em] uppercase block mb-4 font-mono">{next.badge}</span>
        <h2 id="proxima-edicao-title" className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 max-w-3xl mx-auto">
          {t.cta.title(next.year)}
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-light leading-relaxed mb-10">{t.cta.subtitle}</p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch max-w-xl mx-auto mb-3">
          <InterestLink className="min-h-[54px] px-10 py-4 bg-white text-black font-extrabold text-xs sm:text-sm tracking-wider uppercase rounded-xl shadow-2xl hover:bg-gray-100 flex items-center justify-center transition-colors text-center font-mono" />
          <Link to="/#seja-parceiro" className={BTN_SECONDARY}>
            {t.cta.partnerCta}
          </Link>
        </div>
        {!next.isExternalForm && <p className="text-[11px] text-slate-400 font-light mb-6">{t.phase.mailtoHint}</p>}

        <InterestNotice className="max-w-xl mx-auto text-center" />
      </Reveal>
    </section>
  );
};
