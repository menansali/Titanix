import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { Glyph } from '@/components/Glyph';
import { Mark } from '@/components/Mark';
import { Scene } from '@/components/Scene';
import { Backdrop } from '@/components/Backdrop';
import { Magnetic, TiltTile, Wordmark } from '@/components/Motion';
import { SITES, STUDIO, siteByKey } from '@/lib/sites';

type Props = { params: Promise<{ site: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SITES.map((s) => ({ site: s.key }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const site = siteByKey((await params).site);
  if (!site) return {};
  const title = `${site.domain} · Наскоро`;
  return {
    metadataBase: new URL(`https://${site.domain}`),
    title,
    description: site.description,
    alternates: { canonical: '/' },
    icons: { icon: `/icons/${site.key}.svg`, apple: `/s/${site.key}/apple-icon` },
    openGraph: {
      type: 'website',
      url: `https://${site.domain}/`,
      siteName: site.domain,
      title,
      description: `${site.line} ${site.lineEn}`,
      locale: 'mk_MK',
      alternateLocale: ['en_US'],
    },
    twitter: { card: 'summary_large_image', title, description: `${site.line} ${site.lineEn}` },
  };
}

export default async function SitePage({ params }: Props) {
  const site = siteByKey((await params).site);
  if (!site) notFound();
  const [name, tld] = [site.domain.replace(/\.mk$/, ''), '.mk'];
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.domain,
    url: `https://${site.domain}/`,
    description: site.description,
    inLanguage: ['mk', 'en'],
    publisher: { '@type': 'Organization', name: STUDIO.name, url: STUDIO.url, email: STUDIO.email },
  };

  return (
    <div
      className="screen"
      style={{ '--accent': site.accent, '--accent-ink': site.accentInk } as CSSProperties}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Scene site={site} />
      <Backdrop site={site} />

      <header className="top">
        <a className="badge rise" href={STUDIO.url} style={{ '--i': 0 } as CSSProperties}>
          <Mark size={18} />
          <span>
            <span className="badge-dim">Проект на</span> Titanix Studio
          </span>
        </a>
        <a className="status rise" href={STUDIO.url} style={{ '--i': 1 } as CSSProperties}>
          titanix.studio <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main className="hero">
        <TiltTile>
          <Glyph site={site.key} size={44} />
        </TiltTile>

        <Wordmark name={name} tld={tld} />

        <p className="line rise" style={{ '--i': 3 } as CSSProperties}>
          {site.line}
        </p>
        <p className="line-en rise" style={{ '--i': 4 } as CSSProperties}>
          {site.lineEn}
        </p>

        <p className="chip rise" style={{ '--i': 5 } as CSSProperties}>
          <span className="dot" />
          Наскоро <span aria-hidden="true">·</span> Coming soon
        </p>

        <nav className="actions rise" style={{ '--i': 6 } as CSSProperties} aria-label="Titanix Studio">
          <Magnetic className="btn btn-primary" href={STUDIO.url}>
            <Mark size={16} />
            Titanix Studio
          </Magnetic>
          <Magnetic className="btn" href={STUDIO.booking} external>
            Закажи разговор
          </Magnetic>
          <Magnetic className="btn" href={`mailto:${STUDIO.email}?subject=${encodeURIComponent(site.domain)}`}>
            Контакт
          </Magnetic>
        </nav>
      </main>

      <footer className="foot">
        <span>
          Изработено од{' '}
          <a href={STUDIO.url}>
            Titanix Studio
          </a>
        </span>
        <span className="foot-dim">© {new Date().getFullYear()} {site.domain}</span>
      </footer>
    </div>
  );
}
