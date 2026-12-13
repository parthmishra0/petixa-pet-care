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
      { source: '/handler', destination: '/partner', permanent: false },
      { source: '/handler/:path*', destination: '/partner/:path*', permanent: false },
    ];
  },
  // The Petixa Pet Squad game is one self-contained page in public/games.
  async rewrites() {
    return [{ source: '/game', destination: '/games/pet-squad.html' }];
  },
  images: { remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }], formats: ['image/avif', 'image/webp'] },
};
export default nextConfig;
