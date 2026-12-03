import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import { EDITION_2025 } from '../data/editions';
import { PageHeader } from '../components/PageHeader';
import { Gallery2025 } from '../components/Gallery2025';
import { PastLeaders } from '../components/PastLeaders';
import { CtaBanner } from '../components/CtaBanner';

/**
 * /2025 — galeria oficial da edição 2025. Só mostra o que o repositório sabe:
 * tema e data estão como TODO em src/data/editions.ts. "Quem já passou"
 * cobre edições anteriores em geral (não há registro de quem esteve em 2025).
 */
export const Edition2025Page: React.FC = () => {
  const { t, pick } = useI18n();
  const edition = EDITION_2025;
  const s = t.edition.sections;

  const status = [t.pageHeader.realized, edition.date ? pick(edition.date) : String(edition.year), edition.venue && pick(edition.venue)]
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
          { label: s.gallery, href: '/2025#galeria' },
          { label: s.leaders, href: '/2025#liderancas-anteriores' },
        ]}
      />
      <Gallery2025 id="galeria" />
      <PastLeaders />
      <CtaBanner />
    </>
  );
};
