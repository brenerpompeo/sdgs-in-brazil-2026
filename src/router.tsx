import React, { useSyncExternalStore } from 'react';

/**
 * Roteamento mínimo, sem dependência: History API (pushState/popstate) +
 * rolagem para o topo ou para a âncora depois que a nova rota renderiza.
 *
 * O site usa rolagem nativa (SmoothScroll só faz ScrollTrigger.refresh), então
 * scrollIntoView/scrollTo funcionam sem integração extra. Se o Lenis voltar a
 * ser ligado, troque `scrollToTarget` por `lenis.scrollTo`.
 */

import { EDITIONS } from './data/editions';

export type RoutePath = string;

const KNOWN_ROUTES: readonly string[] = ['/', '/edicoes'];

/**
 * Âncoras da antiga landing page (pré-evento 2026) que já circularam em
 * e-mails e redes. Ao chegar na home com uma delas, leva à seção equivalente.
 */
const LEGACY_HOME_ANCHORS: Record<string, string> = {
  sobre: '/2026#sobre',
  palestrantes: '/2026#palestrantes',
  local: '/2026#local',
  galeria: '/#galeria-2025',
  patrocinio: '/#seja-parceiro',
  'liderancas-anteriores': '/2025#liderancas-anteriores',
};

/** Altura do header fixo + respiro, usada no deslocamento das âncoras. */
const HEADER_OFFSET = 88;
const MAX_SCROLL_ATTEMPTS = 40;

function normalizePathname(pathname: string): string {
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return trimmed.toLowerCase() || '/';
}

export function resolveRoute(pathname: string): RoutePath {
  const normalized = normalizePathname(pathname);
  const isEdition = EDITIONS.some((edition) => edition.path === normalized);
  return KNOWN_ROUTES.includes(normalized) || isEdition ? normalized : '/';
}

/**
 * Corrige a URL antes do primeiro render: barra final, rota desconhecida (vira
 * home) e âncoras antigas. Usa replaceState para não poluir o histórico.
 */
export function bootstrapLocation(): void {
  if (typeof window === 'undefined') return;
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

  const { pathname, search, hash } = window.location;
  let target = resolveRoute(pathname) + search + hash;

  const legacy = LEGACY_HOME_ANCHORS[hash.slice(1)];
  if (resolveRoute(pathname) === '/' && legacy) {
    const url = new URL(legacy, window.location.origin);
    target = url.pathname + search + url.hash;
  }

  if (target !== pathname + search + hash) {
    window.history.replaceState(null, '', target);
  }
}

// ─────────────────────────────────────────────────────────────
// Store da localização
// ─────────────────────────────────────────────────────────────

const listeners = new Set<() => void>();

function notify(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): string {
  return window.location.pathname;
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    notify();
    scheduleScroll(window.location.hash, false);
  });
}

export function usePath(): RoutePath {
  const pathname = useSyncExternalStore(subscribe, getSnapshot, () => '/');
  return resolveRoute(pathname);
}

// ─────────────────────────────────────────────────────────────
// Rolagem
// ─────────────────────────────────────────────────────────────

function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function scrollToTarget(element: HTMLElement, smooth: boolean): void {
  const top = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top: Math.max(0, top), behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'instant' });
}

/**
 * Espera a rota renderizar (rAF) e rola até a âncora; sem âncora, volta ao topo.
 * Seções podem montar com atraso, então tenta por alguns frames.
 */
export function scheduleScroll(hash: string, smooth: boolean): void {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  let attempts = 0;
  const tryScroll = () => {
    const element = document.getElementById(id);
    if (element) {
      scrollToTarget(element, smooth);
      return;
    }
    if (++attempts < MAX_SCROLL_ATTEMPTS) requestAnimationFrame(tryScroll);
  };
  requestAnimationFrame(tryScroll);
}

// ─────────────────────────────────────────────────────────────
// Navegação
// ─────────────────────────────────────────────────────────────

export function navigate(to: string, options: { replace?: boolean } = {}): void {
  const url = new URL(to, window.location.href);
  if (url.origin !== window.location.origin) {
    window.location.assign(url.href);
    return;
  }

  const route = resolveRoute(url.pathname);
  const samePage = route === resolveRoute(window.location.pathname);
  const target = route + url.search + url.hash;

  if (options.replace) window.history.replaceState(null, '', target);
  else window.history.pushState(null, '', target);

  notify();
  scheduleScroll(url.hash, samePage);
}

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string };

function isModifiedClick(event: React.MouseEvent<HTMLAnchorElement>): boolean {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

/** <a> com href real (funciona sem JS e com "abrir em nova aba"). */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, onClick, target, children, ...rest },
  ref,
) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || isModifiedClick(event) || target === '_blank') return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a ref={ref} href={to} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
});
