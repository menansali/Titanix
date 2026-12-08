/*
 * The five .mk domains this project serves. One Vercel project, every
 * domain attached; middleware.ts picks the site from the Host header.
 * Copy stays deliberately vague: nothing here promises a product, price or
 * date. tobacco.mk has its own site and is not part of this project.
 */

export type SiteKey = 'torta' | 'plac' | 'tel' | 'more' | 'vila';

export interface Site {
  key: SiteKey;
  domain: string;
  /** Macedonian line under the wordmark. */
  line: string;
  /** The same idea in English, set smaller. */
  lineEn: string;
  /** For <meta description>. */
  description: string;
  /** Wallpaper: base colour and three blob colours, like the titanix.dev hub. */
  base: string;
  blobs: [string, string, string];
  /** Light accent for the chip dot, focus rings and the wordmark suffix. */
  accent: string;
  /** Ink used on the accent button. */
  accentInk: string;
}

export const SITES: Site[] = [
  {
    key: 'torta',
    domain: 'torta.mk',
    line: 'Нешто слатко се подготвува.',
    lineEn: 'Something sweet is in the oven.',
    description: 'torta.mk: нешто слатко се подготвува. Наскоро. Something sweet is in the oven, coming soon.',
    base: '#26121c',
    blobs: ['#ff7aa8', '#ffcf9e', '#c2415f'],
    accent: '#ffc2d4',
    accentInk: '#3a0f1f',
  },
  {
    key: 'plac',
    domain: 'plac.mk',
    line: 'Простор за нешто ново.',
    lineEn: 'Ground for something new.',
    description: 'plac.mk: простор за нешто ново. Наскоро. Ground for something new, coming soon.',
    base: '#121a12',
    blobs: ['#8fb35a', '#d9b26f', '#2f6e45'],
    accent: '#d6ec9f',
    accentInk: '#17250f',
  },
  {
    key: 'tel',
    domain: 'tel.mk',
    line: 'Наскоро на линија.',
    lineEn: 'On the line soon.',
    description: 'tel.mk: наскоро на линија. On the line soon.',
    base: '#0d1124',
    blobs: ['#4d7cff', '#8a63ff', '#2fb8d6'],
    accent: '#b4c6ff',
    accentInk: '#0d1640',
  },
  {
    key: 'more',
    domain: 'more.mk',
    line: 'Бранот доаѓа.',
    lineEn: 'A wave is on its way.',
    description: 'more.mk: бранот доаѓа. Наскоро. A wave is on its way, coming soon.',
    base: '#051c26',
    blobs: ['#22b2c0', '#1d5fa8', '#e8c98e'],
    accent: '#a6eaef',
    accentInk: '#06303a',
  },
  {
    key: 'vila',
    domain: 'vila.mk',
    line: 'Место за одмор, наскоро.',
    lineEn: 'A place to stay, soon.',
    description: 'vila.mk: место за одмор, наскоро. A place to stay, coming soon.',
    base: '#20130d',
    blobs: ['#d9744a', '#f2b45c', '#6f8447'],
    accent: '#ffd3a1',
    accentInk: '#3b1a08',
  },
];

export const siteByKey = (key: string) => SITES.find((s) => s.key === key);

/** Host header → site, ignoring `www.` and a port. */
export const siteByHost = (host: string | null) => {
  const h = (host ?? '').toLowerCase().replace(/:\d+$/, '').replace(/^www\./, '');
  return SITES.find((s) => s.domain === h);
};

export const STUDIO = {
  name: 'Titanix Studio',
  url: 'https://www.titanix.studio',
  email: 'hello@titanix.studio',
  booking: 'https://cal.com/titanix/15min',
};
