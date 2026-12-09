import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ViewTransitions } from 'next-view-transitions';
import { PILLARS, PROJECTS, CONTACT, FOUNDER, OFFERS } from '@/lib/data';
import { GUIDES } from '@/lib/guides';
import { NOTES } from '@/lib/notes';
import { SITE_URL, SITE_NAME } from '@/lib/site';
import SmoothScroll from '@/components/motion/SmoothScroll';
import Cursor from '@/components/motion/Cursor';
import CommandPalette, { type PaletteItem } from '@/components/CommandPalette';
import './globals.css';

// Inter for text, Inter Tight (medium, tight tracking) for display type.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const tight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-tight',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  // Only code blocks in notes use it; don't hold the first paint for it.
  preload: false,
});

const SITE_TITLE = 'Titanix Studio: iOS apps and websites, designed and built';
const SITE_DESCRIPTION =
  'Titanix Studio is a designer and a developer. We design and build iOS apps and websites: five apps of our own on the App Store, websites and web apps for businesses, and yours, from an idea or a stuck AI-built app to a live, paying product.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s — Titanix Studio',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'iOS app studio', 'App Store rejection', 'App Review help', 'AI-built app to App Store',
    'Lovable app App Store', 'Rork app App Store', 'Swift', 'SwiftUI', 'product studio',
    'IoT companion app', 'LoRa', 'embedded firmware', 'web design studio', 'website development', 'Titanix', 'Titanix Studio',
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'technology',
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': [{ url: '/notes/feed.xml', title: 'Titanix Studio Notes' }] },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_US',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // Google Search Console HTML-tag verification. Paste the token from
  // Search Console → URL-prefix property → "HTML tag" method, then redeploy.
  // verification: { google: 'YOUR_GOOGLE_VERIFICATION_TOKEN' },
};

export const viewport: Viewport = {
  themeColor: '#F2F2EF',
};

// Structured data for search engines and AI answer engines (SEO + GEO).
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ['Titanix', 'Titanix Development'],
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
        width: 1024,
        height: 1024,
      },
      description: SITE_DESCRIPTION,
      foundingDate: '2021',
      founder: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#founder`,
        name: FOUNDER.name,
        jobTitle: FOUNDER.role,
        image: `${SITE_URL}${FOUNDER.photo}`,
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'South East European University' },
        sameAs: [FOUNDER.linkedin, FOUNDER.github, 'https://apps.apple.com/developer/menan-sali/id1868946895'],
      },
      email: CONTACT.email,
      telephone: CONTACT.whatsapp,
      sameAs: [CONTACT.instagramUrl],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: CONTACT.email,
        telephone: CONTACT.whatsapp,
        availableLanguage: ['English'],
      },
      areaServed: 'Worldwide',
      knowsAbout: [
        'iOS development', 'Swift', 'SwiftUI', 'App Store Review Guidelines',
        'App Store launch', 'IoT systems', 'embedded firmware', 'LoRa', 'Next.js',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: [
          ...OFFERS.map((o) => ({
            '@type': 'Offer',
            url: `${SITE_URL}/ship#${o.id}`,
            itemOffered: { '@type': 'Service', name: o.title, description: o.summary },
          })),
          ...PILLARS.map((p) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: p.title, description: p.description },
          })),
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#portfolio`,
      name: 'Titanix Studio portfolio',
      itemListElement: PROJECTS.filter((p) => p.status === 'Shipped').map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: p.title,
          description: p.description,
          applicationCategory: p.category,
          author: { '@id': `${SITE_URL}/#organization` },
          ...(p.icon ? { image: `${SITE_URL}${p.icon}` } : {}),
          ...(p.caseStudy ? { mainEntityOfPage: `${SITE_URL}/work/${p.slug}` } : {}),
          ...(p.url ? { url: p.url, installUrl: p.url } : {}),
        },
      })),
    },
  ],
};

// Everything the ⌘K palette can jump to. Built here so only labels and links reach the client.
const paletteItems: PaletteItem[] = [
  ...CONTACT.booking.map((b) => ({ group: 'Actions', label: `Book a ${b.label} call`, hint: b.note, href: b.url, keywords: 'calendar meeting cal' })),
  { group: 'Actions', label: 'Check my app’s rejection risk', hint: 'Free', href: '/app-review/check', keywords: 'will my app get rejected quiz test' },
  { group: 'Actions', label: 'Rescue an AI-built app', hint: 'App Rescue', href: '/ship#rescue-form', keywords: 'lovable rork bolt cursor stuck rejected fix' },
  { group: 'Actions', label: 'Order the App Launch Audit', hint: '48 hours', href: '/ship#order', keywords: 'review check' },
  { group: 'Actions', label: 'Send a project brief', href: '/#contact', keywords: 'contact form start' },
  { group: 'Actions', label: `Email ${CONTACT.email}`, href: `mailto:${CONTACT.email}`, keywords: 'mail' },
  { group: 'Pages', label: 'Work', href: '/#work', keywords: 'index portfolio projects' },
  { group: 'Pages', label: 'Offers', hint: OFFERS.map((o) => o.title).join(' · '), href: '/#offers', keywords: 'pricing services' },
  { group: 'Pages', label: 'How we ship', href: '/ship', keywords: 'process launch steps faq' },
  { group: 'Pages', label: 'App Review rejection guides', href: '/app-review', keywords: 'rejected guideline apple' },
  { group: 'Pages', label: 'Hardware + app', href: '/hardware', keywords: 'iot firmware lora sensors device bluetooth' },
  { group: 'Pages', label: 'Studio', href: '/#studio', keywords: 'founder about team' },
  { group: 'Pages', label: 'Notes', href: '/notes', keywords: 'blog writing' },
  { group: 'Pages', label: 'Contact', href: '/#contact' },
  ...PROJECTS.filter((p) => p.caseStudy).map((p) => ({
    group: 'Case studies',
    label: p.title,
    hint: p.category.split(' · ')[0],
    href: `/work/${p.slug}`,
    keywords: `${p.category} ${p.tech.join(' ')}`,
  })),
  ...GUIDES.map((g) => ({ group: 'Rejection guides', label: g.name, hint: g.code, href: `/app-review/${g.slug}`, keywords: `guideline ${g.title}` })),
  ...NOTES.map((n) => ({ group: 'Notes', label: n.title, href: `/notes/${n.slug}`, keywords: n.tags.join(' ') })),
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransitions>
      <html lang="en" className={`${inter.variable} ${tight.variable} ${mono.variable}`}>
        <body className="font-sans antialiased">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
          <noscript>
            <style>{'[data-reveal]{visibility:visible}'}</style>
          </noscript>
          <div className="relative">{children}</div>
          <Cursor />
          <CommandPalette items={paletteItems} />
          <SmoothScroll />
          <Analytics />
          <SpeedInsights />
        </body>
      </html>
    </ViewTransitions>
  );
}
