import React from 'react';
import { LEGAL_LINKS } from '../data/legalLinks';
import { useI18n } from '../i18n/LanguageProvider';

/** Aviso legal que acompanha toda captação de contato (mailto ou formulário). */
export const InterestNotice: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { t } = useI18n();

  return (
    <div className={`text-[11px] sm:text-xs text-slate-300 font-light leading-relaxed p-4 sm:p-5 bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/10 ${className}`}>
      <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-[#00A3E0] block mb-1">
        {t.common.interestNotice.title}
      </span>
      {t.common.interestNotice.body}
      <span className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono font-bold uppercase tracking-widest">
        {LEGAL_LINKS.map((link, index) => (
          <React.Fragment key={link.href}>
            {index > 0 && <span className="text-white/50" aria-hidden="true">·</span>}
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[32px] inline-flex items-center text-[#00A3E0] hover:text-white hover:underline transition-colors"
            >
              {t.legal[link.key]}
            </a>
          </React.Fragment>
        ))}
      </span>
    </div>
  );
};
