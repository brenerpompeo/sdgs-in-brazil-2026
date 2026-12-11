import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../i18n/LanguageProvider';
import { useNextEdition } from '../hooks/useNextEdition';
import { Link } from '../router';
import { SectionHeader } from './ui/SectionHeader';

interface FaqEntry {
  id: string;
  q: string;
  a: string;
  link?: { label: string; to: string; external?: boolean };
}

/**
 * Perguntas perenes + próxima edição. As respostas sobre data e patrocínio
 * leem NEXT_EDITION/PARTNER_CONTACT, então não envelhecem quando a fase vira.
 */
export const Faq: React.FC = () => {
  const { t } = useI18n();
  const next = useNextEdition();
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>('what');
  const items = t.faq.items;

  const entries: FaqEntry[] = [
    { id: 'what', ...items.what },
    { id: 'organizer', ...items.organizer, link: { label: t.nav.pacto, to: '/#pacto-global' } },
    { id: 'when', q: t.faq.whenQ(next.year), a: t.faq.whenA(next.year, next.date, next.venue) },
    { id: 'who', ...items.who },
    { id: 'accreditation', ...items.accreditation },
    {
      id: 'sponsor',
      q: t.faq.sponsorQ,
      a: t.faq.sponsorA(next.partnerContact.name, next.year),
      link: { label: t.faq.links.sponsor, to: '/#seja-parceiro' },
    },
    { id: 'past', ...items.past, link: { label: t.faq.links.past, to: '/edicoes' } },
    // TODO(comunicação): trocar pelo contato de imprensa do evento quando houver.
    { id: 'press', ...items.press, link: { label: t.faq.links.press, to: 'https://www.pactoglobal.org.br', external: true } },
  ];

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-14 sm:py-20 bg-black text-white relative overflow-hidden border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} accent={t.faq.titleAccent} />

        <ul className="flex flex-col border-t border-b border-white/10">
          {entries.map((entry, idx) => {
            const isOpen = openId === entry.id;
            const buttonId = `${baseId}-${entry.id}-q`;
            const panelId = `${baseId}-${entry.id}-a`;

            return (
              <li key={entry.id} className="border-b border-white/10 last:border-b-0">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    onClick={() => setOpenId(isOpen ? null : entry.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full min-h-[64px] py-5 px-2 sm:px-6 flex items-center justify-between text-left gap-4 font-extrabold text-base sm:text-lg text-white hover:bg-white/[0.03] transition-colors rounded-lg"
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-xs font-mono text-white/60" aria-hidden="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-snug">{entry.q}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-xl font-mono transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-45 text-white' : 'text-white/60'}`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 sm:px-6 pb-6 pl-10 sm:pl-14 text-sm text-white/80 font-light leading-relaxed">
                        <p>{entry.a}</p>
                        {entry.link &&
                          (entry.link.external ? (
                            <a
                              href={entry.link.to}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 min-h-[44px] inline-flex items-center text-xs font-mono font-bold text-[#00A3E0] hover:text-white hover:underline uppercase tracking-wider"
                            >
                              {entry.link.label}
                            </a>
                          ) : (
                            <Link
                              to={entry.link.to}
                              className="mt-3 min-h-[44px] inline-flex items-center text-xs font-mono font-bold text-[#00A3E0] hover:text-white hover:underline uppercase tracking-wider"
                            >
                              {entry.link.label}
                            </Link>
                          ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
