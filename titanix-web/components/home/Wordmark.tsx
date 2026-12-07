'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * The giant "Titanix" at the foot of every page. Letters rise in a stagger
 * as the footer arrives, and the word slides up a little with the scroll.
 */
export default function Wordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['18%', '0%']);

  return (
    <div ref={ref} aria-hidden="true" className="select-none overflow-hidden">
      <motion.div
        style={reduce ? undefined : { y }}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.05 }}
        className="flex justify-between font-display text-[min(27vw,420px)] font-semibold leading-[0.78] tracking-[-0.07em]"
      >
        {'Titanix'.split('').map((ch, i) => (
          <span key={i} className="inline-block pb-[0.04em] [overflow-x:visible] [overflow-y:clip]">
            <motion.span
              className="inline-block"
              variants={reduce ? undefined : { hidden: { y: '100%' }, shown: { y: '0%' } }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            >
              {ch}
            </motion.span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
