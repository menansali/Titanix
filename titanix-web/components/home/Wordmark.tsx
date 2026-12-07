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

  // One tight word sized to the footer's width (container query units), not
  // letters spread apart. Each letter clips only its rise, with headroom for
  // the i dots; the last letter keeps no negative tracking so the x isn't cut.
  return (
    <div ref={ref} aria-hidden="true" className="select-none overflow-hidden [container-type:inline-size]">
      <motion.div
        style={reduce ? undefined : { y }}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.05 }}
        className="flex justify-center whitespace-nowrap font-display text-[34cqw] font-semibold leading-[0.8] tracking-[-0.025em]"
      >
        {'Titanix'.split('').map((ch, i, all) => (
          <span
            key={i}
            className={`inline-block -mt-[0.14em] pt-[0.14em] pb-[0.04em] [overflow-x:visible] [overflow-y:clip] ${i === all.length - 1 ? 'tracking-normal' : ''}`}
          >
            <motion.span
              className="inline-block"
              variants={reduce ? undefined : { hidden: { y: '110%' }, shown: { y: '0%' } }}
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
