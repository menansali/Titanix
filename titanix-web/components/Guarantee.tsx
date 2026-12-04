import { Link } from 'next-view-transitions';
import { ArrowRight } from 'lucide-react';
import { OFFERS } from '@/lib/data';
import BookingLink from './ui/BookingLink';
import LiquidCanvas from './motion/LiquidCanvas';

/**
 * The approval guarantee as a rounded band over its own liquid field. The
 * wording is the `promise` of the Idea to App Store offer in lib/data.ts, so
 * it is written once. Renders nothing if no offer has a promise.
 */
export default function Guarantee() {
  const offer = OFFERS.find((o) => o.promise);
  if (!offer?.promise) return null;
  const [claim, ...rest] = offer.promise.split('. ');

  return (
    <section aria-labelledby="guarantee-title" className="section !pt-0">
      <div className="relative flex min-h-[440px] items-end overflow-hidden rounded-[36px] bg-titanix-deep p-[clamp(28px,5vw,64px)] md:min-h-[520px]">
        <LiquidCanvas tint="#D8D5CE" strength={1.05} t0={3} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(90deg, rgba(8,8,7,.75), rgba(8,8,7,.1) 75%)' }}
        />
        <div className="relative max-w-[640px]">
          <p className="mb-[18px] text-[15px] text-titanix-text/80">The guarantee, on {offer.title}</p>
          <h2 id="guarantee-title" className="text-[clamp(40px,5.8vw,84px)] font-light leading-[1.04] tracking-[-0.035em]">
            {claim.replace(/\.$/, '')}.
          </h2>
          {rest.length > 0 && <p className="mt-[18px] max-w-[40ch] text-[19px] text-titanix-text/80">{rest.join('. ')}</p>}
          <div className="mt-[30px] flex flex-wrap items-center gap-x-[26px] gap-y-4">
            <BookingLink href={offer.cta.href} slot={`guarantee-${offer.cta.href.split('/').pop()}`} className="btn-primary">
              {offer.cta.label}
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </BookingLink>
            <Link href={`/ship#${offer.id}`} className="link-quiet">
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
