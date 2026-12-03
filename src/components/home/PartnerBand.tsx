import React from 'react';
import { useI18n } from '../../i18n/LanguageProvider';
import { useNextEdition } from '../../hooks/useNextEdition';
import { Link } from '../../router';

/** Bloco 3 da estrutura canônica: faixa curta que leva ao "Seja parceiro". */
export const PartnerBand: React.FC = () => {
  const { t } = useI18n();
  const next = useNextEdition();

  return (
    <aside aria-label={t.partnerBand.eyebrow} className="relative bg-black border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#00A3E0]/15 via-transparent to-[#5F3469]/20 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <span className="text-[10px] font-mono font-bold tracking-[0.3em] uppercase text-[#00A3E0] block mb-2">
            {t.partnerBand.eyebrow}
          </span>
          <p className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug max-w-2xl">
            {t.partnerBand.title(next.year)}
          </p>
        </div>
        <Link
          to="/#seja-parceiro"
          className="min-h-[48px] px-7 inline-flex items-center justify-center rounded-xl bg-white text-black text-xs font-mono font-extrabold tracking-wider uppercase hover:bg-gray-100 transition-colors flex-shrink-0"
        >
          {t.partnerBand.cta} →
        </Link>
      </div>
    </aside>
  );
};
