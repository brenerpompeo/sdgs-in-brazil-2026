import React from 'react';
import { useNextEdition } from '../../hooks/useNextEdition';

/** CTA branco sólido — ação principal da tela. */
export const BTN_PRIMARY =
  'min-h-[52px] px-8 py-4 bg-white text-black font-extrabold text-xs sm:text-sm tracking-wider uppercase rounded-xl shadow-2xl hover:bg-gray-100 active:scale-[0.98] flex items-center justify-center transition-[background-color,transform] duration-200 text-center font-mono';

/** CTA translúcido com borda — ação secundária. */
export const BTN_SECONDARY =
  'min-h-[52px] px-8 py-4 bg-white/10 text-white font-bold text-xs sm:text-sm tracking-wider uppercase rounded-xl border border-white/20 hover:border-white/40 hover:bg-white/15 active:scale-[0.98] flex items-center justify-center transition-[background-color,border-color,transform] duration-200 text-center font-mono';

interface InterestLinkProps {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

/**
 * Link de interesse da fase atual. Formulário externo abre em nova aba;
 * enquanto ele não existir, abre um e-mail pronto (mailto).
 */
export const InterestLink: React.FC<InterestLinkProps> = ({ className = BTN_PRIMARY, children, onClick }) => {
  const next = useNextEdition();

  return (
    <a
      href={next.interestHref}
      className={className}
      onClick={onClick}
      {...(next.isExternalForm ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children ?? next.ctaLabel}
    </a>
  );
};
