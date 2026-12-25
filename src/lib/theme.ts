import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';

const SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
export const FONTS = {
  friendly: { label: 'Petixa (Anek)', body: `var(--font-anek), ${SANS}`, head: `var(--font-anek), ${SANS}` },
  modern: { label: 'Modern sans', body: SANS, head: SANS },
  rounded: { label: 'Warm rounded', body: 'ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Varela Round", Nunito, Quicksand, system-ui, sans-serif', head: 'ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Varela Round", Nunito, Quicksand, system-ui, sans-serif' },
  editorial: { label: 'Clean editorial', body: SANS, head: 'Georgia, "Times New Roman", Times, serif' },
} as const;
export type FontKey = keyof typeof FONTS;

export const ROUNDNESS = {
  sharp: { label: 'Sharp', btn: '0.25rem', card: '0.25rem', input: '0.25rem' },
  soft: { label: 'Soft', btn: '0.5rem', card: '0.5rem', input: '0.5rem' },
  friendly: { label: 'Friendly', btn: '0.875rem', card: '1.375rem', input: '0.75rem' },
  pill: { label: 'Pill', btn: '9999px', card: '1.5rem', input: '1rem' },
} as const;
export type RoundKey = keyof typeof ROUNDNESS;

export const HERO_LAYOUTS = {
  split: 'Split: text on the left, visual on the right',
  centered: 'Centered: text in the middle',
  overlay: 'Full-width image with text on top',
} as const;
export type HeroKey = keyof typeof HERO_LAYOUTS;

export type Theme = {
  primary: string; accent: string; background: string; text: string;
  font: FontKey; roundness: RoundKey; hero: HeroKey;
  logo_url: string; logo_height: number; favicon_url: string; og_image_url: string;
};
export type General = {
  site_name: string; announcement_text: string; announcement_on: boolean;
  whatsapp: string; whatsapp_button_on: boolean; seo_title: string; seo_description: string;
  email: string; instagram: string; facebook: string; youtube: string; x: string; linkedin: string;
  /** Google Analytics Measurement ID, like G-XXXXXXXXXX. Empty means no analytics. */
  ga_id: string;
};

export const DEFAULT_LOGO = '/petixa-logo.png';
/** The exact red of the Petixa logo mark. Used for the site header and the phone browser's top bar. */
export const LOGO_RED = '#EA3829';
export const DEFAULT_THEME: Theme = {
  primary: '#CF2B1A', accent: '#4A0E14', background: '#FFFFFF', text: '#2B0D10',
  font: 'friendly', roundness: 'pill', hero: 'split',
  logo_url: DEFAULT_LOGO, logo_height: 40, favicon_url: '', og_image_url: '',
};
export const DEFAULT_GENERAL: General = {
  site_name: 'Petixa Pet Care', announcement_text: '', announcement_on: false,
  whatsapp: '', whatsapp_button_on: true, seo_title: '', seo_description: '',
  email: '', instagram: '', facebook: '', youtube: '', x: '', linkedin: '', ga_id: '',
};

export const HEX = /^#[0-9a-fA-F]{6}$/;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://petixa.in').replace(/\/$/, '');

/** Only relative paths and https URLs are accepted anywhere an admin can enter a link or image. */
export function safeLink(v: string, opts: { mailto?: boolean } = {}): string | null {
  const s = v.trim();
  if (!s) return '';
  if (s.length > 500) return null;
  if (s.startsWith('/') && !s.startsWith('//')) return s;
  if (s.startsWith('#')) return s;
  if (/^https:\/\/[^\s]+$/i.test(s)) return s;
  if (opts.mailto && /^(mailto:|tel:)[^\s]+$/i.test(s)) return s;
  return null;
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const chan = (c: number[]) => c.map((n) => Math.round(Math.max(0, Math.min(255, n)))).join(' ');
const darken = (hex: string, f: number) => chan(rgb(hex).map((n) => n * (1 - f)));
const lighten = (hex: string, f: number) => chan(rgb(hex).map((n) => n + (255 - n) * f));

export function themeCss(t: Theme): string {
  const r = ROUNDNESS[t.roundness];
  const f = FONTS[t.font];
  return `:root{--brand:${chan(rgb(t.primary))};--brand-dark:${darken(t.primary, 0.14)};--brand-soft:${lighten(t.primary, 0.92)};--accent:${chan(rgb(t.accent))};--bg:${chan(rgb(t.background))};--ink:${chan(rgb(t.text))};--r-btn:${r.btn};--r-card:${r.card};--r-input:${r.input};--font-body:${f.body};--font-head:${f.head}}`;
}

type Raw = Record<string, unknown>;
function mergeTheme(raw: Raw): Theme {
  const t = { ...DEFAULT_THEME };
  for (const k of ['primary', 'accent', 'background', 'text'] as const) if (typeof raw[k] === 'string' && HEX.test(raw[k] as string)) t[k] = raw[k] as string;
  if (typeof raw.font === 'string' && raw.font in FONTS) t.font = raw.font as FontKey;
  if (typeof raw.roundness === 'string' && raw.roundness in ROUNDNESS) t.roundness = raw.roundness as RoundKey;
  if (typeof raw.hero === 'string' && raw.hero in HERO_LAYOUTS) t.hero = raw.hero as HeroKey;
  const h = Number(raw.logo_height);
  if (Number.isFinite(h) && h >= 24 && h <= 80) t.logo_height = Math.round(h);
  for (const k of ['logo_url', 'favicon_url', 'og_image_url'] as const) {
    if (typeof raw[k] === 'string') { const s = safeLink(raw[k] as string); if (s !== null && (s || k !== 'logo_url')) t[k] = s; }
  }
  return t;
}
function mergeGeneral(raw: Raw): General {
  const g = { ...DEFAULT_GENERAL };
  for (const k of Object.keys(DEFAULT_GENERAL) as Array<keyof General>) {
    const v = raw[k];
    if (k === 'announcement_on' || k === 'whatsapp_button_on') { if (typeof v === 'boolean') g[k] = v; }
    else if (typeof v === 'string') (g as Record<string, unknown>)[k] = v.slice(0, k === 'seo_description' ? 320 : 300);
  }
  if (!g.site_name.trim()) g.site_name = DEFAULT_GENERAL.site_name;
  return g;
}

/* Only the saved rows are cached, so a new deploy with new defaults shows them at once. */
const getRawSettings = unstable_cache(
  async () => {
    const { data } = await publicClient().from('site_settings').select('key, value').in('key', ['theme', 'general']);
    return Object.fromEntries((data ?? []).map((r: { key: string; value: Raw }) => [r.key, r.value ?? {}])) as Record<string, Raw>;
  },
  ['site-settings-raw'],
  { revalidate: 300, tags: ['site'] },
);
export async function getSiteSettings() {
  const by = await getRawSettings();
  return { theme: mergeTheme(by.theme ?? {}), general: mergeGeneral(by.general ?? {}) };
}

export const whatsappLink = (n: string) => {
  const d = n.replace(/\D/g, '');
  return d ? `https://wa.me/${d.length === 10 ? '91' + d : d}` : '';
};

export const DEFAULT_SEO_TITLE = 'Petixa Pet Care | Trained pet sitters, dog walkers and on-call vets';
export const DEFAULT_SEO_DESCRIPTION = 'Request trained, vetted pet sitters, dog walkers and on-call vets in your neighbourhood. Photo check-ins on every visit.';
export const phoneDisplay = (n: string) => {
  const d = n.replace(/\D/g, '');
  const t = d.length === 12 && d.startsWith('91') ? d.slice(2) : d;
  return t.length === 10 ? `+91 ${t.slice(0, 5)} ${t.slice(5)}` : n;
};
