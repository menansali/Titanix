import { NextResponse, type NextRequest } from 'next/server';

/**
 * titanix.dev is the old address. Its front page is the link-in-bio hub
 * (/links, for social profiles); every other path moves permanently to the
 * same path on www.titanix.studio, so old links and rankings carry over.
 */
const OLD_HOSTS = new Set(['titanix.dev', 'www.titanix.dev']);

export function middleware(req: NextRequest) {
  const host = (req.headers.get('host') ?? '').toLowerCase();
  if (!OLD_HOSTS.has(host)) return NextResponse.next();

  const { pathname, search } = req.nextUrl;
  if (pathname === '/') return NextResponse.rewrite(new URL(`/links${search}`, req.url));
  if (pathname === '/links') return NextResponse.next();
  return NextResponse.redirect(`https://www.titanix.studio${pathname}${search}`, 308);
}

export const config = {
  // Assets the hub itself needs are served as they are.
  matcher: ['/((?!_next/|_vercel/|apps/|favicon|icon|apple-icon|.*\\.(?:jpg|jpeg|png|webp|avif|svg|ico|mp4|woff2?)$).*)'],
};
