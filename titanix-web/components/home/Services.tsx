'use client';

import { useRef } from 'react';
import { Link } from 'next-view-transitions';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';


const EASE = [0.19, 1, 0.22, 1] as const;

const SERVICES: { title: string; text: string; link: { label: string; href: string }; offer?: string }[] = [
  {
    title: 'iOS apps',
    text: 'Native Swift and SwiftUI, widgets and subscriptions, from the first sketch through App Review.',
    link: { label: 'How we ship', href: '/ship' },
    offer: 'launch',
  },
  {
    title: 'Websites & web apps',
    text: 'Business sites with booking, calculators and an admin you can edit, in every language your customers speak.',
    link: { label: 'Start a site', href: '/#contact' },
  },
  {
    title: 'App Rescue',
    text: 'Built it with AI and stuck in review? We keep what works, rebuild what Apple rejects, and ship it.',
    link: { label: 'Rescue my app', href: '/ship#rescue' },
    offer: 'rescue',
  },
];

/**
 * The one dark block on the page. It opens out from an inset card to the full
 * width as it scrolls in, and the three services rise in one after another.
 */
/** `prices`: offer id → starting price from lib/data.ts (only offers that have one). */
export default function Services({ prices = {} }: { prices?: Record<string, string> }) {
  const fromOf = (id?: string) => (id ? prices[id] : undefined);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const inset = useTransform(scrollYProgress, [0, 1], ['3vw', '0vw']);
  const radius = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <section ref={ref} id="offers" aria-labelledby="services-title" className="scroll-mt-16">
      <motion.div style={reduce ? undefined : { marginInline: inset }}>
        <motion.div style={reduce ? undefined : { borderRadius: radius }} className="band-dark overflow-hidden">
          <div className="mx-auto w-full max-w-[90rem] px-5 py-28 sm:px-8 s9:py-40">
            <div className="grid gap-10 s9:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <h2 id="services-title" className="display text-[clamp(44px,6vw,96px)]">
                What we take on.
              </h2>
              <p className="max-w-[46ch] self-end text-[19px] leading-[1.55] text-titanix-muted">
                Fixed scope, agreed before we start. One team from the first sketch to the store listing, so nothing gets lost
                between a designer and a developer.
              </p>
            </div>

            <ul className="mt-20 grid gap-px overflow-hidden rounded-[24px] bg-titanix-border s9:mt-28 s9:grid-cols-3">
              {SERVICES.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={reduce ? false : { opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1.1, ease: EASE, delay: i * 0.12 }}
                  className="bg-titanix-void"
                >
                  <Link
                    href={s.link.href}
                    className="group flex h-full min-h-[340px] flex-col justify-between gap-12 p-7 transition-colors duration-500 hover:bg-titanix-deep s9:p-9"
                  >
                    <h3 className="text-[clamp(28px,2.4vw,36px)] font-medium leading-[1.05] tracking-[-0.035em]">{s.title}</h3>
                    <div>
                      {fromOf(s.offer) && <p className="tabular mb-3 text-[15px] text-titanix-text">From {fromOf(s.offer)}</p>}
                      <p className="text-[17px] leading-[1.55] text-titanix-muted">{s.text}</p>
                      <span className="mt-7 inline-flex items-center gap-2 text-[15px]">
                        {s.link.label}
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:translate-x-1.5"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
