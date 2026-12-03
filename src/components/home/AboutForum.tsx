import React from 'react';
import { useI18n } from '../../i18n/LanguageProvider';
import { Reveal } from '../ui/Reveal';

const ACCENTS = ['#00A3E0', '#FFD700', '#00FF41', '#FFFFFF'];

/**
 * Bloco 1 da estrutura canônica: o que é o fórum (tom atemporal) e o que ele
 * entrega. Nada aqui menciona data ou local da próxima edição.
 */
export const AboutForum: React.FC = () => {
  const { t } = useI18n();
  const copy = t.aboutForum;

  return (
    <section id="o-forum" aria-labelledby="o-forum-title" className="relative py-14 sm:py-20 bg-black text-white overflow-hidden border-t border-white/10">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] max-w-full h-[600px] bg-[#00A3E0]/10 blur-[200px] rounded-full pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
          <Reveal className="lg:col-span-7">
            <span className="text-[11px] font-bold text-[#00A3E0] tracking-[0.3em] uppercase block mb-3 font-mono">
              {copy.eyebrow}
            </span>
            <h2 id="o-forum-title" className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              {copy.title}
            </h2>
            <p className="text-base sm:text-lg text-white/90 font-light leading-relaxed max-w-2xl">{copy.intro}</p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-white/60 mb-3">
                {copy.audienceTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-200 font-light leading-relaxed">{copy.audience}</p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <p className="text-[11px] font-bold text-white/60 tracking-[0.3em] uppercase mb-4 font-mono">{copy.deliversEyebrow}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden">
            {copy.delivers.map((item, i) => (
              <li
                key={item.title}
                className="relative p-7 sm:p-8 bg-black min-h-[220px] flex flex-col transition-colors duration-300 hover:bg-[#0a0d14]"
              >
                <span className="text-[10px] font-mono font-bold tracking-widest mb-6" style={{ color: ACCENTS[i % ACCENTS.length] }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold leading-snug tracking-tight mb-3">{item.title}</h3>
                <p className="text-sm text-slate-300 font-light leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};
