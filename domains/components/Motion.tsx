'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import type { ReactNode } from 'react';

const EASE = [0.19, 1, 0.22, 1] as const;

/** The wordmark, letter by letter: rises out of a blur, then each letter lifts under the pointer. */
export function Wordmark({ name, tld }: { name: string; tld: string }) {
  const reduce = useReducedMotion();
  const letters = [...name].map((ch) => ({ ch, tld: false })).concat([...tld].map((ch) => ({ ch, tld: true })));
  return (
    <h1 className="word" aria-label={name + tld}>
      {letters.map((l, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className={l.tld ? 'tld' : undefined}
          style={{ display: 'inline-block' }}
          initial={reduce ? false : { opacity: 0, y: '0.35em', filter: 'blur(14px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.045 }}
          whileHover={reduce ? undefined : { y: '-0.08em', transition: { type: 'spring', stiffness: 400, damping: 12 } }}
        >
          {l.ch}
        </motion.span>
      ))}
    </h1>
  );
}

/** Glass tile that tilts toward the pointer. */
export function TiltTile({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [14, -14]), { stiffness: 200, damping: 15 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-14, 14]), { stiffness: 200, damping: 15 });
  return (
    <motion.div
      className="tile"
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 500 }}
      initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -12 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.05 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** A link that leans toward the pointer and springs back. */
export function Magnetic({
  children,
  className,
  href,
  external,
}: {
  children: ReactNode;
  className: string;
  href: string;
  external?: boolean;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 16 });
  const y = useSpring(0, { stiffness: 260, damping: 16 });
  return (
    <motion.a
      className={className}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      style={reduce ? undefined : { x, y }}
      whileTap={{ scale: 0.96 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}
