import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { GLYPHS } from '@/components/Glyph';
import { BRAND_YELLOW, MARK_SHAPES } from '@/components/Mark';
import { SITES, siteByKey } from '@/lib/sites';

/* Share card per domain: the page's wallpaper, the wordmark and the line. */

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Наскоро · Coming soon';

export function generateStaticParams() {
  return SITES.map((s) => ({ site: s.key }));
}

// Full Inter / Inter Tight WOFFs (latin + cyrillic); Satori needs static fonts.
const font = (f: string) => readFile(join(process.cwd(), 'app/_og', f));

export default async function Image({ params }: { params: Promise<{ site: string }> }) {
  const site = siteByKey((await params).site) ?? SITES[0];
  const [display, text] = await Promise.all([font('InterTight-Medium.woff'), font('Inter-Regular.woff')]);
  const [a, b, c] = site.blobs;
  const name = site.domain.replace(/\.mk$/, '');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 72px',
          color: '#fff',
          fontFamily: 'Inter',
          backgroundColor: site.base,
          backgroundImage: [
            `radial-gradient(circle at 12% 18%, ${a}99 0%, transparent 45%)`,
            `radial-gradient(circle at 92% 30%, ${b}99 0%, transparent 45%)`,
            `radial-gradient(circle at 45% 100%, ${c}88 0%, transparent 50%)`,
          ].join(', '),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 22px 12px 16px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.18)',
              fontSize: 24,
            }}
          >
            <svg width={28} height={28} viewBox="0 0 100 100">
              {MARK_SHAPES.map((s, i) => (
                <polygon key={i} points={s.points} fill={s.yellow ? BRAND_YELLOW : '#fff'} />
              ))}
            </svg>
            <span style={{ color: 'rgba(255,255,255,0.65)' }}>Проект на</span>
            <span>Titanix Studio</span>
          </div>
          <div
            style={{
              display: 'flex',
              width: 96,
              height: 96,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 28,
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.18)',
            }}
          >
            <svg
              width={52}
              height={52}
              viewBox="0 0 24 24"
              fill="none"
              stroke={site.accent}
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {GLYPHS[site.key].map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Inter Tight',
              fontSize: 210,
              lineHeight: 0.9,
              letterSpacing: '-0.055em',
            }}
          >
            <span>{name}</span>
            <span style={{ color: site.accent }}>.mk</span>
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontFamily: 'Inter Tight', fontSize: 46, letterSpacing: '-0.02em' }}>
            {site.line}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 22, fontSize: 26, color: 'rgba(255,255,255,0.72)' }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: site.accent }} />
            <span>Наскоро · Coming soon</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Inter Tight', data: display, weight: 500, style: 'normal' },
        { name: 'Inter', data: text, weight: 400, style: 'normal' },
      ],
    },
  );
}
