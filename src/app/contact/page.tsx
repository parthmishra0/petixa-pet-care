import Link from 'next/link';
import { BOOKINGS_OPEN, FIND_HREF, FIND_LABEL } from '@/lib/launch';
import { DogWithLetter } from '@/components/art';
import { Mail, MessageCircle, MapPin, Clock, Phone } from 'lucide-react';
import { getPage } from '@/lib/content';
import { getSiteSettings, whatsappLink, phoneDisplay } from '@/lib/theme';
import { sendContact } from '@/app/actions/contact';
import { CONTACT_TOPICS } from '@/lib/contact-topics';
import { pageMeta, businessLd } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Field, Flash, TextArea } from '@/components/ui';
import JsonLd from '@/components/JsonLd';

export const generateMetadata = () => pageMeta({ title: 'Contact Petixa', description: 'Message the Petixa team about a booking, a partner or Aasra Ghar. Reach us on WhatsApp, by phone, by email or with the contact form.', path: '/contact' });

export default async function Contact({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; topic?: string; msg?: string }> }) {
  const sp = await searchParams;
  const [sections, { general }, ld] = await Promise.all([getPage('contact'), getSiteSettings(), businessLd()]);
  const topic = CONTACT_TOPICS.some((t) => t.value === sp.topic) ? sp.topic! : 'general';
  const on = sections.filter((s) => s.enabled);
  const wa = whatsappLink(general.whatsapp);
  const tel = general.whatsapp.replace(/[^\d+]/g, '');
  return (
    <>
      <JsonLd data={{ ...ld, '@type': 'LocalBusiness' }} />
      {on.map((s) => {
        const c = s.content;
        const str = (k: string) => String(c[k] ?? '');
        if (s.key === 'hero') {
          return (
            <PageHero key={s.key} title={str('headline')} text={str('subheadline')} color="#0E7468">
              <div className="mt-8 flex flex-wrap gap-3">
                {wa && <a href={wa} className="btn btn-lg bg-white text-ink hover:bg-white/90 focus-visible:ring-white" target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5" />WhatsApp {phoneDisplay(general.whatsapp)}</a>}
                {tel && <a href={`tel:${tel}`} className="btn btn-lg border-2 border-white/70 text-white hover:bg-white/15 focus-visible:ring-white"><Phone className="h-5 w-5" />Call us</a>}
                {general.email && <a href={`mailto:${general.email}`} className="btn btn-lg border-2 border-white/70 text-white hover:bg-white/15 focus-visible:ring-white"><Mail className="h-5 w-5" />{general.email}</a>}
              </div>
            </PageHero>
          );
        }
        if (s.key === 'form') {
          return (
            <section key={s.key} id="message-form" className="container-page scroll-mt-24 pt-14">
              <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-[1fr_17rem]">
              <div className="card p-6 md:p-8">
                <h2 className="text-3xl">{str('title')}</h2>
                <p className="mt-2 text-muted">{str('text')}</p>
                <div className="mt-4"><Flash error={sp.error} message={sp.message} /></div>
                <form action={sendContact} className="mt-2 space-y-4">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="name" label="Your name" required autoComplete="name" />
                    <Field name="phone" label="Mobile number" type="tel" required autoComplete="tel" placeholder="98450 12345" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="email" label="Email (optional)" type="email" autoComplete="email" />
                    <div>
                      <label htmlFor="topic" className="label">What is this about?</label>
                      <select id="topic" name="topic" defaultValue={topic} className="input">{CONTACT_TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select>
                    </div>
                  </div>
                  <TextArea name="message" label="Your message" rows={5} required defaultValue={sp.msg?.slice(0, 500)} placeholder="How can we help?" />
                  <button className="btn-primary btn-lg w-full sm:w-auto">Send message</button>
                  <p className="text-muted">We only use your details to reply to this message.</p>
                </form>
              </div>
              <DogWithLetter className="mx-auto w-full max-w-[17rem] order-first lg:order-none" />
              </div>
            </section>
          );
        }
        if (s.key === 'details') {
          return (
            <section key={s.key} className="container-page py-14">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="card p-6">
                  <h2 className="flex items-center gap-2 text-xl font-semibold"><MapPin className="h-5 w-5 text-brand" />{str('title')}</h2>
                  <p className="mt-2 text-ink">{str('text')}</p>
                  {str('hours') && <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Clock className="h-4 w-4 text-brand" />{str('hours')}</p>}
                </div>
                <div className="card p-6">
                  <h2 className="text-xl font-semibold">Other ways to reach us</h2>
                  <ul className="mt-3 space-y-2 text-sm">
                    {BOOKINGS_OPEN ? <li><Link href="/providers" className="font-semibold text-brand underline">Find a partner</Link> and send an inquiry from their profile.</li> : <li><Link href={FIND_HREF} className="font-semibold text-brand underline">{FIND_LABEL}</Link> and the Petixa team will reach out to you.</li>}
                    <li><Link href="/providers/apply" className="font-semibold text-brand underline">Apply to be listed</Link> as a sitter, walker or vet.</li>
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
