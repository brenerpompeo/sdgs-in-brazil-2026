import React from 'react';
import { useI18n } from '../../i18n/LanguageProvider';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

const STAT_COLORS = ['#00A3E0', '#FFD700', '#FFFFFF'];

/**
 * Bloco 4 da estrutura canônica: AGNU, Agenda 2030/ODS e por que a semana em
 * Nova York importa. Os números reaproveitam o diagnóstico apresentado na
 * edição 2026 (Relatório ODS 2025 da ONU) e vêm rotulados como tal.
 */
export const ContextSection: React.FC = () => {
  const { t } = useI18n();
  const copy = t.context;

  const pillars = [
    { title: copy.ungaTitle, body: copy.ungaBody },
    { title: copy.agendaTitle, body: copy.agendaBody },
  ];

  return (
    <section id="contexto" aria-labelledby="contexto-title" className="relative py-14 sm:py-20 bg-black text-white overflow-hidden border-t border-white/10">
      <div className="absolute bottom-0 left-0 w-[700px] max-w-full h-[500px] bg-[#0D6886]/15 blur-[200px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader id="contexto-title" eyebrow={copy.eyebrow} title={copy.title} align="left" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08} className="lg:col-span-6">
              <article className="h-full p-7 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.02]">
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug mb-4">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">{pillar.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <article className="rounded-3xl border border-white/10 overflow-hidden bg-black">
            <div className="p-7 sm:p-10 border-b border-white/10">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug mb-4">{copy.whyTitle}</h3>
              <p className="text-sm sm:text-base text-white/90 font-light leading-relaxed max-w-4xl">
                {t.about.diagnosisP1Before}
                <strong className="text-[#00A3E0] font-bold">{t.about.diagnosisP1Highlight}</strong>
                {t.about.diagnosisP1After}
              </p>
            </div>

            <p className="px-7 sm:px-10 pt-6 text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-white/60">
              {copy.statsLabel}
            </p>
            <dl className="grid grid-cols-1 md:grid-cols-3">
              {t.about.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="p-7 sm:p-10 border-b md:border-b-0 md:border-r border-white/10 last:border-0 flex flex-col-reverse gap-2"
                >
                  <dt className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">{stat.label}</dt>
                  <dd className="text-4xl sm:text-5xl font-extrabold font-mono tracking-tight" style={{ color: STAT_COLORS[i % STAT_COLORS.length] }}>
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </Reveal>
      </div>
    </section>
  );
};
