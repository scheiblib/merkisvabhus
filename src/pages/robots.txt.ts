import type { APIRoute } from 'astro';
import { demo } from '../utils/url';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`, site);
  // A GitHub Pages demót nem indexeltetjük, hogy ne versenyezzen az éles domainnel.
  const body = `User-agent: *\n${demo ? 'Disallow: /' : 'Allow: /'}\n\nSitemap: ${sitemap.href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
