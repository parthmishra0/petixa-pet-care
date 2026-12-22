import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Announcement from '@/components/Announcement';
import WhatsAppButton from '@/components/WhatsAppButton';
import AnimateText from '@/components/AnimateText';
import ClickPaws from '@/components/ClickPaws';
import { PawBackdrop } from '@/components/art';
import { getSiteSettings, themeCss, SITE_URL, whatsappLink, DEFAULT_SEO_TITLE, LOGO_RED } from '@/lib/theme';
import { defaultDescription } from '@/lib/seo';

// The width axis lets headlines run condensed, like a neighbourhood shop sign.
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap', axes: ['wdth', 'opsz'] });
const body = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });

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
  // Phone browsers paint their top bar in the logo red, in light and dark mode, to match the red header.
  return {
    themeColor: [
      { media: '(prefers-color-scheme: light)', color: LOGO_RED },
      { media: '(prefers-color-scheme: dark)', color: LOGO_RED },
    ],
    width: 'device-width', initialScale: 1,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { theme, general } = await getSiteSettings();
  const wa = whatsappLink(general.whatsapp);
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(theme) }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <PawBackdrop />
        <Announcement />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <AnimateText />
        <ClickPaws />
        {general.whatsapp_button_on && wa && <WhatsAppButton href={`${wa}?text=${encodeURIComponent('Hi Petixa, I have a question.')}`} />}
      </body>
    </html>
  );
}
