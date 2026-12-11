import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import { EDITIONS, type PastEdition } from '../data/editions';
import { useNextEdition } from '../hooks/useNextEdition';
import { Link } from '../router';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { InterestLink } from '../components/ui/CtaLinks';
import { Reveal } from '../components/ui/Reveal';

const CARD = 'h-full flex flex-col p-7 sm:p-8 rounded-3xl border bg-black';
const CHIP = 'px-3 py-1 rounded-full border border-white/15 text-[10px] font-mono font-bold tracking-widest uppercase text-white/80';

const PastEditionCard: React.FC<{ edition: PastEdition }> = ({ edition }) => {
  const { t, pick } = useI18n();
  const contents = [
    edition.hasSchedule && t.editionsPage.contents.schedule,
    edition.hasSpeakers && t.editionsPage.contents.speakers,
    edition.hasGallery && t.editionsPage.contents.gallery,
  ].filter((item): item is string => Boolean(item));

  return (
    <article className={`${CARD} border-white/15 hover:border-white/30 transition-colors`}>
      <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-[#00FF41] mb-6">
        {t.editionsPage.statusRealized}
      </span>
      <h2 className="text-4xl sm:text-5xl font-extrabold font-mono tracking-tight mb-3">{edition.year}</h2>
      {edition.theme && <p className="text-lg font-extrabold leading-snug mb-4">{pick(edition.theme)}</p>}
      <dl className="text-sm text-slate-300 font-light space-y-1 mb-6">
        {edition.date && <div><dt className="sr-only">{t.lastEdition.facts.date}</dt><dd>{pick(edition.date)}</dd></div>}
        {edition.venue && <div><dt className="sr-only">{t.lastEdition.facts.venue}</dt><dd>{pick(edition.venue)}</dd></div>}
        {edition.context && <div><dt className="sr-only">{t.lastEdition.facts.context}</dt><dd>{pick(edition.context)}</dd></div>}
      </dl>
      {contents.length > 0 && (
        <ul className="flex flex-wrap gap-2 mb-8">
          {contents.map((item) => <li key={item} className={CHIP}>{item}</li>)}
        </ul>
      )}
      <Link
        to={edition.path}
        className="mt-auto min-h-[48px] whitespace-nowrap inline-flex items-center justify-center px-5 rounded-xl bg-white text-black text-xs font-mono font-extrabold tracking-wider uppercase hover:bg-gray-100 transition-colors"
      >
        {t.editionsPage.viewEdition(edition.year)}
      </Link>
    </article>
  );
};

/** /edicoes — índice do acervo: próxima edição + edições realizadas. */
export const EditionsPage: React.FC = () => {
  const { t } = useI18n();
  const next = useNextEdition();

  return (
    <>
      <PageHeader
        crumbs={[{ label: t.nav.home, to: '/' }, { label: t.nav.editions }]}
        status={t.pageHeader.archive}
        title={t.editionsPage.title}
        subtitle={t.editionsPage.subtitle}
      />

      <section aria-label={t.editionsPage.title} className="pb-14 sm:pb-20 bg-black text-white">
        <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <li>
            <Reveal className="h-full">
              <article className={`${CARD} border-dashed border-white/25`}>
                <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-[#00A3E0] mb-6">{next.statusLabel}</span>
                <h2 className="text-4xl sm:text-5xl font-extrabold font-mono tracking-tight mb-3">{next.year}</h2>
                <dl className="text-sm text-slate-300 font-light space-y-1 mb-8">
                  <div><dt className="sr-only">{t.lastEdition.facts.date}</dt><dd>{next.dateLabel}</dd></div>
                  <div><dt className="sr-only">{t.lastEdition.facts.venue}</dt><dd>{next.venueLabel}</dd></div>
                </dl>
                <InterestLink className="mt-auto min-h-[48px] whitespace-nowrap inline-flex items-center justify-center px-5 rounded-xl border border-white/25 text-white text-xs font-mono font-extrabold tracking-wider uppercase hover:bg-white hover:text-black transition-colors text-center" />
              </article>
            </Reveal>
          </li>
          {EDITIONS.map((edition, i) => (
            <li key={edition.year}>
              <Reveal className="h-full" delay={(i + 1) * 0.08}>
                <PastEditionCard edition={edition} />
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <CtaBanner />
    </>
  );
};
