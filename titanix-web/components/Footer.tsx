import { Link } from 'next-view-transitions';
import { CONTACT, PROJECTS } from '@/lib/data';
import LiquidCanvas from './motion/LiquidCanvas';
import BookingLink from './ui/BookingLink';
import LocalTime from './ui/LocalTime';

const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'How we ship', href: '/ship' },
  { label: 'Offers', href: '/#offers' },
  { label: 'Rejection guides', href: '/app-review' },
  { label: 'Rejection-risk check', href: '/app-review/check' },
  { label: 'Hardware + app', href: '/hardware' },
  { label: 'Studio', href: '/#studio' },
  { label: 'Notes', href: '/notes' },
  { label: 'Contact', href: '/#contact' },
];

const ELSEWHERE = [
  { label: 'Instagram', href: CONTACT.instagramUrl },
  { label: 'LinkedIn', href: CONTACT.linkedinUrl },
  { label: 'GitHub', href: CONTACT.githubUrl },
  { label: 'WhatsApp', href: CONTACT.whatsappUrl },
  { label: 'Notes RSS', href: '/notes/feed.xml' },
];

const quiet = 'text-titanix-muted transition-colors duration-300 hover:text-titanix-text';

/**
 * The wordmark is white type multiplied over its own liquid field, so the
 * field only shows through the letters. Under it: the address, call slots,
 * every page, and the studio's local time.
 */
export default function Footer() {
  const products = PROJECTS.filter((p) => p.caseStudy);
  return (
    <footer className="relative pb-[84px] pt-10">
      <div className="mx-auto w-full max-w-[80rem] px-5 sm:px-8">
        <div aria-hidden="true" className="relative isolate mb-10 overflow-hidden rounded-[36px] bg-[#2a2926]">
          <LiquidCanvas tint="#E6E3DC" strength={1.7} t0={7} />
          <div
            className="relative select-none bg-[#0B0B0A] pb-[3.2vw] pt-[4vw] text-center text-[19.2vw] font-semibold leading-[0.8] tracking-[-0.065em] text-white mix-blend-multiply"
            style={{ fontVariationSettings: '"wdth" 112' }}
          >
            TITANIX
          </div>
        </div>

        <div className="grid gap-12 text-[15px] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <a
              href={`mailto:${CONTACT.email}`}
              data-cursor="Write"
              className="text-[clamp(22px,2.2vw,30px)] font-light tracking-[-0.02em] text-titanix-text underline decoration-titanix-border decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-titanix-text"
            >
              {CONTACT.email}
            </a>
            {CONTACT.booking.length > 0 && (
              <p className="mt-4 text-titanix-muted">
                Or book a call:{' '}
                {CONTACT.booking.map((b, i) => (
                  <span key={b.url}>
                    {i > 0 && ' · '}
                    <BookingLink href={b.url} slot={b.label} className="text-titanix-text transition-colors hover:text-white">
                      {b.label}
                    </BookingLink>
                  </span>
                ))}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {[
              { title: 'Site', items: NAV.map((n) => ({ ...n, internal: true })) },
              { title: 'Products', items: products.map((p) => ({ label: p.title.split(':')[0], href: `/work/${p.slug}`, internal: true })) },
              { title: 'Elsewhere', items: ELSEWHERE.map((e) => ({ ...e, internal: e.href.startsWith('/') })) },
            ].map((col) => (
              <div key={col.title}>
                <h2 className="text-[15px] text-titanix-faint">{col.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.items.map((l) => (
                    <li key={l.href}>
                      {l.internal ? (
                        l.href.endsWith('.xml') ? (
                          <a href={l.href} className={quiet}>
                            {l.label}
                          </a>
                        ) : (
                          <Link href={l.href} className={quiet}>
                            {l.label}
                          </Link>
                        )
                      ) : (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className={quiet}>
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 text-[15px] text-titanix-muted">
          <span className="flex flex-wrap items-center gap-x-2">
            © {new Date().getFullYear()} Titanix ·
            <LocalTime />
          </span>
          <a href="#top" className={quiet}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
