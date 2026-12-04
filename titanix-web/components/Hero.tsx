import Image from 'next/image';
import { Link } from 'next-view-transitions';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/data';
import { getRatings } from '@/lib/appstore';

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

/**
 * Bottom-aligned hero over the liquid field, darkened on the left and at the
 * bottom so the type sits on black. The headline animates with pure CSS
 * (`.rise`) because it is the LCP element. The rating line is live from
 * Apple (cached) and drops out if Apple is down.
 */
export default async function Hero() {
  const onStore = PROJECTS.filter((p) => p.icon && p.url?.includes('apps.apple.com'));
  const count = WORDS[onStore.length] ?? String(onStore.length);
  const ratings = await getRatings();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="flex min-h-[100svh] flex-col justify-end pb-9 pt-[140px] s6:pb-14"
      style={{
        background:
          'linear-gradient(90deg, rgba(8,8,7,.82) 0%, rgba(8,8,7,.55) 45%, rgba(8,8,7,0) 80%), linear-gradient(0deg, rgba(8,8,7,.6), rgba(8,8,7,0) 40%)',
      }}
    >
      <div className="mx-auto w-full max-w-[80rem] px-5 sm:px-8">
        <h1
          id="hero-title"
          className="max-w-[11.5ch] overflow-hidden pb-[0.06em] text-[clamp(52px,8.4vw,124px)] font-light leading-[0.98] tracking-[-0.045em]"
        >
          <span className="rise">
            {count} apps live. Yours is next.
          </span>
        </h1>

        <p
          className="fade-in mt-7 max-w-[40ch] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-titanix-text/[0.78]"
          style={{ animationDelay: '0.45s' }}
        >
          Titanix is two people, a designer and a developer. We build, ship and keep updating our own iOS apps,
          and we do the same for yours: from an idea, or an AI-built app that&apos;s stuck, through App Review to a
          paying product.
        </p>

        <div className="fade-in mt-9 flex flex-wrap items-center gap-x-[26px] gap-y-[18px]" style={{ animationDelay: '0.6s' }}>
          <a href="#contact" className="btn-primary">
            Start a project
            <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <Link href="/ship#rescue" className="link-quiet">
            Built it with AI? Rescue it
          </Link>
          <Link href="/app-review/check" className="link-quiet">
            Check your app&apos;s rejection risk, free
          </Link>
        </div>

        <div
          className="fade-in mt-12 flex flex-wrap items-center justify-between gap-3.5 border-t border-titanix-border pt-6 s6:mt-[72px]"
          style={{ animationDelay: '0.8s' }}
        >
          <ul className="flex flex-wrap gap-3.5" aria-label="Our apps on the App Store">
            {onStore.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  aria-label={p.title}
                  title={p.title.split(':')[0]}
                  className="relative block h-[52px] w-[52px] overflow-hidden rounded-[12px] transition-transform duration-700 ease-[var(--ease)] hover:-translate-y-1.5 hover:-rotate-3 s6:h-16 s6:w-16 s6:rounded-[15px]"
                >
                  <Image src={p.icon!} alt="" fill sizes="64px" className="object-cover" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="tabular text-[15px] text-titanix-faint">
            Live on the App Store
            {ratings && (
              <>
                {' '}
                · {ratings.average.toFixed(1)}★ across {ratings.count} ratings
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
