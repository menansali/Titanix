import { NextResponse, type NextRequest } from 'next/server';
import { SITES, siteByHost } from './lib/sites';

/*
 * One deployment, five domains. `/` on torta.mk is rewritten to /s/torta,
 * and so on. `?site=torta` picks a site on any host (local preview, the
 * *.vercel.app URL). Any other path on a known domain goes back to `/`.
 * An unknown host gets the plain index in app/page.tsx.
 */
export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const param = searchParams.get('site');
  const site = (param && SITES.find((s) => s.key === param)) || siteByHost(req.headers.get('host'));

  if (pathname === '/') {
    if (!site) return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = `/s/${site.key}`;
    url.search = '';
    return NextResponse.rewrite(url);
  }

  // /s/<key> is the internal page; on a real domain, send people to `/`.
  if (/^\/s\/[a-z]+\/?$/.test(pathname) && siteByHost(req.headers.get('host'))) {
    return NextResponse.redirect(new URL('/', req.url), 308);
  }

  if (site && !pathname.startsWith('/s/')) {
    return NextResponse.redirect(new URL('/', req.url), 307);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/|icons/|favicon|robots|sitemap|.*\\.(?:png|jpg|svg|ico|woff2?)$).*)'],
};
