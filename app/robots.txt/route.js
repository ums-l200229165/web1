import { NextResponse } from 'next/server';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://rezzafahlevi.my.id';

export function GET(request) {
  const host = request.headers.get('host') || SITE_URL.replace(/^https?:\/\//, 'rezzafahlevi.my.id');
  const protocol = request.headers.get('x-forwarded-proto') || 'https';
  const baseUrl = `${protocol}://${host}`;

  const robots = `User-agent: *
Allow: /
Sitemap: ${SITE_URL}/sitemap.xml
Host: ${SITE_URL}
`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
