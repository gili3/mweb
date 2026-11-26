import type { APIRoute } from 'astro';

const pages = ['', 'privacy-policy.html', 'terms.html', 'partner-privacy-policy.html', 'partner-terms.html', 'delete-account.html'];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const origin = site?.origin ?? '';
  const urls = pages.map((p) => `<url><loc>${origin}${base}/${p}</loc></url>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
