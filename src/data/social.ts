/**
 * Perfis oficiais exibidos na seção "Redes sociais" da home.
 *
 * TODO(comunicação): informar as URLs oficiais. O código só cita os handles
 * "@pactoglobalonubr" e "@globalcompact", sem a rede/URL correspondente — por
 * isso nenhuma URL foi deduzida. Enquanto a lista estiver vazia, a seção e o
 * item de menu ficam ocultos.
 *
 * Exemplo de item:
 * { network: 'LinkedIn', handle: 'Pacto Global da ONU – Rede Brasil', href: 'https://...' }
 */
export interface SocialLink {
  network: string;
  handle: string;
  href: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [];
