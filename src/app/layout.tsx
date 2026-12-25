import { Fragment } from 'react';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import NewYearStrip from '@/components/season/NewYearStrip';
import Lights from '@/components/season/Lights';
import { isNewYearSeason } from '@/lib/season';
import Announcement from '@/components/Announcement';
import Analytics from '@/components/Analytics';
import { GA_ID } from '@/lib/track';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getSiteSettings, themeCss, SITE_URL, whatsappLink, DEFAULT_SEO_TITLE } from '@/lib/theme';
import { defaultDescription } from '@/lib/seo';

// Two Indian typefaces: Rozha One, a poster face, for headings and prices; Anek for everything people read or fill in.
// The files are cut down from Google Fonts (licences in src/fonts) to keep phones fast. Both Latin ones include the rupee sign.
// The Devanagari one holds only the letters of "आसरा घर" and "नया साल मुबारक": use font-deva for those words and nothing else.
const anek = localFont({ src: '../fonts/anek-latin.woff2', weight: '400 800', declarations: [{ prop: 'font-stretch', value: '100% 125%' }], variable: '--font-anek', display: 'swap' });
const rozha = localFont({ src: '../fonts/rozha-one.woff2', weight: '400', variable: '--font-rozha', display: 'swap' });
const deva = localFont({ src: '../fonts/rozha-deva.woff2', weight: '400', variable: '--font-deva', display: 'swap', preload: false });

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
  // Phone browsers paint their top bar to match what sits at the top of the page, in light and dark mode.
  const color = isNewYearSeason() ? '#CF2B1A' : '#FFFFFF';
  return {
    themeColor: [
      { media: '(prefers-color-scheme: light)', color },
      { media: '(prefers-color-scheme: dark)', color },
    ],
    width: 'device-width', initialScale: 1,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { theme, general } = await getSiteSettings();
  const wa = whatsappLink(general.whatsapp);
  return (
    <html lang="en" className={`${anek.variable} ${rozha.variable} ${deva.variable}`} data-season={isNewYearSeason() ? 'new-year' : undefined}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(theme) }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <NewYearStrip />
        <Announcement />
        <Nav />
        <Lights />
        {/* The keyed fragment matters: when the page arrives in pieces, React retries the parent of `children`, and retrying
            <main> itself makes it report a mismatch and draw the whole page again. A fragment can be retried safely. */}
        <main className="flex-1"><Fragment key="page">{children}</Fragment></main>
        <Footer />
        {general.whatsapp_button_on && wa && <WhatsAppButton href={`${wa}?text=${encodeURIComponent('Hi Petixa, I have a question.')}`} />}
        {GA_ID.test(general.ga_id) && <Analytics id={general.ga_id} />}
      </body>
    </html>
  );
}
