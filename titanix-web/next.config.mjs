import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root so Next doesn't pick a parent lockfile.
  outputFileTracingRoot: path.resolve(),
  // Baseline security headers; search engines and audits (Lighthouse "Best practices") read these too.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Removed note.
      { source: '/notes/catch-app-store-rejections-before-you-submit', destination: '/notes', permanent: true },
      // The background note was replaced by the hero note (the background is gone).
      { source: '/notes/how-the-background-of-this-site-works', destination: '/notes/how-the-hero-of-this-site-works', permanent: true },
      // Qaza Qada was renamed Tevekkul Vakti, now Tevekkul (same App Store app).
      { source: '/hardware', destination: '/', permanent: true },
      { source: '/work/qaza-qada', destination: '/work/tevekkul-vakti', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      // App Store screenshots on case-study pages.
      { protocol: 'https', hostname: '*.mzstatic.com' },
    ],
  },
};

export default nextConfig;
