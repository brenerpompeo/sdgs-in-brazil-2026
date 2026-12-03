import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  /** id do H2, usado pelo aria-labelledby da <section>. */
  id: string;
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

/**
 * Cabeçalho editorial padrão das seções: rótulo mono em caixa alta, H2 em
 * Outfit extrabold e linha de apoio em peso leve — o mesmo desenho de
 * Schedule, Speakers e Sponsors.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  id,
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'center',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-4xl mb-10 ${alignment}`}>
      <span className="text-[11px] font-bold text-[#00A3E0] tracking-[0.3em] uppercase block mb-3 font-mono">
        {eyebrow}
      </span>
      <h2 id={id} className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
        {title}
        {accent && (
          <>
            <br />
            <span className="text-white/80 font-light">{accent}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className={`text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed font-light ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};
