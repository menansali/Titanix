import Image from 'next/image';
import { Link } from 'next-view-transitions';
import { ArrowRight } from 'lucide-react';
import type { Ratings } from '@/lib/appstore';
import BookingLink from './ui/BookingLink';
import { CONTACT, SITES } from '@/lib/data';
import { SCREENS } from '@/lib/screens';
import { LIVE_SITES } from '@/lib/work';
import HeroPlane, { type PlaneTile } from './home/HeroPlane';

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

/** Five columns that alternate website captures and raw app screens. */
function planeColumns(): PlaneTile[][] {
  const sites: PlaneTile[] = ['/sites/skeniraj.jpg', ...SITES.map((s) => s.shot)].map((src) => ({ src, kind: 'site' }));
  const phones: PlaneTile[] = [];
  for (let i = 0; i < 5; i++) for (const s of Object.values(SCREENS)) if (s.screens[i]) phones.push({ src: s.screens[i], kind: 'phone' });
  const cols: PlaneTile[][] = [[], [], [], [], []];
  let si = 0;
  let pi = 0;
  for (let c = 0; c < cols.length; c++) {
    for (let r = 0; r < 4; r++) {
      const site = (c + r) % 2 === 0;
      cols[c].push(site ? sites[si++ % sites.length] : phones[pi++ % phones.length]);
    }
  }
  return cols;
}

/**
 * Light hero: the headline on the left, the tilted wall of real work behind
 * it on the right. The headline animates with pure CSS (`.rise`) because it
 * is the LCP element; everything else follows it in.
 */
export default function Hero({ ratings, icons }: { ratings: Ratings | null; icons: { slug: string; src: string; title: string }[] }) {
  const apps = WORDS[icons.length] ?? String(icons.length);
  const call = CONTACT.booking[0];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="hero-fade absolute right-0 top-0 -z-10 h-[40svh] w-full s9:bottom-0 s9:h-auto s9:w-[68%]">
        <HeroPlane columns={planeColumns()} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[200px] bg-gradient-to-t from-titanix-void to-transparent" />
      {/* Calms the wall behind the headline and intro on wide screens. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[62%] bg-gradient-to-r from-titanix-void from-55% to-transparent s9:block" />
      {/* Keeps the nav links readable over the wall. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[140px] bg-gradient-to-b from-titanix-void via-titanix-void/80 to-transparent" />

      <div className="mx-auto flex w-full max-w-[90rem] flex-col justify-end px-5 pb-12 pt-[34svh] s9:min-h-[100svh] s9:pt-[132px] sm:px-8 s9:justify-center s9:pb-24">
        <p className="fade-in mb-5 text-[15px] text-titanix-muted s9:mb-7" style={{ animationDelay: '0.1s' }}>
          <span className="hidden s6:inline">Design and development studio · </span>
          {CONTACT.city}, since 2021
        </p>

        <h1
          id="hero-title"
          className="display max-w-[13ch] text-[clamp(50px,6.6vw,112px)] !leading-[0.95]"
        >
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="rise">Apps and websites,</span>{' '}
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="rise text-titanix-muted" style={{ animationDelay: '0.08s' }}>
              built by two people.
            </span>
          </span>
        </h1>

        <p
          className="fade-in mt-6 max-w-[42ch] text-[clamp(17px,1.4vw,20px)] leading-[1.55] text-titanix-muted s9:mt-8"
          style={{ animationDelay: '0.4s' }}
        >
          A designer and a developer. We design and build iOS apps and websites, and take stuck AI-built apps through
          App Review to a paying product.
        </p>

        <div className="fade-in mt-7 flex flex-wrap items-center gap-3 s9:mt-9" style={{ animationDelay: '0.55s' }}>
          {call ? (
            <BookingLink href={call.url} slot={`${call.label}-hero`} className="btn-primary" data-cursor="Book">
              Book a 15-min call
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </BookingLink>
          ) : (
            <a href="#contact" className="btn-primary" data-cursor="Let’s talk">
              Start a project
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          )}
          <a href="#work" className="btn-ghost bg-titanix-void/70 backdrop-blur-sm">
            See the work
          </a>
        </div>

        {/* Proof, from live data only: our App Store apps, their live rating, the live sites. */}
        <div className="fade-in mt-8 flex flex-wrap items-center gap-x-4 gap-y-3" style={{ animationDelay: '0.65s' }}>
          <ul className="flex -space-x-2">
            {icons.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/work/${a.slug}`}
                  title={a.title}
                  className="relative block h-9 w-9 overflow-hidden rounded-[10px] ring-2 ring-titanix-void transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] hover:-translate-y-1"
                >
                  <Image src={a.src} alt={a.title} fill sizes="36px" className="object-cover" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="tabular text-[15px] text-titanix-muted">
            {ratings ? (
              <>
                <span className="text-titanix-text">{ratings.average.toFixed(1)}★</span> from {ratings.count} App Store ratings
              </>
            ) : (
              <>{apps} apps on the App Store</>
            )}
            <span className="mx-2 text-titanix-faint">·</span>
            {LIVE_SITES} websites live
          </p>
        </div>

        <div className="fade-in mt-6 hidden flex-wrap gap-x-6 gap-y-2 text-[15px] s6:flex" style={{ animationDelay: '0.75s' }}>
          <Link href="/ship#rescue" className="link-quiet">
            Built it with AI? Rescue it
          </Link>
          <Link href="/app-review/check" className="link-quiet">
            Check your app&apos;s rejection risk, free
          </Link>
        </div>
      </div>
    </section>
  );
}
