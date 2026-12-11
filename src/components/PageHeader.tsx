import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import { Link } from '../router';
import { SegmentedLabel } from './ui/SegmentedLabel';

export interface Crumb {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  crumbs: Crumb[];
  /** Faixa de status, ex.: "Edição realizada · 18 de setembro de 2026 · Sede da ONU". */
  status: string;
  title: string;
  accent?: string | null;
  subtitle?: string | null;
  /** Atalhos para as seções da página. */
  jumps?: { label: string; href: string }[];
  children?: React.ReactNode;
}

/**
 * Abertura das páginas internas (/edicoes, /2026, /2025): breadcrumb, faixa
 * de status e o único H1 da rota.
 */
export const PageHeader: React.FC<PageHeaderProps> = ({ crumbs, status, title, accent, subtitle, jumps, children }) => {
  const { t } = useI18n();

  return (
    <header className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 bg-black text-white overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] max-w-full h-[600px] bg-[#00A3E0]/10 blur-[200px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <nav aria-label={t.pageHeader.breadcrumbLabel} className="mb-8">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono font-bold uppercase tracking-widest text-white/60">
            {crumbs.map((crumb, i) => {
              const isLast = i === crumbs.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-2">
                  {crumb.to && !isLast ? (
                    <Link to={crumb.to} className="min-h-[44px] inline-flex items-center hover:text-white transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current={isLast ? 'page' : undefined} className={isLast ? 'text-white' : undefined}>
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && <span aria-hidden="true">›</span>}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2 mb-6 rounded-2xl sm:rounded-full border border-white/15 bg-white/[0.04] font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-white/85">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41]" aria-hidden="true" />
          <SegmentedLabel text={status} />
        </p>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-5 max-w-5xl">
          {title}
          {accent && <span className="block text-white/80 font-light text-2xl sm:text-4xl md:text-5xl mt-3">{accent}</span>}
        </h1>

        {subtitle && <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">{subtitle}</p>}

        {children}

        {jumps && jumps.length > 0 && (
          <nav aria-label={t.pageHeader.onThisPage} className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {jumps.map((jump) => (
                <li key={jump.href}>
                  <Link
                    to={jump.href}
                    className="min-h-[44px] whitespace-nowrap inline-flex items-center px-4 rounded-full border border-white/15 text-[11px] font-mono font-bold tracking-widest uppercase text-white/85 hover:bg-white hover:text-black hover:border-white transition-colors"
                  >
                    {jump.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};
