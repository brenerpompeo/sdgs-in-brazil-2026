import React, { useState } from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import { EDITION_2026 } from '../data/editions';
import type { SessionItem } from '../data/scheduleData';
import { PageHeader } from '../components/PageHeader';
import { EditionNumbers } from '../components/EditionNumbers';
import { About } from '../components/About';
import { Schedule } from '../components/Schedule';
import { SessionModal } from '../components/SessionModal';
import { Speakers } from '../components/Speakers';
import { Venue } from '../components/Venue';
import { EditionPartners } from '../components/EditionPartners';
import { CtaBanner } from '../components/CtaBanner';

/** /2026 — registro da edição realizada em 18/09/2026 na Sede da ONU. */
export const Edition2026Page: React.FC = () => {
  const { t, pick } = useI18n();
  const [activeSession, setActiveSession] = useState<SessionItem | null>(null);
  const edition = EDITION_2026;
  const s = t.edition.sections;

  const status = [t.pageHeader.realized, edition.date && pick(edition.date), edition.venue && pick(edition.venue)]
    .filter(Boolean)
    .join(' · ');

  return (
    <>
      <PageHeader
        crumbs={[{ label: t.nav.home, to: '/' }, { label: t.nav.editions, to: '/edicoes' }, { label: String(edition.year) }]}
        status={status}
        title={t.edition.title(edition.year)}
        accent={edition.theme && `${pick(edition.theme)}.`}
        subtitle={edition.summary && pick(edition.summary)}
        jumps={[
          { label: s.about, href: '/2026#sobre' },
          { label: s.schedule, href: '/2026#programacao' },
          { label: s.speakers, href: '/2026#palestrantes' },
          { label: s.venue, href: '/2026#local' },
          { label: s.partners, href: '/2026#parceiros' },
        ]}
      >
        <div className="mt-10">
          <EditionNumbers numbers={edition.numbers} />
        </div>
      </PageHeader>

      <About />
      <Schedule onSelectSession={setActiveSession} />
      <Speakers />
      <Venue />

      <section id="parceiros" aria-labelledby="parceiros-title" className="py-14 sm:py-20 bg-black text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-10">
            <span className="text-[11px] font-bold text-[#00A3E0] tracking-[0.3em] uppercase block mb-3 font-mono">
              {t.edition.partnersEyebrow(edition.year)}
            </span>
            <h2 id="parceiros-title" className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {t.edition.partnersTitle}
            </h2>
          </div>
          <EditionPartners label={t.pacto.partnersLabel(edition.year)} showDateArt />
        </div>
      </section>

      <CtaBanner />
      <SessionModal session={activeSession} onClose={() => setActiveSession(null)} />
    </>
  );
};
