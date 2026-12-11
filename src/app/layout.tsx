import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Figtree, Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Announcement from '@/components/Announcement';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getSiteSettings, themeCss, SITE_URL, whatsappLink, DEFAULT_SEO_TITLE } from '@/lib/theme';
import { defaultDescription } from '@/lib/seo';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
// Kept for the older font choices on the admin Design page; not preloaded.
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap', preload: false });
const body = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap', preload: false });

export async function generateMetadata(): Promise<Metadata> {
  const { theme, general } = await getSiteSettings();
  const og = theme.og_image_url || '/og-default.png';
  const desc = await defaultDescription();
  const title = general.seo_title.trim() || DEFAULT_SEO_TITLE;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${general.site_name}` },
    description: desc,
    applicationName: general.site_name,
    icons: { icon: [{ url: theme.favicon_url || '/icon-512.png' }], apple: '/apple-touch-icon.png' },
    openGraph: { title, description: desc, type: 'website', siteName: general.site_name, locale: 'en_IN', images: [{ url: og, alt: general.site_name }] },
    twitter: { card: 'summary_large_image', title, description: desc, images: [og] },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const { theme } = await getSiteSettings();
  return { themeColor: theme.primary, width: 'device-width', initialScale: 1 };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { theme, general } = await getSiteSettings();
  const wa = whatsappLink(general.whatsapp);
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} ${display.variable} ${body.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(theme) }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <Announcement />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        {general.whatsapp_button_on && wa && <WhatsAppButton href={`${wa}?text=${encodeURIComponent('Hi Petixa, I have a question.')}`} />}
      </body>
    </html>
  );
}
