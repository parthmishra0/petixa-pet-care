// The vercel.app names that show the live site.
const LIVE_VERCEL = { type: 'host', value: 'petixa-pet-care(?:(?:-git-main)?-parthmishra778-3539)?\\.vercel\\.app' };

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  // Pet photos are shrunk in the browser, but allow up to 4 MB in case a browser cannot.
  experimental: { serverActions: { bodySizeLimit: '4mb' } },
  async redirects() {
    return [
      // The old vercel.app address sends visitors to petixa.in, so Google lists one site.
      // Every live vercel.app address is covered. Test copies of a branch stay open for checking, but Google is told not to list them (see headers).
      // Google's ownership file (/google123.html) is left alone, so the old address can be managed in Search Console.
      { source: '/', has: [LIVE_VERCEL], destination: 'https://petixa.in/', permanent: true },
      { source: '/:first((?!google[0-9a-f]{8,}\\.html$)[^/]+)/:rest*', has: [LIVE_VERCEL], destination: 'https://petixa.in/:first/:rest*', permanent: true },
      // Pages of the old website that Google still lists. Without this they open the sign-in page.
      { source: '/product/dog-walking', destination: '/bengaluru/dog-walking', permanent: true },
      { source: '/product/dog-sitting', destination: '/bengaluru/pet-sitting', permanent: true },
      { source: '/product/:path*', destination: '/bengaluru', permanent: true },
      { source: '/services', destination: '/bengaluru', permanent: true },
      { source: '/book', destination: '/bengaluru', permanent: true },
      { source: '/process', destination: '/how-it-works', permanent: true },
      { source: '/newsletter', destination: '/blog', permanent: true },
      { source: '/blog/a-calmer-walk', destination: '/blog/topic/dog-care', permanent: true },
      // Blog topics used to be filters on /blog. Each one now has its own page.
      { source: '/blog', has: [{ type: 'query', key: 'category', value: 'Bengaluru Pet Care' }], destination: '/blog/topic/bengaluru', permanent: true },
      // Other names people type for a city, so short links work on Instagram and posters.
      ...Object.entries({ bangalore: 'bengaluru', bombay: 'mumbai', thane: 'thane-navi-mumbai', 'navi-mumbai': 'thane-navi-mumbai', 'new-delhi': 'delhi', gurgaon: 'gurugram', noida: 'noida-ghaziabad', ghaziabad: 'noida-ghaziabad', madras: 'chennai', calcutta: 'kolkata', mohali: 'chandigarh', panchkula: 'chandigarh', cochin: 'kochi', trivandrum: 'thiruvananthapuram', mysore: 'mysuru', vizag: 'visakhapatnam', baroda: 'vadodara', raipur: 'raipur-bhilai', bhilai: 'raipur-bhilai', ngos: 'animal-ngos' }).map(([a, b]) => ({ source: '/' + a, destination: '/' + b, permanent: true })),
      { source: '/handler', destination: '/partner', permanent: false },
      { source: '/handler/:path*', destination: '/partner/:path*', permanent: false },
    ];
  },
  // The Android app download and the file Chrome reads to open petixa.in full screen in the app.
  async headers() {
    return [
      { source: '/:path*', has: [{ type: 'host', value: '.*\\.vercel\\.app' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      { source: '/downloads/:path*', headers: [
        { key: 'Content-Type', value: 'application/vnd.android.package-archive' },
        { key: 'Content-Disposition', value: 'attachment; filename="Petixa.apk"' },
        { key: 'Cache-Control', value: 'public, max-age=300' },
      ] },
      { source: '/.well-known/assetlinks.json', headers: [{ key: 'Content-Type', value: 'application/json' }] },
    ];
  },
  // The Petixa Pet Squad game is one self-contained page in public/games.
  async rewrites() {
    return [{ source: '/game', destination: '/games/pet-squad.html' }];
  },
  images: { remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }], formats: ['image/avif', 'image/webp'] },
};
export default nextConfig;
