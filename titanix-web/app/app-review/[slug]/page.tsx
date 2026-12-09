import type { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Reveal from '@/components/motion/Reveal';
import { GUIDES, getGuide } from '@/lib/guides';
import { SITE_URL } from '@/lib/site';
import { SAMPLE_AUDIT } from '@/lib/sampleAudit';

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    // Long titles go out without the " — Titanix Studio" suffix so search results don't cut them.
    title: g.title.length > 42 ? { absolute: g.title } : g.title,
    description: g.summary,
    alternates: { canonical: `/app-review/${g.slug}` },
    openGraph: { type: 'article', url: `${SITE_URL}/app-review/${g.slug}`, title: g.title, description: g.summary },
  };
}

const H2 = 'font-display text-2xl font-light tracking-[-0.03em] text-titanix-text sm:text-3xl';

export default async function GuidePage({ params }: { params: Params }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const i = GUIDES.indexOf(g);
  const next = GUIDES[(i + 1) % GUIDES.length];
  const url = `${SITE_URL}/app-review/${g.slug}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: g.title,
        description: g.summary,
        dateModified: g.checked,
        author: { '@id': `${SITE_URL}/#founder` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
        about: `App Store Review Guideline ${g.code}`,
      },
      {
        '@type': 'HowTo',
        name: `How to fix a guideline ${g.code} rejection`,
        step: g.fix.map((text, n) => ({ '@type': 'HowToStep', position: n + 1, text })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'App Review guides', item: `${SITE_URL}/app-review` },
          { '@type': 'ListItem', position: 2, name: `Guideline ${g.code}`, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Navbar />
      <main className="pt-24 sm:pt-28">
        <article className="section !pt-6">
          <div className="flex items-center justify-between border-b border-titanix-border pb-4">
            <Link href="/app-review" className="inline-flex items-center gap-1.5 text-sm text-titanix-muted transition-colors hover:text-titanix-text">
              <ArrowLeft size={15} /> All rejection guides
            </Link>
            <span className="tabular text-sm text-titanix-faint">Guideline {g.code}</span>
          </div>

          <header className="mx-auto mt-14 max-w-3xl">
            <p className="display tabular text-6xl text-titanix-faint sm:text-8xl">{g.code}</p>
            <Reveal as="h1" className="mt-6 font-display text-4xl font-light leading-[1.04] tracking-[-0.04em] sm:text-5xl">
              {g.title}
            </Reveal>
            <p className="mt-6 text-xl leading-relaxed text-titanix-muted">{g.summary}</p>
          </header>

          <div className="mx-auto mt-12 max-w-3xl space-y-12 text-lg leading-relaxed text-titanix-muted">
            <figure className="border-l border-titanix-text/25 pl-5">
              <blockquote className="text-titanix-text">“{g.quote}”</blockquote>
              <figcaption className="mt-2 text-sm text-titanix-faint">
                App Review Guidelines, {g.code} {g.name}
              </figcaption>
            </figure>

            <section>
              <h2 className={H2}>Why apps get rejected for it</h2>
              <ul className="mt-5 space-y-3">
                {g.causes.map((c) => (
                  <li key={c} className="grid grid-cols-[1.25rem_1fr]">
                    <span className="text-titanix-faint">×</span>
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={H2}>How to fix it</h2>
              <ol className="mt-5 space-y-3">
                {g.fix.map((f, n) => (
                  <li key={f} className="grid grid-cols-[2rem_1fr]">
                    <span className="tabular text-sm leading-[1.9] text-titanix-faint">{String(n + 1).padStart(2, '0')}</span>
                    {f}
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className={H2}>What to tell App Review</h2>
              <p className="mt-5">{g.reply}</p>
            </section>

            <section className="rounded-[28px] bg-titanix-light p-6 text-titanix-void sm:p-8">
              <p className="display text-3xl">Want a second pair of eyes before you resubmit?</p>
              <p className="mt-3 text-titanix-void/70">
                The App Launch Audit checks your app against {g.code} and every other common rejection reason, and gives you a READY / NOT
                READY report with the exact fixes within 48 hours.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/ship#order" className="inline-flex h-[52px] items-center gap-2.5 whitespace-nowrap rounded-full bg-titanix-void px-6 font-medium text-titanix-text transition-colors hover:bg-titanix-void/85">
                  Order the audit <ArrowRight size={16} />
                </Link>
                <Link href="/ship#rescue" className="inline-flex h-[52px] items-center gap-2.5 whitespace-nowrap rounded-full border border-titanix-void/20 px-6 font-medium transition-colors hover:border-titanix-void">
                  Built it with AI? App Rescue
                </Link>
                {SAMPLE_AUDIT.published && (
                  <Link href="/ship/sample-audit" className="inline-flex h-[52px] items-center gap-2.5 whitespace-nowrap rounded-full border border-titanix-void/20 px-6 font-medium transition-colors hover:border-titanix-void">
                    See a sample report
                  </Link>
                )}
              </div>
            </section>

            <p className="text-sm">
              Not affiliated with Apple. The guidelines change; the{' '}
              <a href="https://developer.apple.com/app-store/review/guidelines/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-titanix-text">
                full text on Apple&apos;s site
              </a>{' '}
              is what counts. Last checked{' '}
              {new Date(`${g.checked}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-3xl border-t border-titanix-border pt-8">
            <Link href={`/app-review/${next.slug}`} className="group flex items-center justify-between gap-6">
              <span>
                <span className="label">Next guide</span>
                <span className="mt-1 block font-display text-xl font-light tracking-[-0.03em] transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:translate-x-2.5">
                  {next.code} {next.name}
                </span>
              </span>
              <ArrowRight className="shrink-0 text-titanix-faint transition-all group-hover:translate-x-1 group-hover:text-titanix-text" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
