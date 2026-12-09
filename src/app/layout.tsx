import type { Metadata, Viewport } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: { default: 'Petixa Pet Care | Trained handlers for walks, stays and grooming', template: '%s | Petixa Pet Care' },
  description:
    'Book dog walking, boarding, grooming and pet events in Bengaluru, Bhilai and Raipur. Every visit is done by a vetted, company-trained Petixa handler, with photo check-ins.',
  openGraph: { title: 'Petixa Pet Care', description: 'Trained handlers. Photo check-ins. Care you can trust.', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#DC2626', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
