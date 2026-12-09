import { headers } from 'next/headers';
import { siteByHost } from '@/lib/sites';

// Per-domain robots.txt, so each site points to its own sitemap.
export async function GET() {
  const site = siteByHost((await headers()).get('host'));
  const lines = ['User-Agent: *', 'Allow: /'];
  if (site) lines.push('', `Sitemap: https://${site.domain}/sitemap.xml`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
