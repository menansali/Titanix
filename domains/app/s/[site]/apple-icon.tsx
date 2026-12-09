import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SITES, siteByKey } from '@/lib/sites';

// Home-screen icon: the domain's glyph tile as a 180px PNG.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return SITES.map((s) => ({ site: s.key }));
}

export default async function AppleIcon({ params }: { params: Promise<{ site: string }> }) {
  const site = siteByKey((await params).site) ?? SITES[0];
  // iOS rounds the corners itself, so drop the SVG's own radius.
  const svg = (await readFile(join(process.cwd(), 'public/icons', `${site.key}.svg`), 'utf8')).replace(/ rx="\d+"/, '');
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`} width={180} height={180} alt="" />,
    size,
  );
}
