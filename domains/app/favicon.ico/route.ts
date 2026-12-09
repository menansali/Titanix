import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { headers } from 'next/headers';
import { SITES, siteByHost } from '@/lib/sites';

// Browsers and crawlers ask for /favicon.ico before reading <link rel="icon">; serve the domain's SVG.
export async function GET() {
  const site = siteByHost((await headers()).get('host')) ?? SITES[0];
  const svg = await readFile(join(process.cwd(), 'public/icons', `${site.key}.svg`));
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' } });
}
