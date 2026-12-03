import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useI18n } from '../i18n/LanguageProvider';
import { PT_ART, resolveArt } from '../i18n/art';
import { useNextEdition } from '../hooks/useNextEdition';
import { LAST_EDITION } from '../data/editions';
import { Link } from '../router';
import { Countdown } from './Countdown';
import { BTN_PRIMARY, BTN_SECONDARY, InterestLink } from './ui/CtaLinks';
import { SegmentedLabel } from './ui/SegmentedLabel';

/**
 * Fotos da EDIÇÃO 2025 (as únicas oficiais no repositório). Ficam só como
 * fundo escurecido e com crédito visível — nunca como registro de 2026.
 */
const BACKGROUNDS = [
  './assets/sdgs_2025/sdgs_2025_2.jpg',
  './assets/sdgs_2025/sdgs_2025_3.jpg',
  './assets/sdgs_2025/sdgs_2025_5.jpg',
  './assets/sdgs_2025/sdgs_2025_7.jpg',
];

const SLIDE_INTERVAL_MS = 6000;

export const Hero: React.FC = () => {
  const { t } = useI18n();
  const next = useNextEdition();
  const reduceMotion = useReducedMotion();
  const [bgIndex, setBgIndex] = useState(0);
  const scope = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduceMotion) return;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-logo', { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 })
        .fromTo('.hero-copy', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.5')
        .fromTo('.hero-ctas', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4');
    },
    { scope, dependencies: [reduceMotion] },
  );

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setBgIndex((prev) => (prev + 1) % BACKGROUNDS.length), SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section
      ref={scope}
      aria-labelledby="hero-title"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-black text-white"
    >
      {BACKGROUNDS.map((bg, idx) => (
        <div
          key={bg}
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center pointer-events-none transition-opacity duration-[1200ms] ease-in-out"
          style={{ backgroundImage: `url('${bg}')`, opacity: bgIndex === idx ? 1 : 0, zIndex: bgIndex === idx ? 1 : 0 }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black pointer-events-none z-[2]" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-28 sm:pt-32 pb-12 sm:pb-16 max-w-5xl mx-auto w-full">
        <h1 id="hero-title" className="hero-logo mb-6 sm:mb-8">
          <img
            src="./assets/logo.png"
            alt="SDGs in Brazil"
            width={1314}
            height={1263}
            className="h-[120px] sm:h-[180px] md:h-[200px] w-auto object-contain drop-shadow-2xl mx-auto"
            loading="eager"
          />
        </h1>

        <div className="hero-copy flex flex-col items-center">
          <p className="text-lg sm:text-2xl text-white font-light leading-snug max-w-2xl mb-6 text-balance">
            {t.hero.valueProp}
          </p>

          {/* Selo da fase: lido de NEXT_EDITION, nunca escrito à mão */}
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-2 mb-8 rounded-2xl sm:rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-white/85">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0]" aria-hidden="true" />
            <SegmentedLabel text={next.badge} />
          </p>

          {next.showCountdown && next.startsAt && <Countdown startsAt={next.startsAt} />}
        </div>

        <div className="hero-ctas flex flex-col items-center gap-3 w-full max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch w-full">
            <InterestLink className={`w-full sm:w-auto ${BTN_PRIMARY}`} />
            <Link to={LAST_EDITION.path} className={`w-full sm:w-auto ${BTN_SECONDARY}`}>
              {t.hero.relive(LAST_EDITION.year)}
            </Link>
          </div>
          {!next.isExternalForm && (
            <p className="text-[11px] text-slate-300/80 font-light leading-snug max-w-md mt-1">{t.phase.mailtoHint}</p>
          )}
        </div>
      </div>

      {/* Lockup de marcas: é o da edição 2026, e diz isso */}
      <div className="relative z-10 w-full border-t border-white/15 bg-black pt-4 pb-6 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3">
          <p className="w-full flex flex-col sm:flex-row sm:justify-between items-center gap-1 text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-white/60">
            <span>{t.hero.brandsLabel(LAST_EDITION.year)}</span>
            <span className="text-white/50">{t.hero.photoCredit}</span>
          </p>
          <div className="w-full max-w-[880px]">
            <img
              src={resolveArt(t.common.brandsImage, PT_ART.brandsImage)}
              alt={t.common.brandsAlt}
              className="w-full h-auto object-contain mix-blend-screen"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
