import type { CSSProperties } from 'react';
import type { Site } from '@/lib/sites';

/*
 * The animated wallpaper: the titanix.dev hub's blurred colour blobs over a
 * dark base, drifting slowly, plus one quiet motif per domain. CSS only;
 * everything stops under prefers-reduced-motion (globals.css).
 */

// Small deterministic generator so server and client agree.
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

function Sprinkles({ colors }: { colors: string[] }) {
  return (
    <div className="motif sprinkles">
      {Array.from({ length: 34 }, (_, i) => (
        <span
          key={i}
          style={
            {
              left: `${(rand(i + 1) * 100).toFixed(2)}%`,
              background: colors[i % colors.length],
              '--r': `${Math.round(rand(i + 7) * 360)}deg`,
              '--d': `${(16 + rand(i + 3) * 18).toFixed(1)}s`,
              '--delay': `-${(rand(i + 11) * 30).toFixed(1)}s`,
              opacity: 0.35 + rand(i + 5) * 0.4,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function Grid() {
  return (
    <div className="motif plot">
      <div className="plot-floor" />
    </div>
  );
}

function Rings() {
  return (
    <div className="motif rings">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ animationDelay: `${-i * 1.8}s` } as CSSProperties} />
      ))}
    </div>
  );
}

const WAVE = 'M0 40 Q 150 0 300 40 T 600 40 T 900 40 T 1200 40 V 120 H 0 Z';

function Waves({ colors }: { colors: string[] }) {
  return (
    <div className="motif waves">
      {[0, 1, 2].map((i) => (
        <svg key={i} className={`wave wave-${i}`} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <path d={WAVE} fill={colors[i]} />
        </svg>
      ))}
    </div>
  );
}

function Sun({ color, hills }: { color: string; hills: string }) {
  return (
    <div className="motif villa">
      <span className="sun" style={{ background: color }} />
      <svg className="hills" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 140 C 200 80 380 90 560 130 S 900 70 1200 110 V 200 H 0 Z" fill={hills} opacity="0.55" />
        <path d="M0 170 C 260 120 480 150 700 160 S 1000 130 1200 150 V 200 H 0 Z" fill={hills} />
      </svg>
    </div>
  );
}

export function Scene({ site }: { site: Site }) {
  const [a, b, c] = site.blobs;
  return (
    <div className="scene" aria-hidden="true" style={{ background: site.base }}>
      <span className="blob blob-a" style={{ background: a }} />
      <span className="blob blob-b" style={{ background: b }} />
      <span className="blob blob-c" style={{ background: c }} />
      {site.key === 'torta' && <Sprinkles colors={['#ffd6e2', '#ffe8b8', '#ff8fb3', '#fff4ea', '#c9b6ff']} />}
      {site.key === 'plac' && <Grid />}
      {site.key === 'tel' && <Rings />}
      {site.key === 'more' && <Waves colors={['#0f4f74cc', '#1689a0aa', '#03202dee']} />}
      {site.key === 'vila' && <Sun color="#f6b35e" hills="#120a06" />}
      <span className="vignette" />
    </div>
  );
}
