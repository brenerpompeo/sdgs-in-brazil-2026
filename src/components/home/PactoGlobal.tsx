import React from 'react';
import { useI18n } from '../../i18n/LanguageProvider';
import { LAST_EDITION } from '../../data/editions';
import { EditionPartners } from '../EditionPartners';
import { Reveal } from '../ui/Reveal';

/**
 * Bloco 5 da estrutura canônica: o Pacto Global da ONU e a Rede Brasil
 * (texto institucional que antes ficava em Sponsors) + realizadores e
 * patrocinadores da última edição, rotulados com o ano.
 */
export const PactoGlobal: React.FC = () => {
  const { t } = useI18n();
  const copy = t.pacto;

  const columns = [
    { title: copy.globalTitle, p1: copy.globalP1, p2: copy.globalP2, link: copy.globalLink, href: 'https://www.unglobalcompact.org', dot: '#00A3E0' },
    { title: copy.brazilTitle, p1: copy.brazilP1, p2: copy.brazilP2, link: copy.brazilLink, href: 'https://www.pactoglobal.org.br', dot: '#00FF41' },
  ];

  return (
    <section id="pacto-global" aria-labelledby="pacto-global-title" className="relative py-14 sm:py-20 bg-black text-white overflow-hidden border-t border-white/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] max-w-full h-[600px] bg-[#5F3469]/10 blur-[200px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="mb-10 pb-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
          <img
            src="./assets/pacto-global-realizacao.png"
            alt={copy.logoAlt}
            className="h-16 sm:h-20 w-auto object-contain mix-blend-screen brightness-110 self-start sm:self-auto"
            loading="lazy"
            decoding="async"
          />
          <div>
            <span className="text-[11px] font-mono font-bold tracking-[0.3em] text-[#00A3E0] uppercase block mb-2">{copy.eyebrow}</span>
            <h2 id="pacto-global-title" className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {copy.title}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {columns.map((column) => (
            <Reveal key={column.title}>
              <article className="space-y-4">
                <h3 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: column.dot }} aria-hidden="true" />
                  {column.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">{column.p1}</p>
                <p className="text-sm text-slate-300 leading-relaxed font-light">{column.p2}</p>
                <a
                  href={column.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center text-xs font-mono font-bold hover:underline"
                  style={{ color: column.dot }}
                >
                  {column.link}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mb-12">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden text-center">
            {copy.stats.map((stat) => (
              <div key={stat.label} className="bg-black p-6 flex flex-col-reverse gap-1">
                <dt className="text-[10px] text-white/60 font-mono uppercase tracking-wider">{stat.label}</dt>
                <dd className="text-2xl sm:text-3xl font-extrabold font-mono">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <EditionPartners label={copy.partnersLabel(LAST_EDITION.year)} />
        </Reveal>
      </div>
    </section>
  );
};
