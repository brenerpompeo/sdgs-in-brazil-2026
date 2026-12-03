/**
 * Fotos oficiais da EDIÇÃO 2025, descobertas em tempo de build a partir de
 * /public/assets/sdgs_2025/. Ficam aqui (e não no componente) para que o acervo
 * possa contar as fotos sem montar a galeria.
 *
 * Nunca coloque fotos de outra edição nesta pasta: tudo o que estiver nela é
 * exibido com o rótulo "Edição 2025".
 */
const globImages = (import.meta as any).glob('/public/assets/sdgs_2025/*.{jpg,jpeg,png,webp,JPG,JPEG}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export interface GalleryPhoto {
  id: number;
  src: string;
}

function toRelative(url: string): string {
  return url.startsWith('/') ? `.${url}` : url;
}

function buildPhotos(): GalleryPhoto[] {
  const sorted = Object.keys(globImages).sort((a, b) => {
    const nA = parseInt(a.replace(/\D/g, ''), 10) || 0;
    const nB = parseInt(b.replace(/\D/g, ''), 10) || 0;
    return nA - nB;
  });

  const raw = sorted.map((path, idx) => ({
    id: idx + 1,
    src: toRelative(globImages[path] || path.replace('/public', '')),
  }));

  // Intercala em 5 grupos para alternar planos abertos, close-ups, painéis e plateia.
  const buckets = 5;
  const size = Math.ceil(raw.length / buckets);
  const interleaved: GalleryPhoto[] = [];
  for (let i = 0; i < size; i++) {
    for (let b = 0; b < buckets; b++) {
      const item = raw[b * size + i];
      if (item) interleaved.push(item);
    }
  }
  return interleaved;
}

export const GALLERY_2025_PHOTOS: readonly GalleryPhoto[] = buildPhotos();
