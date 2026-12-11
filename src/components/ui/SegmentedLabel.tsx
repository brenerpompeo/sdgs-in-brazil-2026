/**
 * Rótulo do tipo "Próxima edição · 2027 · Data a anunciar".
 * Cada trecho fica inteiro; quando falta espaço a quebra cai entre os trechos,
 * e o separador fica preso ao trecho anterior (nunca abre uma linha).
 */
export function SegmentedLabel({ text, separator = ' · ' }: { text: string; separator?: string }) {
  const parts = text.split(separator).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => (
        <span key={`${part}-${i}`} className="whitespace-nowrap">
          {part}
          {i < parts.length - 1 && (
            <span aria-hidden="true" className="text-white/40">
              {' ·'}
            </span>
          )}
        </span>
      ))}
    </>
  );
}
