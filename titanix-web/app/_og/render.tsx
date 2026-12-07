import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { MARK_SHAPES } from '@/components/Logo';

/*
 * Shared social-share card: a still of the liquid field (liquid.jpg, rendered
 * from components/motion/liquid.ts at 1200×630), light Archivo type in
 * sentence case, optional app icon. Monochrome; yellow only in the logo mark.
 * Fonts are static WOFF instances because Satori can't read variable fonts.
 */

export const OG_SIZE = { width: 1200, height: 630 };

const dir = join(process.cwd(), 'app/_og');
const file = (name: string) => readFile(join(dir, name));
const dataUrl = async (path: string, mime: string) => `data:${mime};base64,${(await readFile(path)).toString('base64')}`;

interface Card {
  kicker: string;
  title: string;
  subtitle?: string;
  /** Path under /public, e.g. /apps/lovly.png */
  icon?: string;
}

export async function renderCard({ kicker, title, subtitle, icon }: Card) {
  const [light, regular, field, iconUrl] = await Promise.all([
    file('Archivo-Light.woff'),
    file('Archivo-Regular.woff'),
    dataUrl(join(dir, 'liquid.jpg'), 'image/jpeg'),
    icon ? dataUrl(join(process.cwd(), 'public', icon), 'image/png') : Promise.resolve(null),
  ]);

  const size = title.length > 26 ? 72 : title.length > 14 ? 88 : 112;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          backgroundColor: '#0B0B0A',
          backgroundImage: `url(${field})`,
          backgroundSize: '1200px 630px',
          color: '#F2F1EC',
          fontFamily: 'Archivo',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width={44} height={44} viewBox="0 0 100 100" fill="none">
              {MARK_SHAPES.map((s, i) => (
                <polygon key={i} points={s.points} fill={s.fill} />
              ))}
            </svg>
            <span style={{ fontSize: 32, letterSpacing: -0.8 }}>
              Titanix<span style={{ color: 'rgba(242,241,236,0.62)', marginLeft: 9 }}>Studio</span>
            </span>
          </div>
          <span style={{ fontSize: 24, color: 'rgba(242,241,236,0.62)' }}>
            {kicker}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {iconUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={iconUrl} width={112} height={112} style={{ borderRadius: 26, marginBottom: 36 }} alt="" />
          )}
          <div
            style={{
              display: 'flex',
              fontWeight: 300,
              fontSize: size,
              lineHeight: 1.02,
              letterSpacing: size * -0.04,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ marginTop: 28, fontSize: 30, fontWeight: 300, color: 'rgba(242,241,236,0.62)', maxWidth: 860, lineHeight: 1.32, letterSpacing: -0.4 }}>{subtitle}</div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: 'rgba(242,241,236,0.45)' }}>
          <span>titanix.dev</span>
          <span>iOS product studio</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Archivo', data: light, weight: 300, style: 'normal' },
        { name: 'Archivo', data: regular, weight: 400, style: 'normal' },
      ],
    },
  );
}
