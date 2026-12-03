import React from 'react';
import { useI18n } from '../../i18n/LanguageProvider';
import { localizeSpeaker } from '../../i18n/data';
import { LAST_EDITION } from '../../data/editions';
import { SPEAKERS_DATA } from '../../data/speakersData';
import { Link } from '../../router';
import { EditionNumbers } from '../EditionNumbers';
import { EditionArchiveStrip } from '../EditionArchiveStrip';
import { Reveal } from '../ui/Reveal';
import { BTN_PRIMARY, BTN_SECONDARY } from '../ui/CtaLinks';

function initialsOf(name: string): string {
  return name
    .split(' ')
    .filter((part) => !['Embaixador', 'Dr.', 'de', 'do', 'da'].includes(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('');
}

/** Vídeo memória: só monta quando o config tem o ID (null → nada). */
const MemoryVideo: React.FC = () => {
  const { t, pick } = useI18n();
  const video = LAST_EDITION.memoryVideo;
  if (!video) return null;

  return (
    <figure className="mb-12">
      <figcaption className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-white/60 mb-3">
        {t.lastEdition.videoTitle}
      </figcaption>
      <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
          title={pick(video.title)}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </figure>
  );
};

/**
 * Bloco 2 da estrutura canônica: a última edição (tema, data, local,
 * participantes, big numbers, vídeo, palestrantes) + acesso ao acervo.
 */
export const LastEdition: React.FC = () => {
  const { t, pick, locale } = useI18n();
  const edition = LAST_EDITION;
  const copy = t.lastEdition;

  const facts = [
    { label: copy.facts.date, value: edition.date ? pick(edition.date) : null },
    { label: copy.facts.venue, value: edition.venue ? pick(edition.venue) : null },
    { label: copy.facts.context, value: edition.context ? pick(edition.context) : null },
    { label: copy.facts.participants, value: copy.participants },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));

  return (
    <section id="edicao-2026" aria-labelledby="edicao-2026-title" className="relative py-14 sm:py-20 bg-black text-white overflow-hidden border-t border-white/10">
      <div className="absolute top-0 right-0 w-[700px] max-w-full h-[500px] bg-[#FFD700]/[0.06] blur-[200px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="max-w-4xl mb-10">
          <span className="text-[11px] font-bold text-[#00A3E0] tracking-[0.3em] uppercase block mb-3 font-mono">
            {copy.eyebrow(edition.year)}
          </span>
          <h2 id="edicao-2026-title" className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-5">
            {edition.theme ? `${pick(edition.theme)}.` : t.edition.title(edition.year)}
          </h2>
          {edition.summary && (
            <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed max-w-3xl">{pick(edition.summary)}</p>
          )}
        </Reveal>

        <Reveal className="mb-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-black p-6">
                <dt className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-white/60 mb-2">{fact.label}</dt>
                <dd className="text-base sm:text-lg font-extrabold text-white leading-snug">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="mb-12">
          <EditionNumbers numbers={edition.numbers} />
        </Reveal>

        <MemoryVideo />

        {edition.hasSpeakers && (
          <Reveal className="mb-10">
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-5">{copy.speakersTitle(edition.year)}</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden">
              {SPEAKERS_DATA.map((raw) => {
                const speaker = localizeSpeaker(raw, locale);
                return (
                  <li key={speaker.id} className="bg-black p-4 sm:p-5 flex items-center gap-4">
                    {speaker.image ? (
                      <img
                        src={speaker.image}
                        alt=""
                        width={56}
                        height={56}
                        loading="lazy"
                        decoding="async"
                        className="w-14 h-14 rounded-full object-cover border border-white/20 flex-shrink-0"
                      />
                    ) : (
                      <span aria-hidden="true" className="w-14 h-14 rounded-full flex items-center justify-center bg-[#00A3E0]/20 border border-[#00A3E0]/40 text-[#00A3E0] font-extrabold font-mono flex-shrink-0">
                        {initialsOf(speaker.name)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-white leading-tight">{speaker.name}</p>
                      <p className="text-xs font-mono text-slate-400 leading-snug mt-1">{speaker.company}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        )}

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12">
          <Link to={edition.path} className={BTN_PRIMARY}>
            {copy.viewEdition(edition.year)} →
          </Link>
          {edition.hasSchedule && (
            <Link to={`${edition.path}#programacao`} className={BTN_SECONDARY}>
              {copy.viewSchedule}
            </Link>
          )}
        </div>

        <EditionArchiveStrip />
      </div>
    </section>
  );
};
