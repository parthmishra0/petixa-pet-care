import type { Metadata } from 'next';
import { getSiteSettings, SITE_URL, DEFAULT_SEO_DESCRIPTION, whatsappLink } from '@/lib/theme';
import { CITIES } from '@/lib/utils';

type Opts = {
  title: string; description: string; path: string;
  image?: string | null; type?: 'website' | 'article'; absoluteTitle?: boolean; noindex?: boolean; publishedTime?: string | null; modifiedTime?: string | null;
};

/** Unique title, description, canonical, Open Graph and Twitter tags for one page. */
export async function pageMeta(o: Opts): Promise<Metadata> {
  const { theme, general } = await getSiteSettings();
  const image = o.image || theme.og_image_url || '/og-default.png';
  const full = o.absoluteTitle ? o.title : `${o.title} | ${general.site_name}`;
  return {
    title: o.absoluteTitle ? { absolute: o.title } : o.title,
    description: o.description,
    alternates: { canonical: o.path },
    ...(o.noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title: full, description: o.description, url: o.path, siteName: general.site_name, locale: 'en_IN', type: o.type ?? 'website',
      images: [{ url: image, alt: o.title }],
      ...(o.type === 'article' ? { publishedTime: o.publishedTime ?? undefined, modifiedTime: o.modifiedTime ?? undefined } : {}),
    },
    twitter: { card: 'summary_large_image', title: full, description: o.description, images: [image] },
  };
}

export async function defaultDescription() {
  const { general } = await getSiteSettings();
  return general.seo_description.trim() || DEFAULT_SEO_DESCRIPTION;
}

export const abs = (u: string) => (u.startsWith('http') ? u : `${SITE_URL}${u.startsWith('/') ? '' : '/'}${u}`);

/** Business details for LocalBusiness JSON-LD, built from Admin settings. */
export async function businessLd() {
  const { theme, general } = await getSiteSettings();
  const wa = whatsappLink(general.whatsapp);
  const digits = general.whatsapp.replace(/\D/g, '');
  const sameAs = [general.instagram, general.facebook, general.youtube, general.x, general.linkedin].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: general.site_name,
    url: SITE_URL,
    description: general.seo_description.trim() || DEFAULT_SEO_DESCRIPTION,
    logo: abs(theme.logo_url),
    image: abs(theme.og_image_url || '/og-default.png'),
    ...(digits ? { telephone: `+${digits.length === 10 ? '91' + digits : digits}` } : {}),
    ...(general.email ? { email: general.email } : {}),
    ...(wa ? { contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', telephone: `+${digits.length === 10 ? '91' + digits : digits}`, areaServed: 'IN', availableLanguage: ['English', 'Hindi'] }] } : {}),
    areaServed: CITIES.map((c) => ({ '@type': 'City', name: c })),
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    knowsAbout: ['Pet sitting', 'Dog walking', 'Pet grooming'],
    ...(sameAs.length ? { sameAs } : {}),
  };
}
