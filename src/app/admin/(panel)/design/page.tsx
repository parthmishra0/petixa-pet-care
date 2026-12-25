import { requireAdmin } from '@/lib/admin';
import { saveTheme, resetTheme, saveGeneral } from '@/app/actions/cms';
import { getSiteSettings, FONTS, ROUNDNESS, HERO_LAYOUTS, DEFAULT_LOGO } from '@/lib/theme';
import { Flash, PageHeader } from '@/components/ui';
import { ColorField, ImageField, RangeField } from '@/components/admin/Fields';
import { createClient } from '@/lib/supabase/server';

export const metadata = { title: 'Design & Theme' };

export default async function Design({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  await requireAdmin();
  // Read fresh (not cached) so the form always shows what is saved.
  const supabase = await createClient();
  const { data } = await supabase.from('site_settings').select('key, value').in('key', ['theme', 'general']);
  const cached = await getSiteSettings();
  const raw = Object.fromEntries((data ?? []).map((r) => [r.key, r.value]));
  const t = { ...cached.theme, ...(raw.theme ?? {}) } as typeof cached.theme;
  const g = { ...cached.general, ...(raw.general ?? {}) } as typeof cached.general;

  return (
    <div className="container-page max-w-4xl py-10">
      <PageHeader title="Design & Theme" subtitle="Logo, colours, fonts, shapes and site details. Saving updates the whole website straight away." />
      <Flash error={sp.error} message={sp.message} />

      <form action={saveTheme} className="space-y-6">
        <section className="card space-y-5 p-6">
          <h2 className="font-semibold">Logo and icons</h2>
          <ImageField name="logo_url" label="Site logo" defaultValue={t.logo_url} folder="brand" hint={`Default is the Petixa logo (${DEFAULT_LOGO}).`} />
          <RangeField name="logo_height" label="Logo height in the navbar" min={24} max={80} defaultValue={t.logo_height} />
          <ImageField name="favicon_url" label="Favicon (browser tab icon)" defaultValue={t.favicon_url} folder="brand" hint="Square image, at least 256 px. Leave empty for the default." />
          <ImageField name="og_image_url" label="Social share image" defaultValue={t.og_image_url} folder="brand" hint="1200 × 630 px works best. Leave empty for the default." />
        </section>

        <section className="card p-6">
          <h2 className="font-semibold">Colours</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <ColorField name="primary" label="Brand primary" defaultValue={t.primary} />
            <ColorField name="accent" label="Secondary / accent (footer, dark bands)" defaultValue={t.accent} />
            <ColorField name="background" label="Page background" defaultValue={t.background} />
            <ColorField name="text" label="Text" defaultValue={t.text} />
          </div>
          <p className="mt-3 text-xs text-gray-500">Keep text dark on a light background so it stays readable.</p>
        </section>

        <section className="card space-y-5 p-6">
          <h2 className="font-semibold">Style</h2>
          <div>
            <label className="label" htmlFor="font">Font pairing</label>
            <select id="font" name="font" defaultValue={t.font} className="input max-w-xs">
              {Object.entries(FONTS).map(([k, f]) => <option key={k} value={k}>{f.label}</option>)}
            </select>
          </div>
          <fieldset>
            <legend className="label">Button and card roundness</legend>
            <div className="flex flex-wrap gap-3">
              {Object.entries(ROUNDNESS).map(([k, r]) => (
                <label key={k} className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold has-[:checked]:border-brand has-[:checked]:bg-brand-soft has-[:checked]:text-brand">
                  <input type="radio" name="roundness" value={k} defaultChecked={t.roundness === k} className="accent-brand" />{r.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label className="label" htmlFor="hero">Home hero layout</label>
            <select id="hero" name="hero" defaultValue={t.hero} className="input max-w-md">
              {Object.entries(HERO_LAYOUTS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
            <p className="mt-1 text-xs text-gray-500">The full-width layout needs a hero image (set it under Pages &amp; Sections).</p>
          </div>
        </section>
        <button className="btn-primary btn-lg w-full sm:w-auto">Save design</button>
      </form>

      <form action={resetTheme} className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" name="confirm" value="yes" className="accent-brand" />Reset logo, colours and style to the Petixa defaults</label>
        <button className="btn-outline btn-sm">Reset design</button>
      </form>

      <form action={saveGeneral} className="mt-10 space-y-6">
        <section className="card space-y-4 p-6">
          <h2 className="font-semibold">Site details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="site_name">Site name</label><input id="site_name" name="site_name" defaultValue={g.site_name} required className="input" /></div>
            <div><label className="label" htmlFor="email">Contact email</label><input id="email" name="email" type="email" defaultValue={g.email} className="input" /></div>
            <div><label className="label" htmlFor="whatsapp">WhatsApp number</label><input id="whatsapp" name="whatsapp" defaultValue={g.whatsapp} placeholder="+91 98450 12345" className="input" /></div>
          </div>
          <div className="rounded-lg border border-line p-4">
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="whatsapp_button_on" defaultChecked={g.whatsapp_button_on} className="accent-brand" />Show the floating WhatsApp button on every page</label>
            <p className="mt-1 text-xs text-gray-500">It uses the WhatsApp number above and stays hidden while that number is empty.</p>
          </div>
          <div className="rounded-lg border border-line p-4">
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="announcement_on" defaultChecked={g.announcement_on} className="accent-brand" />Show the announcement bar at the top of every page</label>
            <input name="announcement_text" defaultValue={g.announcement_text} maxLength={200} placeholder="e.g. New partners joining every week" className="input mt-3" aria-label="Announcement text" />
          </div>
          <div className="space-y-3 rounded-lg border border-line p-4">
            <h3 className="text-sm font-semibold">Search engine defaults (SEO)</h3>
            <div>
              <label className="label" htmlFor="seo_title">Default site title</label>
              <input id="seo_title" name="seo_title" defaultValue={g.seo_title} maxLength={70} placeholder="Petixa Pet Care | Trained pet sitters, dog walkers and groomers" className="input" />
              <p className="mt-1 text-xs text-gray-500">Used for the home page and as the fallback everywhere else. Around 60 characters works best.</p>
            </div>
            <div>
              <label className="label" htmlFor="seo_description">Default meta description</label>
              <textarea id="seo_description" name="seo_description" rows={3} maxLength={200} defaultValue={g.seo_description} placeholder="Request trained, vetted pet sitters, dog walkers and on-call vets in your neighbourhood." className="input" />
              <p className="mt-1 text-xs text-gray-500">Shown under your link in Google. Around 155 characters works best. Provider and blog pages write their own.</p>
            </div>
          </div>
          <div className="rounded-lg border border-line p-4">
            <label className="label" htmlFor="ga_id">Google Analytics Measurement ID</label>
            <input id="ga_id" name="ga_id" defaultValue={g.ga_id} maxLength={24} placeholder="G-XXXXXXXXXX" autoCapitalize="characters" autoComplete="off" className="input" />
            <p className="mt-1 text-xs text-gray-500">Paste it here to start counting visits, care requests, partner sign-ups and WhatsApp taps. In Google Analytics, open Admin, Data streams, your website. Leave empty to switch it off.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {([['instagram', 'Instagram'], ['facebook', 'Facebook'], ['youtube', 'YouTube'], ['x', 'X (Twitter)'], ['linkedin', 'LinkedIn']] as const).map(([k, l]) => (
              <div key={k}><label className="label" htmlFor={k}>{l} link</label><input id={k} name={k} defaultValue={g[k]} placeholder="https://" className="input" /></div>
            ))}
          </div>
        </section>
        <button className="btn-primary btn-lg w-full sm:w-auto">Save site details</button>
      </form>
    </div>
  );
}
