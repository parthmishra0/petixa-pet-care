import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Announcement from '@/components/Announcement';
import Analytics from '@/components/Analytics';
import { GA_ID } from '@/lib/track';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getSiteSettings, themeCss, SITE_URL, whatsappLink, DEFAULT_SEO_TITLE, LOGO_RED } from '@/lib/theme';
import { defaultDescription } from '@/lib/seo';

// One Indian type family for everything: wide and heavy for headings, regular for reading.
// Both files are cut down from Google Fonts' Anek (licence in src/fonts/OFL.txt) to keep phones fast. The Latin one includes the rupee sign.
// The Devanagari one holds only the letters of "आसरा घर": use font-deva for those two words and nothing else.
const anek = localFont({ src: '../fonts/anek-latin.woff2', weight: '400 800', declarations: [{ prop: 'font-stretch', value: '100% 125%' }], variable: '--font-anek', display: 'swap' });
const deva = localFont({ src: '../fonts/aasra-ghar.woff2', weight: '800', variable: '--font-deva', display: 'swap', preload: false });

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
    <html lang="en" className={`${anek.variable} ${deva.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(theme) }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <Announcement />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        {general.whatsapp_button_on && wa && <WhatsAppButton href={`${wa}?text=${encodeURIComponent('Hi Petixa, I have a question.')}`} />}
        {GA_ID.test(general.ga_id) && <Analytics id={general.ga_id} />}
      </body>
    </html>
  );
}
