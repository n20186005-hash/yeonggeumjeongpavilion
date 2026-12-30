import type { APIRoute } from 'astro';
import { places } from '../data/nearby';
import { buildAlternates, languagesList } from '../i18n/ui';

export const GET: APIRoute = () => {
  const paths = ['', 'privacy-policy', 'terms-of-service', 'cookie-settings', 'nearby', 'sokcho-travel-map',
    ...places.map(({ slug }) => `nearby/${slug}`)];
  const entries = paths.flatMap((path) => {
    const alternates = buildAlternates(path);
    const links = [...languagesList, 'x-default'].map((lang) =>
      `<xhtml:link rel="alternate" hreflang="${lang}" href="${alternates[lang === 'x-default' ? 'xDefault' : lang]}"/>`
    ).join('');
    return languagesList.map((lang) => `<url><loc>${alternates[lang]}</loc>${links}</url>`);
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=UTF-8' },
  });
};
