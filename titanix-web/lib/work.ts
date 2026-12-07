import { PROJECTS, SITES, type Project } from './data';
import { SCREENS } from './screens';

export type Kind = 'app' | 'website' | 'hardware';

export const kindOf = (p: Project): Kind =>
  p.category.startsWith('iOS') ? 'app' : p.category.startsWith('IoT') ? 'hardware' : 'website';

/** Live websites: skeniraj plus every site in SITES that still has a URL. */
export const LIVE_SITES = 1 + SITES.filter((s) => s.url).length;
export const LIVE_APPS = PROJECTS.filter((p) => p.icon && p.url?.includes('apps.apple.com')).length;

export interface Tile {
  key: string;
  kind: 'app' | 'website';
  src: string;
  label: string;
  /** Internal case-study path or external site; none when the site is offline. */
  href?: string;
  external?: boolean;
}

const appTiles = (n: number): Tile[][] =>
  PROJECTS.filter((p) => SCREENS[p.slug]).map((p) =>
    SCREENS[p.slug].screens.slice(0, n).map((src, i) => ({
      key: `${p.slug}-${i}`,
      kind: 'app' as const,
      src,
      label: `${p.title.split(':')[0]}, iOS app`,
      href: p.caseStudy ? `/work/${p.slug}` : p.url,
      external: !p.caseStudy,
    })),
  );

const siteTiles: Tile[] = [
  { key: 'skeniraj', kind: 'website', src: '/sites/skeniraj.jpg', label: 'skeniraj.mk, web app', href: '/work/skeniraj' },
  ...SITES.map((s) => ({
    key: s.slug,
    kind: 'website' as const,
    src: s.shot,
    label: `${s.name}, ${s.category.split(' · ')[0].toLowerCase()}`,
    href: s.url,
    external: true,
  })),
];

/**
 * Tiles for the work wall, interleaved so apps and websites spread across it:
 * one website, then one screen from each app in turn.
 */
export function wallTiles(screensPerApp = 3): Tile[] {
  const apps = appTiles(screensPerApp);
  const appQueue: Tile[] = [];
  for (let i = 0; i < screensPerApp; i++) for (const a of apps) if (a[i]) appQueue.push(a[i]);
  const out: Tile[] = [];
  const sites = [...siteTiles];
  while (sites.length || appQueue.length) {
    if (sites.length) out.push(sites.shift()!);
    out.push(...appQueue.splice(0, 2));
  }
  return out;
}
