'use server';

import { GA_ID } from '@/lib/track';
import { revalidatePath, revalidateTag } from 'next/cache';
import { requireAdmin } from '@/lib/admin';
import { fail, done } from '@/lib/utils';
import { HEX, FONTS, ROUNDNESS, HERO_LAYOUTS, DEFAULT_THEME, safeLink } from '@/lib/theme';
import { SECTIONS, resolveSections, type PageKey, type SectionContent, type Item } from '@/lib/content';

const logErr = (where: string, e: { code?: string; message?: string }) => console.error(`[admin] ${where} failed`, e.code, e.message);
const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const PAGE_KEYS = ['home', 'about', 'contact', 'global'];

function refresh() {
  revalidateTag('site');
  revalidatePath('/', 'layout');
}

// ---------- Design & Theme ----------
export async function saveTheme(formData: FormData) {
  const back = '/admin/design';
  const { supabase } = await requireAdmin();
  const v: Record<string, unknown> = {};
  for (const k of ['primary', 'accent', 'background', 'text'] as const) {
    const c = str(formData, k);
    if (!HEX.test(c)) fail(back, `Use a 6-digit colour code like #EA3829 for ${k}.`);
    v[k] = c.toUpperCase();
  }
  const font = str(formData, 'font'), roundness = str(formData, 'roundness'), hero = str(formData, 'hero');
  if (!(font in FONTS) || !(roundness in ROUNDNESS) || !(hero in HERO_LAYOUTS)) fail(back, 'Pick a valid option for font, roundness and hero layout.');
  Object.assign(v, { font, roundness, hero });
  const h = Number(str(formData, 'logo_height'));
  v.logo_height = Number.isFinite(h) ? Math.min(80, Math.max(24, Math.round(h))) : DEFAULT_THEME.logo_height;
  for (const k of ['logo_url', 'favicon_url', 'og_image_url'] as const) {
    const s = safeLink(str(formData, k));
    if (s === null) fail(back, 'Image addresses must start with https:// or be a path on this site.');
    v[k] = k === 'logo_url' && !s ? DEFAULT_THEME.logo_url : s;
  }
  const { error } = await supabase.from('site_settings').upsert({ key: 'theme', value: v }, { onConflict: 'key' });
  if (error) { logErr('Could not save. Make sure you ', error); fail(back, 'Could not save. Make sure you are signed in as an admin.'); }
  refresh();
  done(back, 'Theme saved. The whole site now uses it.');
}

export async function resetTheme(formData: FormData) {
  const back = '/admin/design';
  const { supabase } = await requireAdmin();
  if (formData.get('confirm') !== 'yes') fail(back, 'Tick the box to confirm the reset.');
  const { data: gone, error } = await supabase.from('site_settings').delete().eq('key', 'theme').select('key');
  if (error) logErr('resetTheme', error);
  if (error || !gone?.length) fail(back, gone && !gone.length ? 'The theme is already on the defaults.' : 'Could not reset the theme.');
  refresh();
  done(back, 'Theme reset to the Petixa defaults.');
}

export async function saveGeneral(formData: FormData) {
  const back = '/admin/design';
  const { supabase } = await requireAdmin();
  const name = str(formData, 'site_name').slice(0, 60);
  if (name.length < 2) fail(back, 'Enter a site name.');
  const email = str(formData, 'email');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(back, 'Enter a valid email address.');
  const wa = str(formData, 'whatsapp').replace(/[^\d+]/g, '');
  if (wa && wa.replace(/\D/g, '').length < 10) fail(back, 'Enter the WhatsApp number with at least 10 digits.');
  const v: Record<string, unknown> = {
    site_name: name, email, whatsapp: wa,
    announcement_text: str(formData, 'announcement_text').slice(0, 200),
    announcement_on: formData.get('announcement_on') === 'on',
    whatsapp_button_on: formData.get('whatsapp_button_on') === 'on',
    seo_title: str(formData, 'seo_title').slice(0, 70),
    seo_description: str(formData, 'seo_description').slice(0, 200),
  };
  for (const k of ['instagram', 'facebook', 'youtube', 'x', 'linkedin']) {
    const u = str(formData, k);
    if (u && !/^https:\/\/[^\s]+$/i.test(u)) fail(back, `The ${k} link must start with https://`);
    v[k] = u;
  }
  const ga = str(formData, 'ga_id').trim().toUpperCase();
  if (ga && !GA_ID.test(ga)) fail(back, 'The Google Analytics ID starts with G-, like G-AB12CD34EF.');
  v.ga_id = ga;
  const { error } = await supabase.from('site_settings').upsert({ key: 'general', value: v }, { onConflict: 'key' });
  if (error) { logErr('Could not save. Make sure you ', error); fail(back, 'Could not save. Make sure you are signed in as an admin.'); }
  refresh();
  done(back, 'Site details saved.');
}

// ---------- Pages & Sections ----------
async function loadRows(supabase: Awaited<ReturnType<typeof requireAdmin>>['supabase'], page: PageKey) {
  const { data } = await supabase.from('page_sections').select('key, content, position, enabled').eq('page', page);
  return resolveSections(page, data ?? []);
}

export async function saveSection(formData: FormData) {
  const page = str(formData, 'page') as PageKey, key = str(formData, 'key');
  const back = `/admin/pages?page=${page}&open=${key}`;
  const { supabase } = await requireAdmin();
  const def = SECTIONS.find((s) => s.page === page && s.key === key);
  if (!PAGE_KEYS.includes(page) || !def) fail('/admin/pages', 'Unknown section.');
  const clean = (type: string, raw: string, label: string): string => {
    const t = raw.trim();
    if (type === 'link' || type === 'image') {
      const s = safeLink(t, { mailto: type === 'link' });
      if (s === null) fail(back, `${label}: use a page like /providers or an address starting with https://`);
      return s;
    }
    return t.slice(0, type === 'textarea' ? 3000 : 300);
  };
  const content: SectionContent = {};
  for (const f of def!.fields) content[f.name] = clean(f.type, str(formData, `f_${f.name}`), f.label);
  if (def!.list) {
    const items: Item[] = [];
    for (let i = 0; i < def!.list.max; i++) {
      const it: Item = {};
      for (const f of def!.list.fields) it[f.name] = clean(f.type, str(formData, `i${i}_${f.name}`), f.label);
      if (Object.values(it).some(Boolean)) items.push(it);
    }
    content.items = items;
  }
  const cur = (await loadRows(supabase, page)).find((r) => r.key === key)!;
  const { error } = await supabase.from('page_sections').upsert({ page, key, content, position: cur.position, enabled: cur.enabled }, { onConflict: 'page,key' });
  if (error) { logErr('Could not save. Make sure you ', error); fail(back, 'Could not save. Make sure you are signed in as an admin.'); }
  refresh();
  done(back, `${def!.title} saved and live.`);
}

export async function resetSection(formData: FormData) {
  const page = str(formData, 'page') as PageKey, key = str(formData, 'key');
  const back = `/admin/pages?page=${page}&open=${encodeURIComponent(key)}`;
  const { supabase } = await requireAdmin();
  const def = SECTIONS.find((d) => d.page === page && d.key === key);
  if (!def) fail('/admin/pages', 'Unknown section.');
  if (formData.get('confirm') !== 'yes') fail(back, 'Tick the box to confirm the reset.');
  const { error } = await supabase.from('page_sections').update({ content: {} }).eq('page', page).eq('key', key);
  if (error) { logErr('resetSection', error); fail(back, 'Could not reset this section.'); }
  refresh();
  done(back, `${def!.title} is back on its original text.`);
}

export async function toggleSection(formData: FormData) {
  const page = str(formData, 'page') as PageKey, key = str(formData, 'key');
  const back = `/admin/pages?page=${page}`;
  const { supabase } = await requireAdmin();
  const cur = (await loadRows(supabase, page)).find((r) => r.key === key);
  if (!PAGE_KEYS.includes(page) || !cur) fail('/admin/pages', 'Unknown section.');
  const { error } = await supabase.from('page_sections').upsert({ page, key, position: cur!.position, enabled: !cur!.enabled }, { onConflict: 'page,key' });
  if (error) { logErr('Could not update the section.', error); fail(back, 'Could not update the section.'); }
  refresh();
  done(back, `${cur!.def.title} is now ${cur!.enabled ? 'hidden' : 'visible'}.`);
}

export async function moveSection(formData: FormData) {
  const page = str(formData, 'page') as PageKey, key = str(formData, 'key'), dir = str(formData, 'dir');
  const back = `/admin/pages?page=${page}`;
  const { supabase } = await requireAdmin();
  const list = await loadRows(supabase, page);
  const i = list.findIndex((r) => r.key === key);
  const j = dir === 'up' ? i - 1 : i + 1;
  if (!PAGE_KEYS.includes(page) || i < 0) fail('/admin/pages', 'Unknown section.');
  if (j < 0 || j >= list.length) fail(back, 'It is already at the edge.');
  [list[i], list[j]] = [list[j], list[i]];
  const rows = list.map((r, idx) => ({ page, key: r.key, position: idx, enabled: r.enabled}));
  const { error } = await supabase.from('page_sections').upsert(rows, { onConflict: 'page,key' });
  if (error) { logErr('Could not reorder the sections', error); fail(back, 'Could not reorder the sections.'); }
  refresh();
  done(back, 'Order updated.');
}

export async function resetPage(formData: FormData) {
  const page = str(formData, 'page') as PageKey;
  const back = `/admin/pages?page=${page}`;
  const { supabase } = await requireAdmin();
  if (!PAGE_KEYS.includes(page)) fail('/admin/pages', 'Unknown page.');
  if (formData.get('confirm') !== 'yes') fail(back, 'Tick the box to confirm the reset.');
  const { error } = await supabase.from('page_sections').delete().eq('page', page).select('page');
  if (error) { logErr('resetPage', error); fail(back, 'Could not reset the page.'); }
  refresh();
  done(back, 'Page reset to the defaults.');
}
