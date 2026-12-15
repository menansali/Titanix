'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { WORD } from '../Logo';

/** Letter x-ranges in WORD's units: T, i, t, a, n, i, x. */
const EDGES = [1300, 1750, 2460, 3460, 4600, 5050, Infinity];

/** The logo's outlines split into one group per letter, the i-dots attached to their i. */
function letters() {
  const ink = WORD.ink.split(/(?=M)/);
  const dots = WORD.dots.split(/(?=M)/);
  const groups: { ink: string; dot?: string }[] = EDGES.map(() => ({ ink: '' }));
  const at = (d: string) => EDGES.findIndex((e) => parseFloat(d.slice(1)) < e);
  for (const d of ink) groups[at(d)].ink += d;
  for (const d of dots) groups[at(d)].dot = d;
  return groups;
}
const LETTERS = letters();

/**
 * The giant "Titanix" at the foot of every page, drawn from the same outlines
 * as the logo's wordmark (grey i-dots, extra room after the T). Letters rise
 * in a stagger as the footer arrives, and the word slides up with the scroll.
 */
export default function Wordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['18%', '0%']);

  return (
    <div ref={ref} aria-hidden="true" className="select-none overflow-hidden">
      <motion.div style={reduce ? undefined : { y }}>
        <motion.svg
          viewBox={`0 -20 ${WORD.width} ${WORD.height + 60}`}
          className="mx-auto block w-full overflow-hidden"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.05 }}
        >
          {LETTERS.map((l, i) => (
            <motion.g
              key={i}
              variants={reduce ? undefined : { hidden: { y: WORD.height * 1.1 }, shown: { y: 0 } }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            >
              <path d={l.ink} fill="currentColor" />
              {l.dot && <path d={l.dot} fill="rgb(var(--c-faint))" />}
            </motion.g>
          ))}
        </motion.svg>
      </motion.div>
    </div>
  );
}
