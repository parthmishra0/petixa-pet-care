import { requestAppointed } from '@/app/actions/providers';
import LocationFields from '@/components/LocationFields';
import { TYPE_META, type ProviderType } from '@/lib/providers';
import { UserCheck } from 'lucide-react';

type Props = { back: string; pin?: string; city?: string; service?: string; open?: boolean; error?: string; message?: string; defaults?: { name?: string; phone?: string; email?: string; pet?: string; state?: string; area?: string } };

/** "Request a Petixa-appointed partner": goes to Admin > Inquiries so the team can assign someone. */
export default function AppointForm({ back, pin = '', city = '', service = '', open = false, error, message, defaults }: Props) {
  const place = pin || city || 'you';
  const noun = service === 'dog_walker' ? 'Walker' : service === 'pet_sitter' ? 'Sitter' : service === 'groomer' ? 'Groomer' : service === 'vet' ? 'Vet' : 'Sitter/Walker';
  return (
    <section id="appoint" className="card scroll-mt-24 overflow-hidden">
      <details open={open || !!error || !!message} className="group">
        <summary className="flex cursor-pointer list-none items-start gap-4 p-6 [&::-webkit-details-marker]:hidden">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--r-input)] border border-gray-200 bg-surface"><UserCheck className="h-5 w-5 text-brand" aria-hidden /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-semibold tracking-tight">Request a Petixa-Appointed {noun} Near Your Home{place !== 'you' ? ` (${place})` : ''}</span>
            <span className="mt-1 block text-sm text-slate-600">Tell us what you need. Our team finds, vets and appoints a partner for you, then arranges a meet-and-greet before any booking.</span>
          </span>
          <span className="btn-outline btn-sm shrink-0 group-open:hidden">Request</span>
        </summary>
        <div className="border-t border-gray-100 p-6">
          {error && <p role="alert" className="mb-4 rounded-[var(--r-input)] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
          {message && <p role="status" className="mb-4 rounded-[var(--r-input)] border border-gray-200 bg-surface px-3 py-2 text-sm text-ink">{message}</p>}
          <form action={requestAppointed} className="space-y-4">
            <input type="hidden" name="back" value={back} />
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <LocationFields gps postCoords={false} defaults={{ pincode: pin, city, state: defaults?.state, area: defaults?.area }} localityName="area" localityLabel="Locality or area (optional)" required={false} />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ap-service" className="label">Service needed</label>
                <select id="ap-service" name="service_needed" required defaultValue={service} className="input">
                  <option value="" disabled>Select</option>
                  {(Object.keys(TYPE_META) as ProviderType[]).map((t) => <option key={t} value={t}>{TYPE_META[t].label}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="ap-pet" className="label">Your pet</label>
                <input id="ap-pet" name="pet_details" required defaultValue={defaults?.pet ?? ''} placeholder="Bruno, Labrador, 4 years" className="input" />
              </div>
              <div>
                <label htmlFor="ap-start" className="label">From (optional)</label>
                <input id="ap-start" name="preferred_date" type="date" className="input" />
              </div>
              <div>
                <label htmlFor="ap-end" className="label">Until (optional)</label>
                <input id="ap-end" name="end_date" type="date" className="input" />
              </div>
              <div>
                <label htmlFor="ap-name" className="label">Your name</label>
                <input id="ap-name" name="name" required autoComplete="name" defaultValue={defaults?.name ?? ''} className="input" />
              </div>
              <div>
                <label htmlFor="ap-phone" className="label">Mobile number</label>
                <input id="ap-phone" name="phone" type="tel" required autoComplete="tel" defaultValue={defaults?.phone ?? ''} placeholder="98450 12345" className="input" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="ap-email" className="label">Email (optional)</label>
                <input id="ap-email" name="email" type="email" autoComplete="email" defaultValue={defaults?.email ?? ''} className="input" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="ap-msg" className="label">Anything we should know (optional)</label>
                <textarea id="ap-msg" name="message" rows={3} placeholder="Timings, temperament, medical needs" className="input" />
              </div>
            </div>
            <button className="btn-primary btn-lg w-full sm:w-auto">Request an appointed partner</button>
            <p className="text-xs text-slate-500">Your phone number is seen only by the Petixa team.</p>
          </form>
        </div>
      </details>
    </section>
  );
}
