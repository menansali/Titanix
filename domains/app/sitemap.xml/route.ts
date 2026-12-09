import { headers } from 'next/headers';
import { siteByHost } from '@/lib/sites';

// One page per domain, so the sitemap is one URL.
export async function GET() {
  const site = siteByHost((await headers()).get('host'));
  if (!site) return new Response('Not found', { status: 404 });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://${site.domain}/</loc></url>
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
