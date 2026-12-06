import { Link } from 'next-view-transitions';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { OFFERS, RESCUE_CASE } from '@/lib/data';
import BookingLink from './ui/BookingLink';

/** A cal.com href opens the booking modal; anything else is a normal link. */
function Action({ label, href, id, className }: { label: string; href: string; id: string; className: string }) {
  if (href.startsWith('https://cal.com/'))
    return (
      <BookingLink href={href} slot={`${id}-${href.split('/').pop()}`} data-cursor="Book" className={className}>
        {label} <ArrowUpRight size={16} aria-hidden="true" />
      </BookingLink>
    );
  return (
    <Link href={href} className={className}>
      {label} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

const COUNT = ['', 'One way', 'Two ways', 'Three ways', 'Four ways'];

// The one light tile: the offer most people arrive for.
const LIGHT = 'rescue';

/**
 * The fixed offers as three tiles. Used on the home page and on /ship
 * (where `more` is off, since you're already on the details page).
 * The home page turns `promise` off because the guarantee gets its own band
 * right after (see Guarantee). `n` is accepted for older callers and unused.
 */
export default function Offers({ more = true, promise = true }: { n?: string; more?: boolean; promise?: boolean }) {
  return (
    <section id="offers" className="section !pt-0" aria-labelledby="offers-title">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-x-[60px] gap-y-6">
        <h2 id="offers-title" className="display text-[clamp(36px,4.6vw,64px)]">
          {`${COUNT[OFFERS.length] ?? 'Ways'} to start.`}
        </h2>
        <p className="max-w-[38ch] text-titanix-muted">
          All fixed price, agreed before we begin. Already built something that&apos;s stuck? Start with the rescue.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 s9:grid-cols-3">
        {OFFERS.map((o) => {
          const light = o.id === LIGHT;
          const quiet = light
            ? 'link-quiet !border-[rgba(11,11,10,.2)] !text-[rgba(11,11,10,.7)] hover:!border-titanix-void hover:!text-titanix-void'
            : 'link-quiet';
          return (
            <article
              key={o.id}
              id={o.id}
              className={`flex scroll-mt-24 flex-col gap-[18px] rounded-[28px] px-8 pb-8 pt-[34px] s9:min-h-[440px] ${
                light ? 'bg-titanix-light text-titanix-void' : 'bg-titanix-deep'
              }`}
            >
              <p className={`flex justify-between gap-4 text-sm ${light ? 'text-[rgba(11,11,10,.55)]' : 'text-titanix-faint'}`}>
                <span>{o.time}</span>
                {o.from && <span className="tabular">From {o.from}</span>}
              </p>
              <h3 className="text-[34px] font-light leading-[1.04] tracking-[-0.03em]">{o.title}</h3>
              <p className={light ? 'text-[rgba(11,11,10,.66)]' : 'text-titanix-muted'}>{o.summary}</p>

              {promise && o.promise && (
                <p className={`border-t pt-3.5 ${light ? 'border-[rgba(11,11,10,.12)]' : 'border-titanix-border'}`}>
                  <span className="block text-xl font-normal tracking-[-0.02em]">{o.promise.split('. ')[0]}.</span>
                  <span className={`mt-1 block text-[15px] ${light ? 'text-[rgba(11,11,10,.66)]' : 'text-titanix-muted'}`}>
                    {o.promise.split('. ').slice(1).join('. ')}
                  </span>
                </p>
              )}

              <div className="flex-1" />

              <details
                className={`group border-t pt-3.5 text-[15px] ${
                  light ? 'border-[rgba(11,11,10,.12)] text-[rgba(11,11,10,.66)]' : 'border-titanix-border text-titanix-muted'
                }`}
              >
                <summary className="flex min-h-7 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                  What&apos;s included
                  <span
                    aria-hidden="true"
                    className="text-xl leading-none transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <ul className="mt-2.5 grid list-disc gap-1.5 pl-[18px]">
                  {o.includes.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </details>

              <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5">
                <Action
                  {...o.cta}
                  id={o.id}
                  className={
                    light
                      ? 'btn-primary !bg-titanix-void !text-titanix-text hover:!bg-[#333] focus-visible:!ring-titanix-void focus-visible:!ring-offset-titanix-light'
                      : 'btn-ghost'
                  }
                />
                {o.alt && <Action {...o.alt} id={o.id} className={quiet} />}
                {more && (
                  <Link href={`/ship#${o.id}`} className={quiet}>
                    How it works
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {RESCUE_CASE && (
        <figure className="m-0 mt-2.5 grid gap-6 rounded-[28px] bg-titanix-deep px-8 py-8 s9:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] s9:gap-12">
          <figcaption className="text-sm text-titanix-faint">A recent rescue · {RESCUE_CASE.app}</figcaption>
          <div>
            <p className="text-[clamp(24px,2.4vw,34px)] font-light leading-[1.15] tracking-[-0.03em]">
              <span className="text-titanix-muted">{RESCUE_CASE.before}.</span> {RESCUE_CASE.after}.
            </p>
            <p className="mt-4 max-w-[58ch] text-titanix-muted">{RESCUE_CASE.what}</p>
          </div>
        </figure>
      )}

      <p className="mt-10 flex flex-col gap-3 text-titanix-muted sm:flex-row sm:items-baseline sm:justify-between">
        <span>Building a physical product? We write the firmware and the app that pairs with it.</span>
        <Link href="/hardware" className="link-quiet self-start">
          Hardware + app <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </p>
    </section>
  );
}
