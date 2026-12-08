import type { SiteKey } from '@/lib/sites';

/** One line drawing per domain (24×24, stroked). Also baked into public/icons/<key>.svg. */
export const GLYPHS: Record<SiteKey, string[]> = {
  torta: [
    'M4 20h16',
    'M5 20v-7h14v7',
    'M5 15.5c2 1.5 3.4 1.5 4.7 0s2.7-1.5 4.6 0 3.3 1.5 4.7 0',
    'M12 13V9',
    'M12 6.6c.9-.8.9-1.8 0-2.6-.9.8-.9 1.8 0 2.6z',
  ],
  plac: ['M3 19l4.5-8h13.5L16.5 19z', 'M12 15V4', 'M12 4h5.5L16 6l1.5 2H12'],
  tel: [
    'M21 16.4v2.8a1.9 1.9 0 0 1-2 1.9 18.6 18.6 0 0 1-8.1-2.9 18.3 18.3 0 0 1-5.6-5.6 18.6 18.6 0 0 1-2.9-8.1A1.9 1.9 0 0 1 4.3 2.5h2.8a1.9 1.9 0 0 1 1.9 1.6c.1.9.3 1.8.6 2.6a1.9 1.9 0 0 1-.4 2L8 9.9a15 15 0 0 0 5.6 5.6l1.2-1.2a1.9 1.9 0 0 1 2-.4c.8.3 1.7.5 2.6.6a1.9 1.9 0 0 1 1.6 1.9z',
  ],
  more: [
    'M2 8.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',
    'M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',
    'M2 17.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',
  ],
  vila: ['M3 11l9-7 9 7', 'M5 9.5V20h14V9.5', 'M10 20v-4a2 2 0 0 1 4 0v4', 'M2.5 20h19'],
};

export function Glyph({ site, size = 40 }: { site: SiteKey; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {GLYPHS[site].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
