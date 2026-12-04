import { Link } from 'next-view-transitions';
import { getRatings, getReviews } from '@/lib/appstore';
import Reveal from './motion/Reveal';

const COUNTRY: Record<string, string> = {
  US: 'United States', GB: 'United Kingdom', DE: 'Germany', FR: 'France', IT: 'Italy', ES: 'Spain', NL: 'Netherlands',
  CH: 'Switzerland', AT: 'Austria', SE: 'Sweden', MK: 'North Macedonia', AL: 'Albania', XK: 'Kosovo', RS: 'Serbia',
  EE: 'Estonia', TR: 'Türkiye', AE: 'UAE', SA: 'Saudi Arabia', CA: 'Canada', AU: 'Australia',
};

/**
 * One real App Store review, fetched live, run large, with the rating as the
 * supporting line. Renders nothing without data.
 */
export default async function Proof() {
  const [ratings, all] = await Promise.all([getRatings(), getReviews()]);
  if (!ratings && !all.length) return null;
  const r = all[0];
  const stars = r ? Math.round(r.rating) : 0;

  return (
    <section aria-label="App Store review" className="section !pt-0">
      <p className="label mb-[18px]">From the App Store</p>

      {r && (
        <Reveal
          as="blockquote"
          className="m-0 max-w-[28ch] text-[clamp(30px,3.6vw,52px)] font-light leading-[1.15] tracking-[-0.03em]"
        >
          “{r.body}”
        </Reveal>
      )}

      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-titanix-muted">
        {r && (
          <>
            <span className="tracking-[2px] text-titanix-text" aria-label={`${stars} out of 5 stars`}>
              {'★'.repeat(stars)}
              <span className="text-titanix-faint">{'★'.repeat(5 - stars)}</span>
            </span>
            <span>
              {r.author}, App Store {COUNTRY[r.country] ?? r.country}, on{' '}
              <Link href={`/work/${r.slug}`} className="link-quiet">
                {r.project.split(':')[0]}
              </Link>
            </span>
          </>
        )}
        {ratings && (
          <span className="tabular">
            {ratings.average.toFixed(1)}★ across {ratings.count} ratings, pulled live from Apple
          </span>
        )}
      </div>
    </section>
  );
}
