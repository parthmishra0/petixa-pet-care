import { savePetBasics } from '@/app/actions/match';
import PhotoInput from '@/components/PhotoInput';

type Pet = { id: string; name: string; species: string; date_of_birth?: string | null; identifying_marks?: string | null; photo_url?: string | null };

/** Name, type, birth date, a mark to identify them and a photo. Every field is required. */
export default function PetBasicsForm({ back, pet, tone, error }: { back: string; pet?: Pet | null; tone: string; error?: string }) {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={savePetBasics} className="space-y-4">
      <input type="hidden" name="back" value={back} />
      {pet && <input type="hidden" name="id" value={pet.id} />}
      <div>
        <p className={`text-sm font-semibold ${tone}`}>First, your pet</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">{pet ? `A few details about ${pet.name}` : 'Tell us about your pet'}</h2>
        <p className="mt-1 text-sm text-muted">Partners use these to recognise and care for your pet. All fields are needed.</p>
      </div>
      {error && <p className="rounded-xl bg-brand-soft px-4 py-3 text-sm font-medium text-brand-dark" role="alert">{error}</p>}
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="pb-name" className="label">Pet name</label>
          <input id="pb-name" name="name" required maxLength={80} defaultValue={pet?.name ?? ''} className="input" placeholder="Bruno" />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="pb-species" className="label">Pet type</label>
          <select id="pb-species" name="species" defaultValue={pet?.species ?? 'dog'} className="input">
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="col-span-2">
          <label htmlFor="pb-dob" className="label">Date of birth</label>
          <input id="pb-dob" name="date_of_birth" type="date" required max={today} defaultValue={pet?.date_of_birth ?? ''} className="input" />
          <p className="mt-1 text-xs text-muted">If you are not sure, pick your best guess.</p>
        </div>
        <div className="col-span-2">
          <label htmlFor="pb-marks" className="label">A mark to identify them</label>
          <input id="pb-marks" name="identifying_marks" required minLength={2} maxLength={300} defaultValue={pet?.identifying_marks ?? ''} className="input" placeholder="White patch on the chest, left ear folds down" />
        </div>
        <div className="col-span-2">
          <label htmlFor="pb-photo" className="label">Photo of your pet</label>
          {pet?.photo_url && <p className="mb-2 text-xs text-muted">A photo is already saved. Choose a new one only to replace it.</p>}
          <PhotoInput id="pb-photo" name="photo" required={!pet?.photo_url} className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand" />
          <p className="mt-1 text-xs text-muted">JPG, PNG or WebP. Big phone photos are made smaller for you.</p>
        </div>
      </div>
      <button className="btn-primary btn-lg w-full">Save and continue</button>
    </form>
  );
}
