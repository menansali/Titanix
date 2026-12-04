'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Link } from 'next-view-transitions';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/data';

// iOS apps with screenshots, in portfolio order.
const APPS = PROJECTS.filter((p) => p.screenshots?.length && p.caseStudy);

const EASE = 'ease-[cubic-bezier(.19,1,.22,1)]';

/**
 * One full-height step per app on the left; on wide screens a flat phone
 * stays pinned on the right and crossfades to the screenshot of whichever
 * step spans the middle of the viewport. Under 900px the stage is dropped
 * and each step carries its own screenshot.
 */
export default function Showreel() {
  const stepsRef = useRef<(HTMLElement | null)[]>([]);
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

  return (
    <section id="showreel" aria-label="Our apps" className="relative">
      <div className="mx-auto grid w-full max-w-[80rem] grid-cols-1 gap-[4vw] px-5 sm:px-8 s9:grid-cols-2">
        <div>
          {APPS.map((a, i) => {
            const name = a.title.split(':')[0];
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
                <Image
                  src={a.screenshots![0]}
                  alt={`${name} screenshot`}
                  width={645}
                  height={1398}
                  sizes="240px"
                  className="mt-2.5 block h-auto w-[min(240px,62vw)] rounded-[28px] s9:hidden"
                />
                <Link href={`/work/${a.slug}`} className="link-quiet self-start">
                  Read the case study <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        {/* Stage: the phone stays put while the steps scroll past. */}
        <div className="sticky top-0 hidden h-[100svh] items-center justify-center s9:flex" aria-hidden="true">
          <div
            className="relative rounded-[52px] bg-[#1b1b19] p-[11px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
            style={{ height: 'min(72svh, 640px)', aspectRatio: '645 / 1398' }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[42px] bg-black">
              {APPS.map((a, i) => (
                <Image
                  key={a.slug}
                  src={a.screenshots![0]}
                  alt=""
                  fill
                  sizes="300px"
                  priority={i === 0}
                  className={`object-cover transition-[opacity,transform] duration-[1000ms,1400ms] ${EASE} motion-reduce:transition-none ${
                    i === active ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="absolute bottom-12 left-1/2 flex -translate-x-1/2 gap-2">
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
