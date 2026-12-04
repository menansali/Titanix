'use client';

import { useEffect, useRef } from 'react';
import { createLiquid } from './liquid';

/**
 * Its own instance of the liquid field on an absolute-fill canvas (the
 * guarantee band, the footer wordmark). The light drifts on its own. Set up
 * when it first nears the viewport, drawn only while on screen and the tab is
 * visible, one still frame under reduced motion, nothing without WebGL.
 */
export default function LiquidCanvas({
  tint,
  strength,
  quality = 0.5,
  t0 = 0,
  className = '',
}: {
  tint: string;
  strength: number;
  quality?: number;
  t0?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let liquid: ReturnType<typeof createLiquid> = null;
    let failed = false;
    let inView = false;
    let raf = 0;

    const loop = (t: number) => {
      liquid?.draw(t);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!liquid || reduced || !inView || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView && !liquid && !failed) {
          liquid = createLiquid(canvas, { tint, strength, quality, t0, autoLight: true, still: reduced });
          if (!liquid) {
            failed = true;
            return;
          }
          if (reduced) liquid.draw(0);
          canvas.style.opacity = '1';
        }
        sync();
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      cancelAnimationFrame(raf);
      liquid?.destroy();
    };
  }, [tint, strength, quality, t0]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 ${className}`}
    />
  );
}
