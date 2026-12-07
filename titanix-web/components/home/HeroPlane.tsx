'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export interface PlaneTile {
  src: string;
  kind: 'phone' | 'site';
}

/**
 * The hero's wall of real work: columns of site captures and app screens on a
 * plane tipped back in 3D. Columns drift up and down at different speeds
 * (CSS, on the compositor), the plane leans toward the cursor (springs), and
 * as the hero scrolls away it lifts flat and comes forward (scroll-linked).
 */
export default function HeroPlane({ columns }: { columns: PlaneTile[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const tiltX = useTransform(progress, [0, 1], [48, 18]);
  const tiltZ = useTransform(progress, [0, 1], [-24, -10]);
  const lift = useTransform(progress, [0, 1], [0, -160]);
  const scale = useTransform(progress, [0, 1], [1, 1.18]);

  // Pointer lean, in degrees.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const leanX = useSpring(py, { stiffness: 60, damping: 18 });
  const leanY = useSpring(px, { stiffness: 60, damping: 18 });
  const rotateX = useTransform(() => tiltX.get() + leanX.get());
  const rotateZ = useTransform(() => tiltZ.get() + leanY.get());

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * 6);
      py.set((e.clientY / window.innerHeight - 0.5) * -5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, px, py]);

  // Pause the drifting columns while the hero is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-paused', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="plane-stage absolute inset-0">
      <motion.div
        className="absolute inset-0 [transform-style:preserve-3d]"
        initial={reduce ? false : { opacity: 0, y: 140 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
      >
      <motion.div className="plane" style={reduce ? { rotateX: 48, rotateZ: -24 } : { rotateX, rotateZ, y: lift, scale }}>
        {columns.map((col, i) => (
          <div key={i} className={`plane-col ${i % 2 ? 'plane-col-down' : ''}`} style={{ '--dur': `${70 + i * 9}s` } as React.CSSProperties}>
            {/* Two copies, so the loop is seamless. */}
            {[0, 1].map((copy) =>
              col.map((t, j) => (
                <div key={`${copy}-${j}`} className={`plane-tile ${t.kind === 'phone' ? 'plane-phone' : 'plane-site'}`}>
                  <Image src={t.src} alt="" fill sizes="(min-width: 900px) 18vw, 40vw" className="object-cover object-top" loading={copy === 0 ? 'eager' : 'lazy'} />
                </div>
              )),
            )}
          </div>
        ))}
      </motion.div>
      </motion.div>
    </div>
  );
}
