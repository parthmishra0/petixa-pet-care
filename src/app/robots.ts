import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/theme';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/admin/', '/api/', '/dashboard', '/bookings', '/pets', '/handler', '/onboarding', '/notifications', '/auth/', '/login', '/signup', '/forgot-password', '/reset-password'],
    }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
