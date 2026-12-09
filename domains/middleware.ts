import { NextResponse, type NextRequest } from 'next/server';
import { SITES, siteByHost } from './lib/sites';

/*
 * One deployment, five domains. `/` on torta.mk is rewritten to /s/torta,
 * and so on. `?site=torta` picks a site on any host (local preview, the
 * *.vercel.app URL). www. redirects to the bare domain; any other path is a 404.
 * An unknown host gets the plain index in app/page.tsx.
 */
export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const param = searchParams.get('site');
  const host = req.headers.get('host') ?? '';
  const site = (param && SITES.find((s) => s.key === param)) || siteByHost(host);

  // www.torta.mk → torta.mk, so each site has one address.
  if (host.startsWith('www.') && siteByHost(host)) {
    return NextResponse.redirect(`https://${host.slice(4)}${pathname}${req.nextUrl.search}`, 308);
  }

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

  // Any other path is a real 404 (noindex), not a redirect to the home page.
  if (site && !pathname.startsWith('/s/')) {
    return NextResponse.rewrite(new URL('/s/_missing', req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/|icons/|favicon|robots|sitemap|.*\\.(?:png|jpg|svg|ico|woff2?)$).*)'],
};
