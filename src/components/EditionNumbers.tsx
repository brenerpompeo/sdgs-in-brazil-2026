import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import type { EditionNumbers as Numbers } from '../data/editions';

const ORDER: (keyof Numbers)[] = ['audience', 'sessions', 'speakers', 'photos'];
const COLORS = ['#00A3E0', '#FFD700', '#FFFFFF', '#00FF41'];

/** Colunas que não deixam célula vazia: 3 itens ficam em linha no desktop, sem coluna fantasma. */
function gridClass(count: number): string {
  if (count === 3) return 'grid-cols-1 sm:grid-cols-3';
  if (count > 2) return 'grid-cols-2 md:grid-cols-4';
  return 'grid-cols-2';
}

/**
 * Big numbers de uma edição. Só aparecem os campos preenchidos no config —
 * sem número oficial, o item some (e, sem nenhum, o bloco inteiro some).
 */
export const EditionNumbers: React.FC<{ numbers: Numbers | null }> = ({ numbers }) => {
  const { t, locale } = useI18n();
  if (!numbers) return null;

  const items = ORDER.filter((key) => typeof numbers[key] === 'number' && (numbers[key] as number) > 0);
  if (items.length === 0) return null;

  const format = new Intl.NumberFormat(locale);

  return (
    <dl className={`grid ${gridClass(items.length)} gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden`}>
      {items.map((key, i) => (
        <div key={key} className="bg-black p-6 sm:p-8 text-center flex flex-col-reverse items-center justify-center gap-2">
          <dt className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">{t.lastEdition.numbers[key]}</dt>
          <dd className="text-4xl sm:text-6xl font-extrabold font-mono tracking-tight tabular-nums" style={{ color: COLORS[i % COLORS.length] }}>
            {format.format(numbers[key] as number)}
          </dd>
        </div>
      ))}
    </dl>
  );
};
