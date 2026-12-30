/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
  },
  // app-ads.txt must stay crawlable for AdMob, so it is kept out of search results
  // with a header instead of a robots.txt Disallow.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // No script-src/style-src/default-src: Next and next-themes rely on inline scripts.
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
          },
        ],
      },
      {
        source: '/app-ads.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  // No remotePatterns: remote images (bookmark covers, post thumbnails, avatar) are rendered
  // with `unoptimized`, so the image optimizer cannot be used as an open proxy.
};

module.exports = nextConfig;