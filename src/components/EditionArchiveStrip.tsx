import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import { EDITIONS } from '../data/editions';
import { useNextEdition } from '../hooks/useNextEdition';
import { Link } from '../router';

const ITEM =
  'min-h-[44px] inline-flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full border text-[11px] font-mono font-bold tracking-widest uppercase transition-colors duration-200';

/**
 * Faixa compacta de acesso ao acervo, usada dentro do bloco "última edição"
 * da home (a estrutura canônica não prevê o acervo como seção solta).
 */
export const EditionArchiveStrip: React.FC = () => {
  const { t } = useI18n();
  const next = useNextEdition();

  return (
    <nav
      aria-label={t.lastEdition.archiveTitle}
      className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 p-5 sm:p-6 rounded-3xl border border-white/10 bg-white/[0.02]"
    >
      <div className="md:w-56 flex-shrink-0">
        <span className="block text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-[#00A3E0] mb-1">
          {t.lastEdition.archiveLabel}
        </span>
        <span className="block text-sm font-extrabold text-white leading-snug">{t.lastEdition.archiveTitle}</span>
      </div>

      <ul className="flex flex-wrap gap-2 flex-1">
        <li>
          <span className={`${ITEM} border-dashed border-white/20 text-white/70 cursor-default`}>
            {t.phase.edition(next.year)} · {next.statusLabel}
          </span>
        </li>
        {EDITIONS.map((edition) => (
          <li key={edition.year}>
            <Link to={edition.path} className={`${ITEM} border-white/15 text-white hover:bg-white hover:text-black hover:border-white`}>
              {t.phase.edition(edition.year)}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        to="/edicoes"
        className="min-h-[44px] whitespace-nowrap inline-flex items-center justify-center px-5 rounded-xl bg-white text-black text-[11px] font-mono font-extrabold tracking-wider uppercase hover:bg-gray-100 transition-colors flex-shrink-0"
      >
        {t.lastEdition.archiveAll} →
      </Link>
    </nav>
  );
};
