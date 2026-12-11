/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  // Pet photos are shrunk in the browser, but allow up to 4 MB in case a browser cannot.
  experimental: { serverActions: { bodySizeLimit: '4mb' } },
  async redirects() {
    return [
      { source: '/handler', destination: '/partner', permanent: false },
      { source: '/handler/:path*', destination: '/partner/:path*', permanent: false },
    ];
  },
  images: { remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }], formats: ['image/avif', 'image/webp'] },
};
export default nextConfig;
