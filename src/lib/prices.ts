import { getLandingData } from '@/lib/providers';

export type PriceRow = { title: string; price: number; mins: number };

/** Which public service page a row in the services table belongs to. Resort stays are not home boarding, so they stay out. */
function pageFor(category: string, title: string): string | null {
  if (category === 'walking') return 'dog-walking';
  if (category === 'grooming') return 'pet-grooming';
  if (category === 'boarding') return /home/i.test(title) ? 'pet-boarding' : null;
  return null;
}

/** Active prices from the services table, by service page, cheapest first. Services without a price are simply missing. */
export async function getPrices(): Promise<Record<string, PriceRow[]>> {
  const { services } = await getLandingData();
  const out: Record<string, PriceRow[]> = {};
  for (const s of services) {
    const slug = pageFor(String(s.category), String(s.title));
    const price = Number(s.base_price_inr);
    if (slug && price > 0) (out[slug] ??= []).push({ title: String(s.title), price, mins: Number(s.duration_mins) || 0 });
  }
  for (const rows of Object.values(out)) rows.sort((a, b) => a.price - b.price);
  return out;
}

/** "From ₹250", or "From ₹900 a night" for stays. */
export const fromPrice = (rows?: PriceRow[]) => (rows?.length ? `From ₹${rows[0].price.toLocaleString('en-IN')}${rows[0].mins >= 1440 ? ' a night' : ''}` : null);
