import React from 'react';
import { useI18n } from '../../i18n/LanguageProvider';
import { SOCIAL_LINKS } from '../../data/social';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Bloco 7 da estrutura canônica: perfis oficiais. Oculto enquanto
 * SOCIAL_LINKS estiver vazio (src/data/social.ts) — nenhuma URL é deduzida.
 */
export const SocialLinks: React.FC = () => {
  const { t } = useI18n();
  if (SOCIAL_LINKS.length === 0) return null;

  return (
    <section id="redes" aria-labelledby="redes-title" className="py-14 sm:py-20 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader id="redes-title" eyebrow={t.social.eyebrow} title={t.social.title} subtitle={t.social.subtitle} />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.href} className="bg-black">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[120px] p-6 sm:p-8 flex flex-col justify-between gap-4 transition-colors hover:bg-white/[0.04]"
              >
                <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-[#00A3E0]">{link.network}</span>
                <span className="text-lg font-extrabold text-white group-hover:text-[#00A3E0] transition-colors">
                  {link.handle} <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
