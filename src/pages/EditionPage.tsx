import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import type { EditionBlock, PastEdition } from '../data/editions';
import { PageHeader } from '../components/PageHeader';
import { EditionNumbers } from '../components/EditionNumbers';
import { MemoryVideo } from '../components/MemoryVideo';
import { About } from '../components/About';
import { Speakers } from '../components/Speakers';
import { Venue } from '../components/Venue';
import { EditionPartners } from '../components/EditionPartners';
import { Gallery2025 } from '../components/Gallery2025';
import { PastLeaders } from '../components/PastLeaders';
import { CtaBanner } from '../components/CtaBanner';

/**
 * Página de uma edição realizada (/<ano>). Um só template para todas as edições:
 * cabeçalho, números e vídeo vêm do registro da edição; cada bloco de conteúdo
 * aparece só se a edição o declarar em `blocks`. Nova edição: ver RUNBOOK.
 */
export const EditionPage: React.FC<{ edition: PastEdition }> = ({ edition }) => {
  const { t, pick } = useI18n();
  const s = t.edition.sections;
  const has = (block: EditionBlock) => edition.blocks.includes(block);

  const status = [t.pageHeader.realized, edition.date ? pick(edition.date) : String(edition.year), edition.venue && pick(edition.venue)]
    .filter(Boolean)
    .join(' · ');

  const jumps = [
    has('about') && { label: s.about, href: `${edition.path}#sobre` },
    has('speakers') && { label: s.speakers, href: `${edition.path}#palestrantes` },
    has('venue') && { label: s.venue, href: `${edition.path}#local` },
    has('partners') && { label: s.partners, href: `${edition.path}#parceiros` },
    has('gallery') && { label: s.gallery, href: `${edition.path}#galeria` },
    has('leaders') && { label: s.leaders, href: `${edition.path}#liderancas-anteriores` },
  ].filter((jump): jump is { label: string; href: string } => Boolean(jump));

  return (
    <>
      <PageHeader
        crumbs={[{ label: t.nav.home, to: '/' }, { label: t.nav.editions, to: '/edicoes' }, { label: String(edition.year) }]}
        status={status}
        title={t.edition.title(edition.year)}
        accent={edition.theme && `${pick(edition.theme)}.`}
        subtitle={edition.summary && pick(edition.summary)}
        jumps={jumps}
      >
        {edition.numbers && (
          <div className="mt-10">
            <EditionNumbers numbers={edition.numbers} />
          </div>
        )}
      </PageHeader>

      {has('video') && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <MemoryVideo video={edition.memoryVideo} />
        </section>
      )}

      {has('about') && <About />}
      {has('speakers') && <Speakers />}
      {has('gallery') && <Gallery2025 id="galeria" />}
      {has('venue') && <Venue />}
      {has('leaders') && <PastLeaders />}

      {has('partners') && (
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
      )}

      <CtaBanner />
    </>
  );
};
