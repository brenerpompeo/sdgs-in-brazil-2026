import { useI18n } from '../i18n/LanguageProvider';
import {
  EVENT_CONTACT_EMAIL,
  NEXT_EDITION,
  PARTNER_CONTACT,
  hasUpcomingStart,
} from '../data/editions';

/**
 * Tudo o que a UI precisa saber sobre a próxima edição, já traduzido.
 * Hero, Header, FAQ, acervo e blocos de conversão leem daqui — nenhum deles
 * deve montar rótulo de fase, data ou link de interesse por conta própria.
 */
export function useNextEdition() {
  const { t, pick } = useI18n();
  const edition = NEXT_EDITION;

  const date = edition.date ? pick(edition.date) : null;
  const venue = edition.venue ? pick(edition.venue) : null;

  const isRegistrationOpen = edition.status === 'inscricoes-abertas';
  const hasForm = edition.interestUrl !== null;

  const interestHref = hasForm
    ? (edition.interestUrl as string)
    : `mailto:${EVENT_CONTACT_EMAIL}?subject=${encodeURIComponent(t.phase.notifySubject(edition.year))}`;

  const partnerHref = `mailto:${PARTNER_CONTACT.email}?subject=${encodeURIComponent(
    t.partner.mailSubject(edition.year),
  )}`;

  return {
    year: edition.year,
    status: edition.status,
    statusLabel: t.phase.status[edition.status],
    date,
    venue,
    dateLabel: date ?? t.phase.dateTba,
    venueLabel: venue ?? t.phase.venueTba,
    /** Ex.: "Próxima edição · 2027 · Data a anunciar". */
    badge: [t.phase.nextEdition, String(edition.year), date ?? t.phase.dateTba, venue].filter(Boolean).join(' · '),
    ctaLabel: isRegistrationOpen && hasForm ? t.phase.register : t.phase.notify,
    interestHref,
    /** Link externo (formulário) abre em nova aba; mailto, não. */
    isExternalForm: hasForm,
    partnerHref,
    partnerContact: PARTNER_CONTACT,
    startsAt: edition.startsAt,
    showCountdown: hasUpcomingStart(edition),
  };
}
