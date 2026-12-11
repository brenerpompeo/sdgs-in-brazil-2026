import type { Localized } from '../i18n/types';
import { SCHEDULE_DATA } from './scheduleData';
import { SPEAKERS_DATA } from './speakersData';
import { GALLERY_2025_PHOTOS } from './gallery2025';

/**
 * FONTE ÚNICA DAS EDIÇÕES DO SDGs in Brazil.
 *
 * Tudo o que muda de uma edição para outra mora aqui: a fase da próxima edição
 * (selo, CTA, contagem regressiva) e o acervo das edições realizadas. Campos
 * `null` significam "dado ainda não confirmado" — a UI esconde o bloco
 * correspondente em vez de exibir placeholder. Nunca preencha com estimativa.
 *
 * Passo a passo para virar a fase: docs/RUNBOOK-EDICOES.md.
 */

export const SITE_URL = 'https://sdgsinbrazil.pactoglobal.org.br';

// ─────────────────────────────────────────────────────────────
// Contatos
// ─────────────────────────────────────────────────────────────

/** Coordenação de parcerias (já citada no site desde a edição 2026). */
export const PARTNER_CONTACT = {
  name: 'Rafael Carmo',
  email: 'rafael.carmo@pactoglobal.org.br',
} as const;

/**
 * Para onde vai o "Quero ser avisado(a)" enquanto não houver formulário.
 * TODO(comunicação): não existe e-mail genérico do evento no código. Até a
 * comunicação indicar um (ex.: caixa do evento), usamos o contato de parcerias.
 */
export const EVENT_CONTACT_EMAIL: string = PARTNER_CONTACT.email;

// ─────────────────────────────────────────────────────────────
// Próxima edição
// ─────────────────────────────────────────────────────────────

/**
 * - em-preparacao: sem data; CTA "Quero ser avisado(a)".
 * - data-confirmada: data/local publicados; CTA continua "Quero ser avisado(a)".
 * - inscricoes-abertas: CTA vira "Inscreva-se" e aponta para `interestUrl`.
 */
export type EditionStatus = 'em-preparacao' | 'data-confirmada' | 'inscricoes-abertas';

export interface NextEdition {
  year: number;
  /** Data por extenso, já traduzida. null → "Data a anunciar". */
  date: Localized | null;
  /** Local por extenso, já traduzido. null → "Local a anunciar". */
  venue: Localized | null;
  /**
   * Início com fuso (ex.: "2027-09-17T10:00:00-04:00"). A contagem regressiva
   * só aparece se existir E estiver no futuro — nunca conta para trás.
   */
  startsAt: string | null;
  status: EditionStatus;
  /**
   * Formulário de interesse/inscrição. TODO(comunicação): informar o link
   * quando existir. Enquanto null, o CTA abre um e-mail para EVENT_CONTACT_EMAIL.
   */
  interestUrl: string | null;
}

export const NEXT_EDITION: NextEdition = {
  year: 2027,
  date: null,
  venue: null,
  startsAt: null,
  status: 'em-preparacao',
  interestUrl: null,
};

/** true só quando há horário de início definido e ainda no futuro. */
export function hasUpcomingStart(edition: NextEdition, now: number = Date.now()): boolean {
  if (!edition.startsAt) return false;
  const start = new Date(edition.startsAt).getTime();
  return Number.isFinite(start) && start > now;
}

// ─────────────────────────────────────────────────────────────
// Acervo de edições realizadas
// ─────────────────────────────────────────────────────────────

export type EditionPath = '/2026' | '/2025';

export interface EditionNumbers {
  /** Sessões de conteúdo (exclui intervalos). */
  sessions: number | null;
  speakers: number | null;
  /** Público presente. Só com número oficial — nunca a capacidade prevista. */
  audience: number | null;
  photos: number | null;
}

export interface PastEdition {
  year: number;
  path: EditionPath;
  theme: Localized | null;
  /** Data por extenso, já traduzida. */
  date: Localized | null;
  /** Data ISO (YYYY-MM-DD), usada em metadados. */
  isoDate: string | null;
  venue: Localized | null;
  /** Contexto curto, ex.: "Semana da AGNU-81". */
  context: Localized | null;
  /** Uma frase de resumo da edição, no passado. */
  summary: Localized | null;
  numbers: EditionNumbers | null;
  hasSchedule: boolean;
  hasSpeakers: boolean;
  hasGallery: boolean;
  /** Vídeo memória no YouTube (trecho depois de "v="). null → seção oculta. */
  memoryVideo: { youtubeId: string; title: Localized } | null;
  coverImage: string | null;
}

/** Intervalos (almoço) não contam como sessão de conteúdo. */
const CONTENT_SESSIONS = SCHEDULE_DATA.filter((session) => session.type !== 'Almoço');

export const EDITION_2026: PastEdition = {
  year: 2026,
  path: '/2026',
  theme: { 'pt-BR': 'Rumo a 2030: O Tempo da Prova', 'en-US': 'Toward 2030: Time to Prove It' },
  date: { 'pt-BR': '18 de setembro de 2026', 'en-US': 'September 18, 2026' },
  isoDate: '2026-09-18',
  venue: { 'pt-BR': 'Sede da ONU, Nova York', 'en-US': 'UN Headquarters, New York' },
  context: { 'pt-BR': 'Semana da AGNU-81', 'en-US': 'UNGA-81 week' },
  summary: {
    'pt-BR':
      'Na semana da 81ª Assembleia Geral, lideranças empresariais, diplomatas e especialistas se reuniram na Sede da ONU, em Nova York, para apresentar evidências de transformação sustentável.',
    'en-US':
      'During the week of the 81st General Assembly, business leaders, diplomats and experts gathered at UN Headquarters in New York to present evidence of sustainable transformation.',
  },
  numbers: {
    sessions: CONTENT_SESSIONS.length,
    speakers: SPEAKERS_DATA.length,
    // Público do relatório pós-evento 2026 ("Público de 249 pessoas"). Confirmar que
    // é o público presente. O "300 lideranças" do material de patrocínio era a
    // capacidade prevista, não o público.
    audience: 249,
    photos: null, // TODO(comunicação): fotos oficiais da edição 2026 ainda não estão no repositório.
  },
  hasSchedule: false,
  hasSpeakers: true,
  hasGallery: false,
  memoryVideo: {
    youtubeId: 'fRp3MMGtVvo',
    title: { 'pt-BR': 'Vídeo memória · SDGs in Brazil 2026', 'en-US': 'Highlights video · SDGs in Brazil 2026' },
  },
  coverImage: null,
};

export const EDITION_2025: PastEdition = {
  year: 2025,
  path: '/2025',
  theme: null, // TODO(comunicação): tema oficial da edição 2025.
  date: null, // TODO(comunicação): data da edição 2025.
  isoDate: null,
  // As fotos oficiais da galeria 2025 são legendadas como Sede da ONU, Nova York.
  venue: { 'pt-BR': 'Sede da ONU, Nova York', 'en-US': 'UN Headquarters, New York' },
  context: null, // TODO(comunicação): confirmar a semana da AGNU-80.
  summary: {
    'pt-BR': 'Registros oficiais da edição 2025 do SDGs in Brazil na Sede das Nações Unidas, em Nova York.',
    'en-US': 'Official photographs from the 2025 edition of SDGs in Brazil at United Nations Headquarters in New York.',
  },
  numbers: {
    sessions: null,
    speakers: null,
    audience: null,
    photos: GALLERY_2025_PHOTOS.length || null,
  },
  hasSchedule: false,
  hasSpeakers: false,
  hasGallery: true,
  memoryVideo: null,
  coverImage: null,
};

/** Mais recente primeiro. */
export const EDITIONS: readonly PastEdition[] = [EDITION_2026, EDITION_2025];

export const LAST_EDITION: PastEdition = EDITIONS[0];
