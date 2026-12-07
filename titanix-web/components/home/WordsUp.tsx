'use client';

import { motion, useReducedMotion } from 'motion/react';

/**
 * Display line whose words rise out of a mask one after another when it
 * scrolls into view. The text stays in the DOM as plain words for readers.
 */
export default function WordsUp({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{text}</>;
  return (
    <motion.span
      className="inline"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-top">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '105%' }, shown: { y: '0%' } }}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          >
            {w}
            {' '}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
