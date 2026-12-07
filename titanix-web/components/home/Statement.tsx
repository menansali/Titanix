'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { Link } from 'next-view-transitions';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface Icon {
  slug: string;
  src: string;
  title: string;
}

/**
 * One large sentence that fills in word by word as it crosses the screen,
 * with the App Store icons set into the line. Scroll-linked, so it reads at
 * the visitor's pace; static under reduced motion.
 */
export default function Statement({ before, after, icons }: { before: string; after: string; icons: Icon[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });

  const a = before.split(' ');
  const b = after.split(' ');
  const total = a.length + 1 + b.length;
  const range = (i: number): [number, number] => [i / total, (i + 1) / total];

  return (
    <section aria-label="About the studio" className="mx-auto w-full max-w-[90rem] px-5 py-28 sm:px-8 s9:py-44">
      <p
        ref={ref}
        className="display max-w-[22ch] text-[clamp(34px,5vw,76px)] !leading-[1.06] s9:ml-[16.66%]"
      >
        {a.map((w, i) => (
          <Word key={`a${i}`} p={scrollYProgress} range={range(i)} still={!!reduce}>
            {w}
          </Word>
        ))}
        <IconRow p={scrollYProgress} range={range(a.length)} icons={icons} still={!!reduce} />
        {b.map((w, i) => (
          <Word key={`b${i}`} p={scrollYProgress} range={range(a.length + 1 + i)} still={!!reduce}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  );
}

function Word({ children, p, range, still }: { children: string; p: MotionValue<number>; range: [number, number]; still: boolean }) {
  const opacity = useTransform(p, range, [0.14, 1]);
  return (
    <>
      <motion.span style={still ? undefined : { opacity }}>{children}</motion.span>{' '}
    </>
  );
}

function IconRow({ icons, p, range, still }: { icons: Icon[]; p: MotionValue<number>; range: [number, number]; still: boolean }) {
  const scale = useTransform(p, range, [0.4, 1]);
  const rotate = useTransform(p, range, [-24, 0]);
  return (
    <span className="mx-[0.1em] inline-flex translate-y-[0.08em] align-baseline">
      {icons.map((ic, i) => (
        <motion.span
          key={ic.slug}
          style={still ? undefined : { scale, rotate }}
          className="relative -ml-[0.18em] inline-block first:ml-0"
        >
          <motion.span
            className="block"
            whileHover={{ y: -10, rotate: i % 2 ? 6 : -6, scale: 1.12 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          >
            <Link
              href={`/work/${ic.slug}`}
              aria-label={ic.title}
              title={ic.title}
              className="relative block h-[0.82em] w-[0.82em] overflow-hidden rounded-[0.2em] shadow-[0_0_0_3px_rgb(var(--c-bg))]"
            >
              <Image src={ic.src} alt="" fill sizes="64px" className="object-cover" />
            </Link>
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}
