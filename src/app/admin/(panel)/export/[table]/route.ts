import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { toCsv } from '@/lib/utils';

const TABLES = ['bookings', 'payments', 'profiles', 'handler_payouts', 'foster_applications', 'aasra_ghar_rescues', 'b2b_campaigns', 'pets', 'services'];

export async function GET(_req: Request, { params }: { params: Promise<{ table: string }> }) {
  const { table } = await params;
  if (!TABLES.includes(table)) return new NextResponse('Unknown table', { status: 404 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new NextResponse('Unauthorized', { status: 401 });
  const { data: me } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
  if (me?.role !== 'admin') return new NextResponse('Forbidden', { status: 403 });

  const cols = table === 'profiles' ? 'id,email,full_name,phone,city,role,is_verified,onboarded,created_at,updated_at,wants_handler,pincode,locality,state,location_source,location_updated_at' : '*';
  const { data, error } = await supabase.from(table).select(cols).order('created_at', { ascending: false }).limit(10000);
  if (error) return new NextResponse('Export failed', { status: 500 });
  const stamp = new Date().toISOString().slice(0, 10);
  return new NextResponse('\uFEFF' + toCsv(data ?? []), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="petixa-${table}-${stamp}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
