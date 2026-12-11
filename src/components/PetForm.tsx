import { Field, SelectField, TextArea } from '@/components/ui';
import type { Row } from '@/lib/utils';
import PhotoInput from '@/components/PhotoInput';

export default function PetForm({ action, pet, submitLabel }: { action: (f: FormData) => Promise<void>; pet?: Row; submitLabel: string }) {
  return (
    <form action={action} className="card space-y-5 p-6">
      {pet && <input type="hidden" name="id" value={pet.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Name" defaultValue={pet?.name} required />
        <SelectField name="species" label="Species" options={['dog', 'cat', 'other']} defaultValue={pet?.species ?? 'dog'} required />
        <Field name="breed" label="Breed" defaultValue={pet?.breed} placeholder="Labrador, Indie, Shih Tzu…" />
        <SelectField
          name="vaccination_status"
          label="Vaccination status"
          options={[
            { value: 'up_to_date', label: 'Up to date' },
            { value: 'due_soon', label: 'Due soon' },
            { value: 'overdue', label: 'Overdue' },
            { value: 'unknown', label: 'Not sure' },
          ]}
          defaultValue={pet?.vaccination_status ?? 'unknown'}
          required
        />
        <div>
          <label htmlFor="date_of_birth" className="label">Date of birth</label>
          <input id="date_of_birth" name="date_of_birth" type="date" required max={new Date().toISOString().slice(0, 10)} defaultValue={pet?.date_of_birth ?? ''} className="input" />
          <p className="mt-1 text-xs text-gray-500">If you are not sure, pick your best guess.</p>
        </div>
        <Field name="weight_kg" label="Weight in kg" type="number" defaultValue={pet?.weight_kg} />
      </div>
      <div>
        <label htmlFor="identifying_marks" className="label">A mark to identify them</label>
        <input id="identifying_marks" name="identifying_marks" required minLength={2} maxLength={300} defaultValue={pet?.identifying_marks ?? ''} className="input" placeholder="White patch on the chest, left ear folds down" />
      </div>
      <TextArea name="temperament" label="Temperament" defaultValue={pet?.temperament} placeholder="Friendly, nervous around bikes, pulls on the leash…" />
      <TextArea name="dietary_notes" label="Dietary notes" defaultValue={pet?.dietary_notes} placeholder="Food, portions, allergies…" />
      <TextArea name="medical_notes" label="Medical notes" defaultValue={pet?.medical_notes} placeholder="Conditions, medication, things your partner must know…" />
      <div>
        <label htmlFor="photo" className="label">Photo</label>
        {pet?.photo_url && <p className="mb-2 text-xs text-gray-500">A photo is already saved. Choose a new one only to replace it.</p>}
        <PhotoInput id="photo" name="photo" required={!pet?.photo_url} className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand" />
        <p className="mt-1 text-xs text-gray-500">JPG, PNG or WebP. Big phone photos are made smaller for you.</p>
      </div>
      <button className="btn-primary">{submitLabel}</button>
    </form>
  );
}
