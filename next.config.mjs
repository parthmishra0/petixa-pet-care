/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    return [
      { source: '/handler', destination: '/partner', permanent: false },
      { source: '/handler/:path*', destination: '/partner/:path*', permanent: false },
    ];
  },
  images: { remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }], formats: ['image/avif', 'image/webp'] },
};
export default nextConfig;
