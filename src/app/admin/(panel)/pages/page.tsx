import Link from 'next/link';
import { ArrowDown, ArrowUp, Eye, EyeOff } from 'lucide-react';
import { requireAdmin } from '@/lib/admin';
import { saveSection, toggleSection, moveSection, resetPage, resetSection } from '@/app/actions/cms';
import { PAGES, resolveSections, type PageKey, type FieldDef, type Item } from '@/lib/content';
import { Flash, PageHeader } from '@/components/ui';
import { ImageField } from '@/components/admin/Fields';

export const metadata = { title: 'Pages & Sections' };

function Input({ f, name, value }: { f: FieldDef; name: string; value: string }) {
  if (f.type === 'image') return <ImageField name={name} label={f.label} defaultValue={value} folder="pages" hint={f.hint} />;
  return (
    <div>
      <label className="label" htmlFor={name}>{f.label}</label>
      {f.type === 'textarea' ? <textarea id={name} name={name} defaultValue={value} rows={3} className="input" /> : <input id={name} name={name} defaultValue={value} className="input" placeholder={f.type === 'link' ? '/page or https://…' : undefined} />}
      {f.hint && <p className="mt-1 text-xs text-gray-500">{f.hint}</p>}
    </div>
  );
}

export default async function PagesAdmin({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; page?: string; open?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const page = (sp.page && sp.page in PAGES ? sp.page : 'home') as PageKey;
  const { data } = await supabase.from('page_sections').select('key, content, position, enabled').eq('page', page);
  const sections = resolveSections(page, data ?? []);

  return (
    <div className="container-page max-w-4xl py-10">
      <PageHeader title="Pages & Sections" subtitle="Edit the words, images and order of your pages. Saving publishes straight away." action={<Link href={PAGES[page].href} target="_blank" className="btn-outline btn-sm">View page ↗</Link>} />
      <Flash error={sp.error} message={sp.message} />
      <div className="mb-6 flex flex-wrap gap-2">
        {(Object.keys(PAGES) as PageKey[]).map((k) => <Link key={k} href={`/admin/pages?page=${k}`} className={`btn-sm ${k === page ? 'btn-primary' : 'btn-outline'}`}>{PAGES[k].label}</Link>)}
      </div>

      <div className="space-y-3">
        {sections.map((s, idx) => {
          const items = (s.content.items ?? []) as Item[];
          const rowsToShow = s.def.list ? Math.min(s.def.list.max, items.length + 2) : 0;
          return (
            <details key={s.key} open={sp.open === s.key} className="card group">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold">{s.def.title} {!s.enabled && <span className="badge ml-1 bg-gray-100 text-gray-600">Hidden</span>}</p>
                  {s.def.description && <p className="text-xs text-gray-500">{s.def.description}</p>}
                </div>
                <span className="text-xs font-semibold text-brand group-open:hidden">Edit</span>
              </summary>
              <div className="border-t border-line p-4">
                {sections.length > 1 && (
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <form action={moveSection}><input type="hidden" name="page" value={page} /><input type="hidden" name="key" value={s.key} /><input type="hidden" name="dir" value="up" />
                      <button className="btn-outline btn-sm" disabled={idx === 0}><ArrowUp className="h-3.5 w-3.5" />Move up</button></form>
                    <form action={moveSection}><input type="hidden" name="page" value={page} /><input type="hidden" name="key" value={s.key} /><input type="hidden" name="dir" value="down" />
                      <button className="btn-outline btn-sm" disabled={idx === sections.length - 1}><ArrowDown className="h-3.5 w-3.5" />Move down</button></form>
                    <form action={toggleSection}><input type="hidden" name="page" value={page} /><input type="hidden" name="key" value={s.key} />
                      <button className="btn-outline btn-sm">{s.enabled ? <><EyeOff className="h-3.5 w-3.5" />Hide section</> : <><Eye className="h-3.5 w-3.5" />Show section</>}</button></form>
                  </div>
                )}
                <form action={saveSection} className="space-y-4">
                  <input type="hidden" name="page" value={page} /><input type="hidden" name="key" value={s.key} />
                  {s.def.fields.map((f) => <Input key={f.name} f={f} name={`f_${f.name}`} value={String(s.content[f.name] ?? '')} />)}
                  {s.def.list && (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold">{s.def.list.label}s <span className="font-normal text-gray-500">(leave a row empty to remove it, up to {s.def.list.max})</span></p>
                      {Array.from({ length: rowsToShow }).map((_, i) => (
                        <div key={i} className="space-y-3 rounded-lg border border-line bg-surface p-3">
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{s.def.list!.label} {i + 1}</p>
                          {s.def.list!.fields.map((f) => <Input key={f.name} f={f} name={`i${i}_${f.name}`} value={items[i]?.[f.name] ?? ''} />)}
                        </div>
                      ))}
                    </div>
                  )}
                  <button className="btn-primary">Save {s.def.title.toLowerCase()}</button>
                </form>
                {s.customised && (
                  <form action={resetSection} className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4 text-sm">
                    <input type="hidden" name="page" value={page} /><input type="hidden" name="key" value={s.key} />
                    <label className="flex items-center gap-2"><input type="checkbox" name="confirm" value="yes" className="accent-brand" />Reset this section to its original text</label>
                    <button className="btn-outline btn-sm">Reset to defaults</button>
                  </form>
                )}
              </div>
            </details>
          );
        })}
      </div>

      <form action={resetPage} className="mt-8 flex flex-wrap items-center gap-3 rounded-lg border border-line p-4 text-sm">
        <input type="hidden" name="page" value={page} />
        <label className="flex items-center gap-2"><input type="checkbox" name="confirm" value="yes" className="accent-brand" />Reset every section on {PAGES[page].label} to the original text, order and visibility</label>
        <button className="btn-outline btn-sm">Reset to defaults</button>
      </form>
    </div>
  );
}
