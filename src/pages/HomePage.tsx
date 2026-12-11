import React from 'react';
import { Hero } from '../components/Hero';
import { AboutForum } from '../components/home/AboutForum';
import { LastEdition } from '../components/home/LastEdition';
import { PartnerBand } from '../components/home/PartnerBand';
import { ContextSection } from '../components/home/ContextSection';
import { PactoGlobal } from '../components/home/PactoGlobal';
import { Gallery2025 } from '../components/Gallery2025';
import { SocialLinks } from '../components/home/SocialLinks';
import { Faq } from '../components/Faq';
import { PartnerSection } from '../components/home/PartnerSection';

/**
 * Home perene — ESTRUTURA CANÔNICA dos sites de evento (definida pela
 * comunicação; ver docs/RUNBOOK-EDICOES.md). O menu do Header segue esta ordem.
 *
 * 1. O evento e o que ele entrega · 2. A última edição (+ acervo) ·
 * 3. Chamada para parceiro · 4. Contexto · 5. Pacto Global + patrocinadores ·
 * 6. Galeria · 7. Redes sociais · 8. FAQ · 9. Seja parceiro
 */
export const HomePage: React.FC = () => (
  <>
    {/* 1 · O QUE É O EVENTO E O QUE ELE ENTREGA */}
    <Hero />
    <AboutForum />

    {/* 2 · A ÚLTIMA EDIÇÃO (2026) + ACESSO AO ACERVO */}
    <LastEdition />

    {/* 3 · CHAMADA PARA SER PARCEIRO → #seja-parceiro */}
    <PartnerBand />

    {/* 4 · CONTEXTO: AGNU, AGENDA 2030 E ODS */}
    <ContextSection />

    {/* 5 · SOBRE O PACTO + REALIZADORES E PATROCINADORES DA EDIÇÃO */}
    <PactoGlobal />

    {/* 6 · GALERIA (EDIÇÃO 2025) */}
    <Gallery2025 id="galeria-2025" />

    {/* 7 · REDES SOCIAIS (oculta enquanto SOCIAL_LINKS estiver vazio) */}
    <SocialLinks />

    {/* 8 · FAQ */}
    <Faq />

    {/* 9 · SEJA PARCEIRO (conversão final) */}
    <PartnerSection />
  </>
);
