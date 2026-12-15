import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { MARK, HEAD_GREY_DARK } from '@/components/Logo';
import { PROJECTS, SITES } from '@/lib/data';
import { OG_SIZE } from '../_og/render';

/*
 * Share card for titanix.dev (the link hub): the hub's own wallpaper, a
 * desktop window with the websites we built and a dock of our App Store
 * apps, so a link pasted in a chat or bio previews like the page it opens.
 */

export const alt = 'Titanix Studio: our apps, the websites we built, and how to reach us.';
export const size = OG_SIZE;
export const contentType = 'image/png';

const og = join(process.cwd(), 'app/_og');
const pub = (p: string) => join(process.cwd(), 'public', p);
const dataUrl = async (p: string) =>
  `data:image/${p.endsWith('.png') ? 'png' : 'jpeg'};base64,${(await readFile(pub(p))).toString('base64')}`;

const Mark = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d={MARK.body} fill="#FFFFFF" />
    <path d={MARK.heads} fill={HEAD_GREY_DARK} />
  </svg>
);

export default async function OpengraphImage() {
  const appIcons = PROJECTS.filter((p) => p.icon && p.url?.includes('apps.apple.com')).map((p) => p.icon!);
  const [medium, regular, shots, icons] = await Promise.all([
    readFile(join(og, 'InterTight-Medium.woff')),
    readFile(join(og, 'Inter-Regular.woff')),
    Promise.all(['/sites/skeniraj.jpg', ...SITES.filter((s) => s.url).map((s) => s.shot)].slice(0, 4).map(dataUrl)),
    Promise.all(appIcons.map(dataUrl)),
  ]);

  const dockWidth = icons.length * 74 + (icons.length - 1) * 14 + 28;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          color: '#fff',
          fontFamily: 'Inter',
          backgroundColor: '#161513',
          backgroundImage:
            'radial-gradient(circle at 15% 10%, rgba(255,255,255,.13), transparent 50%), radial-gradient(circle at 90% 30%, rgba(232,226,214,.07), transparent 45%), radial-gradient(circle at 50% 115%, rgba(120,112,98,.3), transparent 55%)',
        }}
      >
        {/* Menu bar */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: 34,
            display: 'flex',
            alignItems: 'center',
            padding: '0 22px',
            backgroundColor: 'rgba(0,0,0,.22)',
            fontSize: 15,
          }}
        >
          <Mark size={18} />
          <span style={{ marginLeft: 14, fontFamily: 'Inter Tight' }}>Titanix Studio</span>
          <span style={{ marginLeft: 20, opacity: 0.85 }}>Apps</span>
          <span style={{ marginLeft: 18, opacity: 0.85 }}>Websites</span>
          <span style={{ marginLeft: 18, opacity: 0.85 }}>Book a call</span>
          <span style={{ marginLeft: 'auto', opacity: 0.8 }}>Skopje</span>
        </div>

        {/* Left: who and what */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: 600,
            height: '100%',
            padding: '84px 0 48px 60px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Mark size={44} />
            <span style={{ marginLeft: 14, fontFamily: 'Inter Tight', fontSize: 30, letterSpacing: -0.6 }}>
              Titanix<span style={{ marginLeft: 8, color: 'rgba(255,255,255,.6)' }}>Studio</span>
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontFamily: 'Inter Tight', fontSize: 70, lineHeight: 0.98, letterSpacing: -3.1, paddingRight: 20 }}>
              Apps and websites, built by two people.
            </div>
            <div style={{ marginTop: 22, fontSize: 25, lineHeight: 1.35, color: 'rgba(255,255,255,.72)', paddingRight: 30 }}>
              Our apps, the websites we built, and how to reach us.
            </div>
          </div>
          <span style={{ fontSize: 21, color: 'rgba(255,255,255,.7)' }}>titanix.dev</span>
        </div>

        {/* Right: a desktop window with the websites */}
        <div
          style={{
            position: 'absolute',
            left: 640,
            top: 70,
            width: 510,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 16,
            backgroundColor: '#F2F2EF',
            boxShadow: '0 30px 70px -15px rgba(0,0,0,.6)',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', height: 42, padding: '0 16px', borderBottom: '1px solid rgba(0,0,0,.1)' }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#FF5F57', marginRight: 8 }} />
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#FEBC2E', marginRight: 8 }} />
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#28C840' }} />
            <span style={{ marginLeft: 16, fontSize: 15, color: '#0E0E0D', fontFamily: 'Inter Tight' }}>Websites</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', padding: '20px 22px 8px 22px', justifyContent: 'space-between' }}>
            {shots.map((src, i) => (
              <img
                key={i}
                src={src}
                width={222}
                height={139}
                alt=""
                style={{ borderRadius: 9, objectFit: 'cover', objectPosition: 'top', marginBottom: 14, boxShadow: '0 1px 3px rgba(0,0,0,.18)' }}
              />
            ))}
          </div>
        </div>

        {/* Dock with the App Store apps */}
        <div
          style={{
            position: 'absolute',
            left: 895 - dockWidth / 2,
            top: 492,
            display: 'flex',
            padding: 14,
            borderRadius: 26,
            backgroundColor: 'rgba(255,255,255,.16)',
            border: '1px solid rgba(255,255,255,.22)',
          }}
        >
          {icons.map((src, i) => (
            <img key={i} src={src} width={74} height={74} alt="" style={{ borderRadius: 17, marginLeft: i ? 14 : 0 }} />
          ))}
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
