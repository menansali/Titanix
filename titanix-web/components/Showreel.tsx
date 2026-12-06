'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Link } from 'next-view-transitions';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/data';
import { SCREENS } from '@/lib/screens';
import IPhone from './ui/IPhone';
import PhoneScreens from './ui/PhoneScreens';

// Case studies with real in-app screens, in portfolio order.
const APPS = PROJECTS.filter((p) => p.caseStudy && SCREENS[p.slug]);

const EASE = 'ease-[cubic-bezier(.19,1,.22,1)]';

/**
 * One full-height step per app on the left; on wide screens an iPhone stays
 * pinned on the right and switches to the app whose step spans the middle of
 * the viewport. The active app's recording plays, or its screens step past.
 * The phone leans a few degrees toward the cursor. Under 900px the stage is
 * dropped and each step carries its own phone.
 */
export default function Showreel() {
  const stepsRef = useRef<(HTMLElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  // A step is active while it crosses the viewport's middle band.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.i);
          if (i !== activeRef.current) {
            activeRef.current = i;
            setActive(i);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    stepsRef.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Tilt toward the cursor, eased; only with a mouse and motion allowed.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      stage.style.setProperty('--tilt-x', x.toFixed(3));
      stage.style.setProperty('--tilt-y', y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.01 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      tx = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * -7;
      ty = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 10;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="showreel" aria-label="Our apps" className="relative">
      <div className="mx-auto grid w-full max-w-[80rem] grid-cols-1 gap-[4vw] px-5 sm:px-8 s9:grid-cols-2">
        <div>
          {APPS.map((a, i) => {
            const name = a.title.split(':')[0];
            const s = SCREENS[a.slug];
            return (
              <article
                key={a.slug}
                ref={(el) => {
                  stepsRef.current[i] = el;
                }}
                data-i={i}
                className="flex flex-col justify-center gap-[22px] py-14 s9:min-h-[100svh] s9:py-20"
              >
                <div className="flex items-center gap-3.5 text-[15px] text-titanix-muted">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[11px]">
                    <Image src={a.icon!} alt="" fill sizes="48px" className="object-cover" />
                  </span>
                  {a.category}
                </div>
                <h3 className="text-[clamp(44px,5.4vw,80px)] font-light leading-[1.04] tracking-[-0.035em]">{name}</h3>
                <p className="max-w-[22ch] text-[clamp(20px,1.8vw,26px)] font-light leading-[1.3] tracking-[-0.02em]">
                  {a.caseStudy!.tagline}
                </p>
                <IPhone className="mt-4 w-[min(220px,58vw)] s9:hidden">
                  <PhoneScreens screens={s.screens} reel={s.reel} label={`${name} on iPhone`} sizes="220px" />
                </IPhone>
                <Link href={`/work/${a.slug}`} className="link-quiet self-start">
                  Read the case study <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        {/* Stage: the phone stays put while the steps scroll past. */}
        <div className="sticky top-0 hidden h-[100svh] items-center justify-center s9:flex" aria-hidden="true">
          <div ref={stageRef} className="iphone-stage">
            <IPhone style={{ height: 'min(74svh, 680px)' }}>
              {APPS.map((a, i) => {
                const s = SCREENS[a.slug];
                return (
                  <div
                    key={a.slug}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[900ms,1300ms] ${EASE} motion-reduce:transition-none ${
                      i === active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                    }`}
                  >
                    <PhoneScreens
                      screens={s.screens}
                      reel={s.reel}
                      label=""
                      playing={i === active}
                      priority={i === 0}
                      sizes="340px"
                    />
                  </div>
                );
              })}
            </IPhone>
          </div>
          <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-2">
            {APPS.map((a, i) => (
              <i
                key={a.slug}
                className={`block h-0.5 transition-[width,background-color] duration-[600ms] ${EASE} motion-reduce:transition-none ${
                  i === active ? 'w-10 bg-titanix-text' : 'w-[22px] bg-titanix-border'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
