import Link from 'next/link';
import { Mail, MessageCircle, MapPin, Clock } from 'lucide-react';
import { getPage } from '@/lib/content';
import { getSiteSettings, whatsappLink } from '@/lib/theme';
import { CITIES } from '@/lib/utils';
import { Eyebrow } from '@/components/sections';

export const metadata = { title: 'Contact', description: 'Reach the Petixa team on WhatsApp or email.' };

export default async function Contact() {
  const [sections, { general }] = await Promise.all([getPage('contact'), getSiteSettings()]);
  const on = sections.filter((s) => s.enabled);
  const wa = whatsappLink(general.whatsapp);
  return (
    <>
      {on.map((s) => {
        const c = s.content;
        const str = (k: string) => String(c[k] ?? '');
        if (s.key === 'hero') {
          return (
            <section key={s.key} className="border-b border-line bg-gradient-to-b from-brand-soft to-page">
              <div className="container-page py-14 md:py-20">
                <Eyebrow>{str('eyebrow')}</Eyebrow>
                <h1 className="mt-2 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{str('headline')}</h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">{str('subheadline')}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {wa && <a href={wa} className="btn-primary btn-lg" rel="noopener"><MessageCircle className="h-5 w-5" />Message us on WhatsApp</a>}
                  {general.email && <a href={`mailto:${general.email}`} className="btn-outline btn-lg"><Mail className="h-5 w-5" />{general.email}</a>}
                </div>
              </div>
            </section>
          );
        }
        if (s.key === 'details') {
          return (
            <section key={s.key} className="container-page py-14">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="card p-6">
                  <h2 className="flex items-center gap-2 text-xl font-bold"><MapPin className="h-5 w-5 text-brand" />{str('title')}</h2>
                  <p className="mt-2 text-gray-700">{str('text')}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{CITIES.map((c) => <li key={c} className="badge bg-brand-soft text-brand">{c}</li>)}</ul>
                  {str('hours') && <p className="mt-4 flex items-center gap-2 text-sm text-gray-600"><Clock className="h-4 w-4 text-brand" />{str('hours')}</p>}
                </div>
                <div className="card p-6">
                  <h2 className="text-xl font-bold">Other ways to reach us</h2>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li><Link href="/providers" className="font-semibold text-brand underline">Find a provider</Link> and send an inquiry from their profile.</li>
                    <li><Link href="/providers/apply" className="font-semibold text-brand underline">Apply to be listed</Link> as a sitter, walker or groomer.</li>
                    <li><Link href="/login" className="font-semibold text-brand underline">Sign in</Link> to see your bookings and updates.</li>
                  </ul>
                </div>
              </div>
            </section>
          );
        }
        return null;
      })}
    </>
  );
}
