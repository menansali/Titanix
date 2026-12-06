'use client';

import { useEffect, useRef } from 'react';
import { createLiquid } from './liquid';

/*
 * The site's background: the liquid field (see liquid.ts) on a fixed canvas
 * behind everything. With a fine pointer the cursor is the light; otherwise
 * the light drifts on its own. Brightest over the hero, dimmed behind
 * reading sections, a little brighter while the showreel (#showreel) holds
 * the middle of the viewport. One still frame under reduced motion. No WebGL
 * → nothing renders and the flat background shows.
 */

const TINT = '#BDBBB5';

/** Strength for the current scroll position. */
function strengthNow() {
  const vh = window.innerHeight;
  const reel = document.getElementById('showreel')?.getBoundingClientRect();
  if (reel && reel.top < vh * 0.5 && reel.bottom > vh * 0.5) return 0.42;
  return 0.78 - Math.min(1, window.scrollY / (vh * 0.8)) * 0.56;
}

export default function SignalField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Compiling the shader blocks the main thread briefly, so wait until the
    // page is idle (the canvas fades in anyway).
    let cleanup: (() => void) | undefined;
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = ric(() => (cleanup = start()), { timeout: 1500 });
    return () => {
      cancel(id);
      cleanup?.();
    };
  }, []);

  function start(): (() => void) | undefined {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    // Phones and tablets draw at a lower resolution; the field is soft anyway.
    const quality = fine && window.innerWidth >= 900 ? 0.45 : 0.3;
    const liquid = createLiquid(canvas, { tint: TINT, strength: strengthNow(), quality, autoLight: !fine, still: reduced });
    if (!liquid) return;

    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') liquid.setLight(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
    };
    if (fine && !reduced) window.addEventListener('pointermove', onMove, { passive: true });

    // Reduced motion: redraw once per scroll frame so the strength follows (no animation).
    let pending = 0;
    const onScroll = () => {
      liquid.setStrength(strengthNow(), reduced);
      if (reduced && !pending) {
        pending = requestAnimationFrame(() => {
          pending = 0;
          liquid.draw(0);
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // The field moves slowly: full rate over the hero, every other frame
    // once it is dimmed behind content, and always on touch devices.
    let frame = 0;
    const loop = (t: number) => {
      frame++;
      const half = !fine || window.scrollY > window.innerHeight * 0.8;
      if (!half || frame % 2 === 0) liquid.draw(t);
      raf = requestAnimationFrame(loop);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };

    if (reduced) {
      liquid.draw(0);
    } else {
      raf = requestAnimationFrame(loop);
      document.addEventListener('visibilitychange', onVis);
    }
    canvas.style.opacity = '1';

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('visibilitychange', onVis);
      liquid.destroy();
    };
  }

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-0 transition-opacity duration-[1.6s]"
    />
  );
}
