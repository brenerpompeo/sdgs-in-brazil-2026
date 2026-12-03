import React from 'react';
import { useI18n } from '../../i18n/LanguageProvider';
import { useNextEdition } from '../../hooks/useNextEdition';
import { InterestNotice } from '../InterestNotice';
import { Reveal } from '../ui/Reveal';
import { BTN_SECONDARY, InterestLink } from '../ui/CtaLinks';

/**
 * Bloco 9 (final) da estrutura canônica: conversão. Patrocínio é a ação
 * principal (mailto para parcerias, sem backend); "Quero ser avisado(a)" é a
 * secundária. Absorve o antigo CtaBanner na home.
 */
export const PartnerSection: React.FC = () => {
  const { t } = useI18n();
  const next = useNextEdition();
  const copy = t.partner;

  return (
    <section id="seja-parceiro" aria-labelledby="seja-parceiro-title" className="relative py-14 sm:py-20 bg-black text-white overflow-hidden border-t border-white/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] max-w-full h-[500px] bg-[#00A3E0]/10 blur-[200px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="max-w-4xl mb-10">
          <span className="text-[11px] font-bold text-[#00A3E0] tracking-[0.3em] uppercase block mb-3 font-mono">{copy.eyebrow}</span>
          <h2 id="seja-parceiro-title" className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
            {copy.title(next.year)}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">{copy.body(next.year)}</p>
        </Reveal>

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 border border-white/10 rounded-3xl overflow-hidden shadow-2xl bg-black mb-8">
          <div className="lg:col-span-7 p-7 sm:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
            <h3 className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-white/60 mb-6">{copy.benefitsTitle}</h3>
            <ul className="flex flex-col gap-5">
              {copy.benefits.map((benefit) => (
                <li key={benefit.title} className="flex items-start gap-3.5">
                  <span aria-hidden="true" className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs flex-shrink-0 mt-0.5 font-bold font-mono">
                    ✓
                  </span>
                  <div>
                    <p className="text-xs font-extrabold tracking-wider uppercase font-mono">{benefit.title}</p>
                    <p className="text-sm text-white/75 font-light leading-relaxed mt-0.5">{benefit.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-12 flex flex-col justify-between gap-8 bg-white/[0.02]">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-white/60 block mb-2">{copy.contactEyebrow}</span>
              <h3 className="text-2xl font-extrabold mb-3">{next.partnerContact.name}</h3>
              <p className="text-sm text-white/75 font-light leading-relaxed">{copy.contactBody}</p>
            </div>
            <div>
              <a
                href={next.partnerHref}
                className="w-full min-h-[52px] whitespace-nowrap px-4 sm:px-6 py-3.5 bg-white text-black hover:bg-gray-100 font-extrabold text-xs tracking-wider uppercase rounded-xl shadow-lg flex items-center justify-center text-center transition-colors font-mono mb-3"
              >
                {copy.contactCta}
              </a>
              <p className="text-[11px] font-mono text-center text-white/60 tracking-wider break-all">
                {next.partnerContact.email.toUpperCase()}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-6 p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.02]">
            <h3 className="text-xl font-extrabold mb-2">{copy.notifyTitle}</h3>
            <p className="text-sm text-slate-300 font-light leading-relaxed mb-5">{copy.notifyBody}</p>
            <InterestLink className={`w-full sm:w-auto ${BTN_SECONDARY}`} />
            {!next.isExternalForm && <p className="text-[11px] text-slate-400 font-light mt-3">{t.phase.mailtoHint}</p>}
          </div>
          <InterestNotice className="md:col-span-6" />
        </Reveal>
      </div>
    </section>
  );
};
