import { Link } from 'next-view-transitions';
import { ArrowRight } from 'lucide-react';
import { CONTACT, PROJECTS, SITES } from '@/lib/data';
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
export default function Hero() {
  const onStore = PROJECTS.filter((p) => p.icon && p.url?.includes('apps.apple.com'));
  const apps = WORDS[onStore.length] ?? String(onStore.length);
  const sites = (WORDS[LIVE_SITES] ?? String(LIVE_SITES)).toLowerCase();

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="hero-fade absolute right-0 top-0 -z-10 h-[50svh] w-full s9:bottom-0 s9:h-auto s9:w-[68%]">
        <HeroPlane columns={planeColumns()} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[200px] bg-gradient-to-t from-titanix-void to-transparent" />
      {/* Keeps the nav links readable over the wall. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[140px] bg-gradient-to-b from-titanix-void via-titanix-void/80 to-transparent" />

      <div className="mx-auto flex w-full max-w-[90rem] flex-col justify-end px-5 pb-12 pt-[46svh] s9:min-h-[100svh] s9:pt-[132px] sm:px-8 s9:justify-center s9:pb-24">
        <p className="fade-in mb-7 text-[15px] text-titanix-muted" style={{ animationDelay: '0.1s' }}>
          Design and development studio · {CONTACT.city}, since 2021
        </p>

        <h1
          id="hero-title"
          className="display max-w-[13ch] text-[clamp(50px,6.6vw,112px)] !leading-[0.95]"
        >
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="rise">Apps and websites,</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="rise text-titanix-muted" style={{ animationDelay: '0.08s' }}>
              built by two people.
            </span>
          </span>
        </h1>

        <p
          className="fade-in mt-8 max-w-[44ch] text-[clamp(18px,1.4vw,20px)] leading-[1.55] text-titanix-muted"
          style={{ animationDelay: '0.4s' }}
        >
          A designer and a developer. {apps} apps of our own on the App Store, {sites} websites live for businesses, and
          yours next: from an idea, or an AI-built app that&apos;s stuck, to a live product.
        </p>

        <div className="fade-in mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '0.55s' }}>
          <a href="#contact" className="btn-primary" data-cursor="Let’s talk">
            Start a project
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <a href="#work" className="btn-ghost bg-titanix-void/70 backdrop-blur-sm">
            See the work
          </a>
        </div>

        <div className="fade-in mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]" style={{ animationDelay: '0.7s' }}>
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
