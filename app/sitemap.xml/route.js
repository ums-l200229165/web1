import { NextResponse } from 'next/server';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://rezzafahlevi.my.id';
const routes = [
  '/',
  '/about',
  '/writing',
  '/projects',
  '/experience',
  '/journal',
  '/running',
  '/contact',
];

export function GET() {
  const urls = routes
    .map((route) => `  <url>\n    <loc>${SITE_URL}${route === '/' ? '' : route}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.7'}</priority>\n  </url>`)
    .join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
