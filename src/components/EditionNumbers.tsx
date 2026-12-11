import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import type { EditionStat } from '../data/editions';

const COLORS = ['#00A3E0', '#FFD700', '#FFFFFF', '#00FF41'];

/** Colunas que não deixam célula vazia: 3 itens ficam em linha no desktop. */
function gridClass(count: number): string {
  if (count === 3) return 'grid-cols-1 sm:grid-cols-3';
  if (count > 2) return 'grid-cols-2 md:grid-cols-4';
  return 'grid-cols-2';
}

/** Grandes números de uma edição. Cada item vem do registro da edição, com rótulo PT/EN. */
export const EditionNumbers: React.FC<{ numbers: EditionStat[] | null }> = ({ numbers }) => {
  const { pick, locale } = useI18n();
  const items = (numbers ?? []).filter((item) => item.value > 0);
  if (items.length === 0) return null;

  const format = new Intl.NumberFormat(locale);

  return (
    <dl className={`grid ${gridClass(items.length)} gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden`}>
      {items.map((item, i) => (
        <div key={pick(item.label)} className="bg-black p-6 sm:p-8 text-center flex flex-col-reverse items-center justify-center gap-2">
          <dt className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">{pick(item.label)}</dt>
          <dd className="text-4xl sm:text-6xl font-extrabold font-mono tracking-tight tabular-nums" style={{ color: COLORS[i % COLORS.length] }}>
            {format.format(item.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
};
