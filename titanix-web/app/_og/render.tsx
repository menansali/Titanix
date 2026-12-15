import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { MARK, WORD, HEAD_GREY } from '@/components/Logo';

/*
 * Shared social-share card in the Gallery style: light canvas, Inter Tight
 * headline, and real work on the right (two phone screens, or site captures
 * for the home card). A case study's card sits on a pale tint of the app's
 * colour. Fonts are static WOFFs because Satori can't read variable fonts.
 */

export const OG_SIZE = { width: 1200, height: 630 };

const INK = '#0E0E0D';
const MUTED = '#5E5E59';
const dir = join(process.cwd(), 'app/_og');
const pub = (p: string) => join(process.cwd(), 'public', p);
const dataUrl = async (path: string) =>
  `data:image/${path.endsWith('.png') ? 'png' : 'jpeg'};base64,${(await readFile(path)).toString('base64')}`;

interface Card {
  kicker: string;
  title: string;
  subtitle?: string;
  /** Paths under /public. */
  icon?: string;
  phones?: string[];
  sites?: string[];
  /** App colour; the card background becomes a pale tint of it. */
  accent?: string;
}

/** Mix a hex colour into the canvas, like `color-mix(... 22%, #F2F2EF)`. */
function pale(hex: string, amount = 0.22) {
  const n = parseInt(hex.slice(1), 16);
  const base = [242, 242, 239];
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v, i) => Math.round(base[i] + (v - base[i]) * amount));
  return `rgb(${c.join(',')})`;
}

export async function renderCard({ kicker, title, subtitle, icon, phones = [], sites = [], accent }: Card) {
  const [medium, regular, iconUrl, phoneUrls, siteUrls] = await Promise.all([
    readFile(join(dir, 'InterTight-Medium.woff')),
    readFile(join(dir, 'Inter-Regular.woff')),
    icon ? dataUrl(pub(icon)) : Promise.resolve(null),
    Promise.all(phones.slice(0, 2).map((p) => dataUrl(pub(p)))),
    Promise.all(sites.slice(0, 2).map((p) => dataUrl(pub(p)))),
  ]);

  const hasArt = phoneUrls.length > 0 || siteUrls.length > 0;
  const size = title.length > 30 ? 66 : title.length > 16 ? 80 : 104;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: accent ? pale(accent) : '#F2F2EF',
          color: INK,
          fontFamily: 'Inter',
        }}
      >
        {siteUrls.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            width={640}
            height={400}
            alt=""
            style={{
              position: 'absolute',
              left: i ? 760 : 660,
              top: i ? 330 : 70,
              borderRadius: 14,
              boxShadow: '0 30px 60px -20px rgba(14,14,13,.35)',
              transform: `rotate(${i ? 4 : -5}deg)`,
            }}
          />
        ))}
        {phoneUrls.map((src, i) => (
          <div
            key={src}
            style={{
              display: 'flex',
              position: 'absolute',
              left: siteUrls.length ? 820 + i * 150 : 730 + i * 190,
              top: siteUrls.length ? 190 + i * 40 : 70 + i * 60,
              width: 230,
              height: 498,
              padding: 7,
              borderRadius: 40,
              backgroundColor: '#000',
              boxShadow: '0 40px 70px -25px rgba(14,14,13,.5)',
              transform: `rotate(${i ? 6 : -4}deg)`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} width={216} height={484} alt="" style={{ borderRadius: 33, objectFit: 'cover', objectPosition: 'top' }} />
          </div>
        ))}

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: hasArt ? 640 : '100%',
            height: '100%',
            padding: '56px 0 52px 64px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <svg width={40} height={40} viewBox="0 0 64 64" fill="none">
              <path d={MARK.body} fill={INK} />
              <path d={MARK.heads} fill={HEAD_GREY} />
            </svg>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <svg width={(30 * WORD.width) / WORD.upm} height={(30 * WORD.height) / WORD.upm} viewBox={`0 0 ${WORD.width} ${WORD.height}`}>
                <path d={WORD.ink} fill={INK} />
                <path d={WORD.dots} fill={HEAD_GREY} />
              </svg>
              <span style={{ fontFamily: 'Inter Tight', fontSize: 30, letterSpacing: -0.6, color: MUTED, lineHeight: 1, marginBottom: -6 }}>Studio</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 22, color: MUTED, marginBottom: 22 }}>{kicker}</span>
            {iconUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={iconUrl} width={96} height={96} style={{ borderRadius: 22, marginBottom: 28 }} alt="" />
            )}
            <div
              style={{
                display: 'flex',
                fontFamily: 'Inter Tight',
                fontSize: size,
                lineHeight: 0.98,
                letterSpacing: size * -0.045,
                paddingRight: 24,
              }}
            >
              {title}
            </div>
            {subtitle && (
              <div style={{ marginTop: 24, fontSize: 26, color: MUTED, lineHeight: 1.35, letterSpacing: -0.3, paddingRight: 40 }}>{subtitle}</div>
            )}
          </div>

          <span style={{ fontSize: 20, color: MUTED }}>titanix.studio</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Inter Tight', data: medium, weight: 500, style: 'normal' },
        { name: 'Inter', data: regular, weight: 400, style: 'normal' },
      ],
    },
  );
}
