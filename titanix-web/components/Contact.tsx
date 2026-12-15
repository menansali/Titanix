import { CONTACT } from '@/lib/data';
import ContactForm from './ContactForm';
import TrackedLink from './ui/TrackedLink';
import BookingLink from './ui/BookingLink';
import WordsUp from './home/WordsUp';

// What happens after you get in touch, so nobody has to guess.
const STEPS = [
  'Book a call or write, and tell us where the app or site is.',
  'We read what you have, then agree a fixed price before we begin.',
  'Weekly TestFlight builds until it’s live on the App Store.',
];

const CHANNELS = [
  { label: `Instagram ${CONTACT.instagram}`, href: CONTACT.instagramUrl, channel: 'instagram' },
  { label: 'LinkedIn', href: CONTACT.linkedinUrl, channel: 'linkedin' },
  { label: 'GitHub', href: CONTACT.githubUrl, channel: 'github' },
];

const Diagonal = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
    className="shrink-0 transition-transform duration-[600ms] ease-[cubic-bezier(.19,1,.22,1)] group-hover:-translate-y-[3px] group-hover:translate-x-[3px]"
  >
    <path d="M4 12L12 4M5 4h7v7" />
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-4 px-2 pb-2 pt-28 s6:px-3 s9:pt-40" aria-labelledby="contact-title">
      <div className="band-dark rounded-[28px] s6:rounded-[40px]">
      <div className="mx-auto w-full max-w-[90rem] px-5 py-20 sm:px-8 s9:py-28">
      <div className="grid grid-cols-1 items-end gap-[6vw] s9:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <h2 id="contact-title" className="display text-[clamp(44px,6.4vw,96px)]">
            <WordsUp text="Have an app or a site in mind?" />
          </h2>
          <ol className="mt-11 border-t border-titanix-border">
            {STEPS.map((s, i) => (
              <li key={s} className="grid grid-cols-[34px_minmax(0,1fr)] border-b border-titanix-border py-4 text-titanix-muted">
                <span className="tabular text-titanix-faint">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>

        <div>
          {CONTACT.booking.length > 0 && (
            <div id="book" className="grid scroll-mt-24 gap-2.5">
              {CONTACT.booking.map((b, i) => (
                <BookingLink
                  key={b.url}
                  href={b.url}
                  slot={b.label}
                  data-cursor="Book"
                  className={`group flex items-center justify-between gap-4 rounded-[20px] px-6 transition-colors duration-500 ease-[cubic-bezier(.19,1,.22,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-titanix-text focus-visible:ring-offset-2 focus-visible:ring-offset-titanix-void ${
                    i === 0
                      ? 'bg-titanix-text py-[26px] text-titanix-void hover:bg-titanix-text/85'
                      : 'bg-titanix-deep py-[18px] hover:bg-titanix-text/[0.12]'
                  }`}
                >
                  <span>
                    <strong className={`block font-normal tracking-[-0.02em] ${i === 0 ? 'text-[26px]' : 'text-[20px]'}`}>
                      {i === 0 ? `Book a ${b.label.replace(' ', '-')} call` : `Or ${b.label}`}
                    </strong>
                    <span className={`block text-[15px] ${i === 0 ? 'text-titanix-void/65' : 'text-titanix-muted'}`}>{b.note}</span>
                  </span>
                  <Diagonal />
                </BookingLink>
              ))}
            </div>
          )}
          <p className="mt-8 text-[15px] text-titanix-muted">Rather write?</p>
          <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[19px] tracking-[-0.01em]">
            <TrackedLink
              href={CONTACT.whatsappUrl}
              event="Contact clicked"
              props={{ channel: 'whatsapp' }}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet !text-titanix-text"
            >
              WhatsApp
            </TrackedLink>
            <TrackedLink
              href={`mailto:${CONTACT.email}`}
              event="Contact clicked"
              props={{ channel: 'email' }}
              className="link-quiet !text-titanix-text"
            >
              {CONTACT.email}
            </TrackedLink>
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {CHANNELS.map((c) => (
              <li key={c.channel}>
                <TrackedLink
                  href={c.href}
                  event="Contact clicked"
                  props={{ channel: c.channel }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-titanix-muted transition-colors duration-300 hover:text-titanix-text"
                >
                  {c.label}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 gap-10 border-t border-titanix-border pt-12 s9:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] s9:gap-[6vw]">
        <div>
          <h3 className="text-[clamp(28px,2.6vw,36px)] font-light leading-[1.1] tracking-[-0.03em]">Or send a brief.</h3>
          <p className="mt-4 max-w-[38ch] text-titanix-muted">
            A few details is plenty. We reply to every brief, usually the same day.
          </p>
        </div>
        <ContactForm />
      </div>
      </div>
      </div>
    </section>
  );
}
