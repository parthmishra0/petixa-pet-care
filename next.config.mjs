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
      { source: '/:path*', has: [{ type: 'host', value: 'petixa-pet-care.vercel.app' }], destination: 'https://petixa.in/:path*', permanent: true },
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
