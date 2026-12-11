import { getSiteSettings, DEFAULT_SEO_TITLE } from '@/lib/theme';
import { pageMeta, defaultDescription, businessLd } from '@/lib/seo';
import ServiceTiles from '@/components/ServiceTiles';
import { getSessionProfile } from '@/lib/utils';
import { redirect } from 'next/navigation';
import { getPartner } from '@/lib/jobs';
import JsonLd from '@/components/JsonLd';
import Welcome from '@/components/Welcome';

export async function generateMetadata() {
  const { general } = await getSiteSettings();
  return pageMeta({ title: general.seo_title.trim() || DEFAULT_SEO_TITLE, description: await defaultDescription(), path: '/', absoluteTitle: true });
}

/** Visitors see a sign-in page, like Facebook. Signed-in people see only the four service tiles; everything else lives in the side menu. */
export default async function Landing({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const [{ general }, ld, session, sp] = await Promise.all([getSiteSettings(), businessLd(), getSessionProfile(), searchParams]);
  if (!session.user) {
    return (
      <>
        <JsonLd data={ld} />
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: general.site_name, url: ld.url }} />
        <Welcome error={sp.error} message={sp.message} />
      </>
    );
  }
  // Partners open straight into their jobs app.
  if (session.user && session.profile?.role !== 'admin' && (await getPartner(session.supabase, session.user.id))) redirect('/jobs');
  const first = String(session.profile?.full_name ?? '').trim().split(/\s+/)[0] || null;
  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: general.site_name, url: ld.url }} />
      <ServiceTiles name={first} />
    </>
  );
}
