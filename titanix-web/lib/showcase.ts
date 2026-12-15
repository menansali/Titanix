import { PROJECTS, SITES } from './data';
import { SCREENS } from './screens';
import { kindOf, type Kind } from './work';
import type { AppLive } from './appstore';

/**
 * Everything the home page's "Selected work" shows, in one list: large media
 * cards first (in `FEATURED` order), then plain text rows for the rest.
 * Built on the server; only these plain objects reach the client.
 */
export interface ShowItem {
  key: string;
  kind: Kind;
  title: string;
  /** One sentence under the title (cards) or after it (rows). */
  line: string;
  /** Small caption, e.g. "iOS app" or "Website · Home cleaning". */
  meta: string;
  href?: string;
  external?: boolean;
  /** Shown instead of a link arrow, e.g. "Offline", "Lab". */
  note?: string;
  icon?: string;
  /** Pale backdrop for the media, from the app's own colour. */
  tint?: string;
  /** Two raw app screens, or one website capture. */
  phones?: string[];
  shot?: string;
  /** One real result under the line: live rating and version for apps, the live address for sites. */
  outcome?: string;
  /** Shown as a large media card rather than a text row. */
  card?: boolean;
}

/** Cards, in order. Everything else becomes a text row. */
const FEATURED = ['lovly', 'sade', 'memopix', 'aer', 'tookt', 'pawtumi', 'zaharieski', 'skeniraj', 'tevekkul-vakti'];

/** Short card sentences; the data file's descriptions are written for the case studies. */
const LINES: Record<string, string> = {
  lovly: 'A couples app that lives on the Lock Screen.',
  memopix: 'Shape photo collages, printed as PNG, JPEG or PDF.',
  'tevekkul-vakti': 'One Qur’an ayah for every prayer time.',
  aer: 'Live air quality for 35 cities in North Macedonia.',
  'pet-portraits': 'One photo of a pet, 15+ portrait styles.',
  skeniraj: 'QR menus for restaurants, bars and cafés.',
  tookt: 'A pill reminder that shows the family when Mom took her pills.',
  pawtumi: 'Your pet as a 3D clay mascot, plus a free health passport.',
};

/** Captures of a project's own website, for cards without raw app screens. */
const SHOTS: Record<string, string> = { skeniraj: '/sites/skeniraj.jpg' };

const pale = (hex: string) => `color-mix(in oklab, ${hex} 22%, #F2F2EF)`;

const MONTH = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Only what Apple's lookup reports right now; nothing when it is unavailable. */
function appOutcome(a?: AppLive) {
  if (!a) return undefined;
  const parts: string[] = [];
  if (a.rating && a.count) parts.push(`${a.rating.toFixed(1)}★ from ${a.count} rating${a.count === 1 ? '' : 's'}`);
  parts.push(`v${a.version}, updated ${MONTH.format(new Date(a.released))}`);
  return parts.join(' · ');
}

const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');

export function showcase(live: Record<string, AppLive> = {}): ShowItem[] {
  const fromProjects: ShowItem[] = PROJECTS.map((p) => {
    const kind = kindOf(p);
    const screens = SCREENS[p.slug]?.screens;
    return {
      key: p.slug,
      kind,
      title: p.title.split(':')[0],
      line: LINES[p.slug] ?? p.description.split('. ')[0],
      meta: kind === 'app' ? 'iOS app' : 'SaaS',
      href: p.caseStudy ? `/work/${p.slug}` : p.url,
      external: !p.caseStudy && !!p.url,
      note: p.status === 'Lab' ? 'Lab' : undefined,
      icon: p.icon,
      tint: p.accent ? pale(p.accent) : undefined,
      phones: screens ? [screens[0], screens[2]] : undefined,
      shot: SHOTS[p.slug],
      outcome:
        p.status === 'In Development' && p.url
          ? `Coming soon to the App Store · ${host(p.url)}`
          : kind === 'app'
            ? appOutcome(live[p.slug])
            : p.url && !p.url.includes('apps.apple.com')
              ? `Live at ${host(p.url)}`
              : undefined,
    };
  });

  const fromSites: ShowItem[] = SITES.map((s) => ({
    key: s.slug,
    kind: 'website',
    title: s.name,
    line: s.blurb.split(/[:,.] /)[0].replace(/\.$/, '') + '.',
    meta: s.category,
    href: s.url,
    external: !!s.url,
    note: s.url ? undefined : 'Offline',
    shot: s.shot,
    outcome: s.url ? `Live at ${host(s.url)}` : undefined,
  }));

  const all = [...fromProjects, ...fromSites];
  const byKey = new Map(all.map((i) => [i.key, i]));
  const cards = FEATURED.map((k) => byKey.get(k)).filter((i): i is ShowItem => !!i);
  const rest = all.filter((i) => !FEATURED.includes(i.key));
  return [...cards.map((c) => ({ ...c, card: true })), ...rest];
}
