'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PROJECTS } from '@/lib/data';
import type { AppLive } from '@/lib/appstore';
import { prefersReducedMotion } from '@/lib/motion';
import TrackedLink from './ui/TrackedLink';

const img = (p: (typeof PROJECTS)[number]) => p.screenshots?.[0] ?? p.cover;

const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const EASE = 'ease-[cubic-bezier(.19,1,.22,1)]';

const shippedCount = PROJECTS.filter((p) => p.status === 'Shipped').length;
const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

const Diagonal = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    aria-hidden="true"
    className={`text-titanix-faint transition-[color,transform] duration-[600ms] ${EASE} group-hover:-translate-y-[3px] group-hover:translate-x-[3px] group-hover:text-titanix-text`}
  >
    <path d="M4 12L12 4M5 4h7v7" />
  </svg>
);

/** `live` is the App Store snapshot per slug (version, date, rating); rows without one fall back to static data. */
export default function Work({ live = {} }: { live?: Record<string, AppLive> }) {
  const peekRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [fine, setFine] = useState(false);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion());
  }, []);

  // Pointer position is always tracked (cheap); the rAF loop only runs while a row is hovered.
  useEffect(() => {
    if (!fine) return;
    const onMove = (e: PointerEvent) => {
      target.current = { x: e.clientX + 130, y: e.clientY };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [fine]);

  useEffect(() => {
    if (!fine || !hover) return;
    const el = peekRef.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      const p = pos.current;
      const t = target.current;
      p.x += (t.x - p.x) * 0.12;
      p.y += (t.y - p.y) * 0.12;
      el.style.translate = `${p.x}px ${p.y}px`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [fine, hover]);

  const enter = (p: (typeof PROJECTS)[number]) => {
    if (!fine) return;
    // Jump to the cursor when the peek was hidden, so it doesn't fly in from the old spot.
    if (!hover) pos.current = { ...target.current };
    setHover(img(p) ? p.slug : null);
  };

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-x-[60px] gap-y-6">
        <h2 id="work-title" className="display text-[clamp(36px,4.6vw,64px)]">
          Everything we&apos;ve shipped.
        </h2>
        <p className="max-w-[38ch] text-titanix-muted">
          {COUNT[shippedCount] ?? shippedCount} products live, plus the hardware lab work they grew out of. Ratings and versions come
          straight from the App Store.
        </p>
      </div>

      <ol className="border-t border-titanix-border" onMouseLeave={() => setHover(null)}>
        {PROJECTS.map((p) => {
          const l = live[p.slug];
          const name = p.title.split(':')[0];
          const row = (
            <>
              {p.icon ? (
                <span
                  className="relative h-11 w-11 overflow-hidden rounded-[12px] s9:h-[52px] s9:w-[52px]"
                  style={p.caseStudy ? { viewTransitionName: `icon-${p.slug}` } : undefined}
                >
                  <Image src={p.icon} alt="" fill sizes="52px" className="object-cover" />
                </span>
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-dashed border-titanix-border text-[11px] text-titanix-faint s9:h-[52px] s9:w-[52px]">
                  Lab
                </span>
              )}
              <span className="block min-w-0">
                <span
                  className={`block text-[clamp(26px,3.2vw,44px)] font-light leading-[1.1] tracking-[-0.035em] transition-transform duration-700 ${EASE} group-hover:translate-x-2.5 motion-reduce:transition-none`}
                  style={p.caseStudy ? { viewTransitionName: `title-${p.slug}` } : undefined}
                >
                  {name}
                </span>
                <span className="mt-0.5 block text-[15px] text-titanix-faint">{p.category}</span>
              </span>
              <span className="tabular hidden whitespace-nowrap text-right text-[15px] text-titanix-muted s9:block">
                {p.status === 'Lab' ? (
                  'Lab'
                ) : l ? (
                  <>
                    {l.rating ? (
                      <>
                        <b className="font-medium text-titanix-text">{l.rating.toFixed(1)}★</b> ·{' '}
                      </>
                    ) : null}
                    v{l.version} · {day(l.released)}
                  </>
                ) : (
                  `Live · ${p.year}`
                )}
              </span>
              <span className="flex justify-end">{(p.caseStudy || p.url) && <Diagonal />}</span>
            </>
          );
          const cls =
            'group grid grid-cols-[44px_minmax(0,1fr)_20px] items-center gap-[22px] border-b border-titanix-border py-6 s9:grid-cols-[52px_minmax(0,1fr)_auto_24px]';
          return (
            <li key={p.id} onMouseEnter={() => enter(p)}>
              {p.caseStudy ? (
                <TrackedLink
                  href={`/work/${p.slug}`}
                  event="Case study opened"
                  props={{ project: p.slug, from: 'home' }}
                  data-cursor="Open"
                  className={cls}
                >
                  {row}
                </TrackedLink>
              ) : p.url ? (
                <TrackedLink
                  href={p.url}
                  event="Project link clicked"
                  props={{ project: p.slug, from: 'home' }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {row}
                </TrackedLink>
              ) : (
                <div className={cls}>{row}</div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Screenshot that trails the cursor (fine pointers, motion allowed) */}
      {fine && (
        <div
          ref={peekRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-30"
        >
          <div
            className={`relative aspect-[645/1398] w-[190px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[24px] bg-titanix-deep transition-[opacity,transform] duration-[600ms] ${EASE} ${
              hover ? 'scale-100 opacity-100' : 'scale-[0.85] opacity-0'
            }`}
          >
            {PROJECTS.filter(img).map((p) => (
              <Image
                key={p.slug}
                src={img(p)!}
                alt=""
                fill
                sizes="190px"
                className={`object-cover transition-opacity duration-300 ${p.slug === hover ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
