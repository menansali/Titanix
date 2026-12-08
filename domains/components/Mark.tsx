/** The Titanix mark (traced from the studio logo); white strokes follow currentColor. */
export const MARK_SHAPES: { points: string; yellow: boolean }[] = [
  { points: '7.1,11.4 29.7,23 29.7,35.3 6.9,22.8', yellow: false },
  { points: '93.1,7.1 93.4,16.9 29.6,53.9 7.1,41.2 7.1,30.6 30,42.6', yellow: true },
  { points: '93.3,30.2 93.5,41.5 29.5,78.4 7,65.7 7,54.3 30.1,66.7', yellow: false },
  { points: '93.1,55.4 93.1,68.3 50.8,92.8 40.5,86.1', yellow: true },
];

export const BRAND_YELLOW = '#EFE200';

export function Mark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      {MARK_SHAPES.map((s, i) => (
        <polygon key={i} points={s.points} fill={s.yellow ? BRAND_YELLOW : 'currentColor'} />
      ))}
    </svg>
  );
}
