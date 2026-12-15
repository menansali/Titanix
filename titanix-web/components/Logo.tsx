import React from 'react';

interface LogoProps {
  size?: number;
  showWord?: boolean;
  className?: string;
}

/**
 * The Titanix mark: a T split down the middle into two halves, one per founder
 * (design and code), each with a round head. One colour: the body follows the
 * text colour and the heads use the faint grey token, so the mark flips by
 * itself inside `.band-dark`. Paths live on a 64-unit grid; every gap is 3 units.
 * At 24 px and below a heavier, pixel-snapped cut is used in a single colour.
 */
export const MARK = {
  body: 'M11.00 25.00A1.6 1.6 0 0 1 12.60 23.40L28.90 23.40A1.6 1.6 0 0 1 30.50 25.00L30.50 48.40A1.6 1.6 0 0 1 28.90 50.00L24.10 50.00A1.6 1.6 0 0 1 22.50 48.40L22.50 32.60A1.6 1.6 0 0 0 20.90 31.00L12.60 31.00A1.6 1.6 0 0 1 11.00 29.40ZM53.00 29.40A1.6 1.6 0 0 1 51.40 31.00L43.10 31.00A1.6 1.6 0 0 0 41.50 32.60L41.50 48.40A1.6 1.6 0 0 1 39.90 50.00L35.10 50.00A1.6 1.6 0 0 1 33.50 48.40L33.50 25.00A1.6 1.6 0 0 1 35.10 23.40L51.40 23.40A1.6 1.6 0 0 1 53.00 25.00Z',
  heads: 'M22.30 16.20a4.2 4.2 0 1 0 8.40 0a4.2 4.2 0 1 0 -8.40 0ZM33.30 16.20a4.2 4.2 0 1 0 8.40 0a4.2 4.2 0 1 0 -8.40 0Z',
};
export const MARK_SMALL = {
  body: 'M4.00 26.00A2 2 0 0 1 6.00 24.00L26.00 24.00A2 2 0 0 1 28.00 26.00L28.00 54.00A2 2 0 0 1 26.00 56.00L18.00 56.00A2 2 0 0 1 16.00 54.00L16.00 38.00A2 2 0 0 0 14.00 36.00L6.00 36.00A2 2 0 0 1 4.00 34.00ZM60.00 34.00A2 2 0 0 1 58.00 36.00L50.00 36.00A2 2 0 0 0 48.00 38.00L48.00 54.00A2 2 0 0 1 46.00 56.00L38.00 56.00A2 2 0 0 1 36.00 54.00L36.00 26.00A2 2 0 0 1 38.00 24.00L58.00 24.00A2 2 0 0 1 60.00 26.00Z',
  heads: 'M16.00 14.00a6.0 6.0 0 1 0 12.00 0a6.0 6.0 0 1 0 -12.00 0ZM36.00 14.00a6.0 6.0 0 1 0 12.00 0a6.0 6.0 0 1 0 -12.00 0Z',
};
/** Grey of the heads and i-dots, for places without CSS variables (OG images). */
export const HEAD_GREY = '#8A8983';
export const HEAD_GREY_DARK = '#74736E';

/**
 * `animate` drops the two heads onto the T on first paint (one after the
 * other) and lifts them a little when a parent `.group` is hovered. Pure CSS
 * (`.mark-head` in globals.css), so it runs before JS and respects reduced motion.
 */
export function LogoMark({ size = 36, animate = false }: { size?: number; animate?: boolean }) {
  const small = size <= 24;
  const m = small ? MARK_SMALL : MARK;
  const fill = small ? 'currentColor' : 'rgb(var(--c-faint))';
  const heads = m.heads.split('Z').filter(Boolean).map((d) => `${d}Z`);
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="overflow-visible">
      <path d={m.body} fill="currentColor" />
      {heads.map((d, i) => (
        <path key={i} d={d} fill={fill} className={animate ? `mark-head mark-head-${i}` : undefined} />
      ))}
    </svg>
  );
}

/**
 * "Titanix" from Inter Tight SemiBold outlines, with extra room between T and i
 * and the two i-dots drawn as round heads in the faint grey. Sized in em, so it
 * follows the surrounding font size and sits on the text baseline.
 */
export const WORD = {
  width: 6124,
  height: 1570,
  upm: 2048,
  ink: 'M43 306V80H1231V306H771V1570H504V306ZM1452.92 1570V452H1715.92V1570ZM2425.96 452V656H1784.96V452ZM1941.96 186H2204.96V1234Q2204.96 1300 2233.96 1331.5Q2262.96 1363 2325.96 1363Q2342.96 1363 2363.96 1360.0Q2384.96 1357 2401.96 1353L2446.96 1559Q2404.96 1572 2361.96 1578.5Q2318.96 1585 2275.96 1585Q2119.96 1585 2030.96 1502.5Q1941.96 1420 1941.96 1277ZM2852.0 1593Q2745.0 1593 2660.0 1554.5Q2575.0 1516 2526.0 1441.0Q2477.0 1366 2477.0 1256Q2477.0 1162 2512.0 1100.0Q2547.0 1038 2607.5 1001.0Q2668.0 964 2744.0 944.5Q2820.0 925 2901.0 917Q3000.0 906 3061.0 898.0Q3122.0 890 3149.5 872.0Q3177.0 854 3177.0 816V811Q3177.0 730 3129.0 685.0Q3081.0 640 2989.0 640Q2892.0 640 2835.5 682.0Q2779.0 724 2759.0 781L2514.0 746Q2543.0 644 2610.0 575.5Q2677.0 507 2773.5 472.5Q2870.0 438 2987.0 438Q3067.0 438 3147.0 456.5Q3227.0 475 3294.0 519.0Q3361.0 563 3401.0 637.0Q3441.0 711 3441.0 822V1570H3188.0V1416H3180.0Q3156.0 1462 3112.5 1502.5Q3069.0 1543 3004.5 1568.0Q2940.0 1593 2852.0 1593ZM2919.0 1399Q2999.0 1399 3057.0 1367.5Q3115.0 1336 3147.0 1283.5Q3179.0 1231 3179.0 1169V1038Q3166.0 1048 3137.0 1056.5Q3108.0 1065 3071.0 1072.0Q3034.0 1079 2998.5 1084.0Q2963.0 1089 2937.0 1092Q2878.0 1100 2831.5 1118.5Q2785.0 1137 2758.0 1169.0Q2731.0 1201 2731.0 1252Q2731.0 1325 2784.0 1362.0Q2837.0 1399 2919.0 1399ZM3858.04 916V1570H3595.04V452H3853.04V643H3866.04Q3904.04 549 3985.54 493.5Q4067.04 438 4193.04 438Q4309.04 438 4395.04 487.0Q4481.04 536 4528.54 630.5Q4576.04 725 4576.04 859V1570H4313.04V900Q4313.04 788 4255.04 724.5Q4197.04 661 4095.04 661Q4026.04 661 3972.54 691.0Q3919.04 721 3888.54 777.5Q3858.04 834 3858.04 916ZM4729.08 1570V452H4992.08V1570ZM5360.12 452 5585.12 866 5814.12 452H6093.12L5757.12 1012L6099.12 1570H5822.12L5585.12 1168L5352.12 1570H5073.12L5412.12 1012L5081.12 452Z',
  dots: 'M1432 152a152 152 0 1 0 305 0a152 152 0 1 0 -305 0ZM4708 152a152 152 0 1 0 305 0a152 152 0 1 0 -305 0Z',
};

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WORD.width} ${WORD.height}`}
      className={className}
      style={{ height: `${WORD.height / WORD.upm}em`, width: 'auto', display: 'inline-block', verticalAlign: 'baseline', overflow: 'visible' }}
      role="img"
      aria-label="Titanix"
    >
      <path d={WORD.ink} fill="currentColor" />
      <path d={WORD.dots} fill="rgb(var(--c-faint))" />
    </svg>
  );
}

// Active mark used across the site.
export const ActiveMark = LogoMark;

export default function Logo({ size = 36, showWord = true, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <ActiveMark size={size} />
      {showWord && (
        <span className="font-display text-xl font-semibold tracking-tight text-titanix-text">
          <Wordmark /> <span className="font-light text-titanix-muted">Studio</span>
        </span>
      )}
    </div>
  );
}
