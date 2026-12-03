import React from 'react';
import { useI18n } from '../i18n/LanguageProvider';
import { PT_ART, resolveArt } from '../i18n/art';

interface EditionPartnersProps {
  /** Rótulo (deve citar o ano da edição) acima do lockup. */
  label: string;
  /**
   * A arte de data (data_horizontal) tem "18/09" embutido: só faz sentido na
   * página da edição 2026, nunca na home.
   */
  showDateArt?: boolean;
}

/** Lockup de realização/patrocínio/apoio de uma edição, sempre rotulado com o ano. */
export const EditionPartners: React.FC<EditionPartnersProps> = ({ label, showDateArt = false }) => {
  const { t } = useI18n();

  return (
    <figure className="p-6 sm:p-10 rounded-3xl border border-white/15 bg-white/[0.02] flex flex-col items-center gap-6">
      <figcaption className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-white/60 text-center">
        {label}
      </figcaption>
      {showDateArt && (
        <img
          src={resolveArt(t.common.dateImage, PT_ART.dateImage)}
          alt={t.edition.dateAlt}
          className="w-full max-w-[560px] h-auto object-contain"
          loading="lazy"
          decoding="async"
        />
      )}
      <img
        src={resolveArt(t.common.brandsImage, PT_ART.brandsImage)}
        alt={t.common.brandsAlt}
        className="w-full max-w-4xl h-auto object-contain mix-blend-screen"
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
};
