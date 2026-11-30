/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  // app-ads.txt must stay crawlable for AdMob, so it is kept out of search results
  // with a header instead of a robots.txt Disallow.
  async headers() {
    return [
      {
        source: '/app-ads.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  images: { 
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      }
    ],
  },
};

module.exports = nextConfig;