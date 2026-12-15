'use client';

import Image from 'next/image';
import { forwardRef, useRef, useState } from 'react';
import { Link } from 'next-view-transitions';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react';
import type { ShowItem } from '@/lib/showcase';
import type { Kind } from '@/lib/work';

const EASE = [0.19, 1, 0.22, 1] as const;

const FILTERS: { id: 'all' | Kind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'app', label: 'Apps' },
  { id: 'website', label: 'Websites' },
  { id: 'hardware', label: 'Hardware' },
];

type Span = 'lg' | 'sm' | 'full';

/** Rows of two alternate wide-narrow, narrow-wide; a last card on its own runs full width. */
const spanOf = (i: number, n: number): Span => {
  if (i === n - 1 && n % 2 === 1) return 'full';
  const first = i % 2 === 0;
  const evenRow = Math.floor(i / 2) % 2 === 0;
  return first === evenRow ? 'lg' : 'sm';
};

const SPAN_CLASS: Record<Span, string> = {
  lg: 'col-span-12 s9:col-span-8',
  sm: 'col-span-12 s9:col-span-4',
  full: 'col-span-12',
};

/**
 * "Selected work": filter chips (a shared-layout pill slides between them),
 * Relate-style media cards that re-flow with layout animations when the
 * filter changes, then the rest of the work as plain rows.
 */
export default function SelectedWork({ items }: { items: ShowItem[] }) {
  const [filter, setFilter] = useState<'all' | Kind>('all');
  const shown = items.filter((i) => filter === 'all' || i.kind === filter);
  const cards = shown.filter((i) => i.card);
  const rows = shown.filter((i) => !i.card);
  const count = (id: 'all' | Kind) => items.filter((i) => id === 'all' || i.kind === id).length;

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto w-full max-w-[90rem] scroll-mt-20 px-5 pb-28 sm:px-8 s9:pb-40">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t border-titanix-border pt-6 s9:mb-16">
        <h2 id="work-title" className="display text-[clamp(44px,6vw,96px)]">
          Selected work<sup className="ml-1 align-super text-[0.3em] tracking-normal text-titanix-muted">{items.length}</sup>
        </h2>
        <LayoutGroup id="work-filter">
          <div role="group" aria-label="Filter the work" className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => {
              const on = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f.id)}
                  className={`relative h-10 rounded-full px-4 text-[15px] transition-colors duration-300 ${
                    on ? 'text-titanix-void' : 'text-titanix-muted hover:text-titanix-text'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-titanix-text"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {!on && <span className="absolute inset-0 rounded-full border border-titanix-border" />}
                  <span className="relative">
                    {f.label} <span className="tabular opacity-60">{count(f.id)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <motion.div layout className="grid grid-cols-12 gap-x-5 gap-y-14 s9:gap-y-20">
        <AnimatePresence mode="popLayout" initial={false}>
          {cards.map((c, i) => (
            <Card key={c.key} item={c} span={spanOf(i, cards.length)} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {rows.length > 0 && (
        <motion.ul layout className={`border-t border-titanix-border ${cards.length ? 'mt-24 s9:mt-32' : ''}`}>
          <AnimatePresence mode="popLayout" initial={false}>
            {rows.map((r) => (
              <Row key={r.key} item={r} />
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </section>
  );
}

/** Internal link, external link, or no link at all (offline sites). */
function Go({ item, className, children, cursor }: { item: ShowItem; className: string; children: React.ReactNode; cursor: string }) {
  if (!item.href) return <div className={className}>{children}</div>;
  if (item.external)
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} data-cursor={cursor}>
        {children}
      </a>
    );
  return (
    <Link href={item.href} className={className} data-cursor={cursor}>
      {children}
    </Link>
  );
}

const hoverPhones: Variants = {
  rest: (i: number) => ({ x: i ? '18%' : '-18%', y: i ? '9%' : '0%', rotate: i ? 4 : -4 }),
  hover: (i: number) => ({ x: i ? '32%' : '-32%', y: i ? '4%' : '-4%', rotate: i ? 9 : -9 }),
};
const hoverShot: Variants = {
  rest: { y: '0%', scale: 1 },
  hover: { y: '-4%', scale: 1.03 },
};
const hoverArrow: Variants = {
  rest: { x: 0, y: 0 },
  hover: { x: 4, y: -4 },
};

const Card = forwardRef<HTMLElement, { item: ShowItem; span: Span; index: number }>(function Card({ item, span, index }, ref) {
  const reduce = useReducedMotion();
  const mediaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const cta = item.href ? (item.external ? 'Visit site' : 'Case study') : item.note;

  return (
    <motion.article
      ref={ref}
      layout
      className={SPAN_CLASS[span]}
      initial={reduce ? false : { opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: EASE, delay: (index % 2) * 0.08, layout: { type: 'spring', stiffness: 220, damping: 32 } }}
    >
      <Go item={item} className="group block focus-visible:outline-none" cursor={item.external ? 'Visit' : 'View'}>
        <motion.div initial="rest" animate="rest" whileHover="hover" whileFocus="hover">
          <div
            ref={mediaRef}
            className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-titanix-deep ring-titanix-text ring-offset-4 ring-offset-titanix-void group-focus-visible:ring-2 s6:aspect-[16/10] s9:aspect-auto s9:h-[clamp(440px,38vw,620px)]"
            style={{ background: item.tint }}
          >
            <motion.div className="absolute inset-[-8%]" style={reduce ? undefined : { y: drift }}>
              {item.phones ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  {item.phones.map((src, i) => (
                    <motion.div
                      key={src}
                      custom={i}
                      variants={hoverPhones}
                      transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                      className={`absolute aspect-[9/19.5] overflow-hidden rounded-[clamp(18px,2.2vw,34px)] bg-black shadow-[0_50px_80px_-40px_rgba(14,14,13,.55)] ring-[5px] ring-black h-[72%]`}
                      style={{ zIndex: i ? 1 : 2 }}
                    >
                      <Image src={src} alt="" fill sizes="(min-width: 900px) 18vw, 40vw" className="object-cover object-top" />
                    </motion.div>
                  ))}
                </div>
              ) : item.shot ? (
                <motion.div
                  variants={hoverShot}
                  transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                  className={`absolute top-[20%] aspect-[16/10] overflow-hidden rounded-[10px] shadow-[0_50px_90px_-40px_rgba(14,14,13,.5),0_0_0_1px_rgba(14,14,13,.06)] ${
                    span === 'sm' ? 'left-[14%] right-[14%] s9:left-[16%] s9:right-[-46%]' : 'left-[16%] right-[16%]'
                  }`}
                >
                  <Image src={item.shot} alt="" fill sizes="(min-width: 900px) 60vw, 100vw" className="object-cover object-top" />
                </motion.div>
              ) : null}
            </motion.div>
          </div>

          <div className="mt-5 flex items-start justify-between gap-6">
            <div className="min-w-0">
              <h3 className="text-[22px] font-medium leading-tight tracking-[-0.025em] s9:text-[24px]">{item.title}</h3>
              <p className="mt-1 max-w-[44ch] text-[16px] leading-snug text-titanix-muted">{item.line}</p>
              {item.outcome && <p className="tabular mt-2 text-[14px] text-titanix-faint">{item.outcome}</p>}
            </div>
            <p className="flex shrink-0 items-center gap-1.5 pt-1 text-[15px] text-titanix-muted transition-colors duration-300 group-hover:text-titanix-text">
              <span className="hidden s6:inline">{item.meta.split(' · ')[0]} ·</span> {cta}
              {item.href && (
                <motion.span variants={hoverArrow} transition={{ type: 'spring', stiffness: 400, damping: 20 }} aria-hidden="true">
                  {item.external ? '↗' : '→'}
                </motion.span>
              )}
            </p>
          </div>
        </motion.div>
      </Go>
    </motion.article>
  );
});

const Row = forwardRef<HTMLLIElement, { item: ShowItem }>(function Row({ item }, ref) {
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE }}
      className="border-b border-titanix-border"
    >
      <Go
        item={item}
        cursor={item.external ? 'Visit' : 'View'}
        className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-5 s9:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,2fr)_auto] s9:py-6"
      >
        <span className="flex items-center gap-3 text-[20px] font-medium tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:translate-x-2 s9:text-[22px]">
          {item.icon && (
            <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-[7px]">
              <Image src={item.icon} alt="" fill sizes="28px" className="object-cover" />
            </span>
          )}
          {item.title}
        </span>
        <span className="order-3 col-span-2 text-titanix-muted s9:order-none s9:col-span-1">{item.line}</span>
        <span className="tabular hidden text-[15px] text-titanix-faint s9:block">{item.outcome ?? item.meta}</span>
        <span className="text-right text-[15px] text-titanix-muted transition-colors group-hover:text-titanix-text">
          {item.note ?? (
            <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              {item.external ? '↗' : '→'}
            </span>
          )}
        </span>
      </Go>
    </motion.li>
  );
});
