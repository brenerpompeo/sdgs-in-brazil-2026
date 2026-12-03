import { useEffect } from 'react';
import { useI18n } from './i18n/LanguageProvider';
import { SITE_URL } from './data/editions';
import type { RoutePath } from './router';

type RouteKey = 'home' | 'editions' | 'e2026' | 'e2025';

const ROUTE_KEYS: Record<RoutePath, RouteKey> = {
  '/': 'home',
  '/edicoes': 'editions',
  '/2026': 'e2026',
  '/2025': 'e2025',
};

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = href;
}

/**
 * Título, descrição, canonical e Open Graph por rota e idioma. O index.html
 * traz os valores da home em PT-BR para robôs que não executam JavaScript.
 */
export function useRouteMeta(path: RoutePath): void {
  const { t, locale } = useI18n();

  useEffect(() => {
    const meta = t.meta.routes[ROUTE_KEYS[path]];
    const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertCanonical(url);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:locale', locale === 'pt-BR' ? 'pt_BR' : 'en_US');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
  }, [path, t, locale]);
}
