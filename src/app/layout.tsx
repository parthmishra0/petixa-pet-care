import type { Metadata, Viewport } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Announcement from '@/components/Announcement';
import { getSiteSettings, themeCss, SITE_URL } from '@/lib/theme';

export async function generateMetadata(): Promise<Metadata> {
  const { theme, general } = await getSiteSettings();
  const og = theme.og_image_url || '/og-default.png';
  const desc = 'Book dog walking, boarding, grooming and pet events in Bengaluru, Bhilai and Raipur. Every visit is done by a vetted, company-trained Petixa handler, with photo check-ins.';
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${general.site_name} | Trained handlers for walks, stays and grooming`, template: `%s | ${general.site_name}` },
    description: desc,
    icons: { icon: [{ url: theme.favicon_url || '/icon-512.png' }], apple: '/apple-touch-icon.png' },
    openGraph: { title: general.site_name, description: 'Trained handlers. Photo check-ins. Care you can trust.', type: 'website', siteName: general.site_name, images: [{ url: og }] },
    twitter: { card: 'summary_large_image', title: general.site_name, description: 'Trained handlers. Photo check-ins. Care you can trust.', images: [og] },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const { theme } = await getSiteSettings();
  return { themeColor: theme.primary, width: 'device-width', initialScale: 1 };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { theme } = await getSiteSettings();
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(theme) }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <Announcement />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
