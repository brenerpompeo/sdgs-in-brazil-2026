import React from 'react';
import { Play } from 'lucide-react';
import { useI18n } from '../i18n/LanguageProvider';
import type { PastEdition } from '../data/editions';

/**
 * Vídeo memória da edição. Sem ID cadastrado, o espaço fica reservado com um
 * cartão "em produção" — nunca um vídeo inventado. Basta preencher
 * `memoryVideo` em data/editions.ts para o player aparecer.
 */
export const MemoryVideo: React.FC<{ video: PastEdition['memoryVideo'] }> = ({ video }) => {
  const { t, pick } = useI18n();

  return (
    <figure className="mb-12">
      <figcaption className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-white/60 mb-3">
        {t.lastEdition.videoTitle}
      </figcaption>
      <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black">
        {video ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={pick(video.title)}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center bg-gradient-to-br from-[#00A3E0]/25 via-black to-[#FFD700]/15">
            <span className="w-16 h-16 rounded-full border border-white/30 bg-white/10 flex items-center justify-center">
              <Play className="w-6 h-6 text-white" aria-hidden="true" />
            </span>
            <p className="text-xl sm:text-2xl font-extrabold text-white">{t.lastEdition.videoPending}</p>
            <p className="text-sm text-white/70 max-w-md">{t.lastEdition.videoPendingText}</p>
          </div>
        )}
      </div>
    </figure>
  );
};
