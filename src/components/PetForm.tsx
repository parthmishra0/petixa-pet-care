import { Field, SelectField, TextArea } from '@/components/ui';
import type { Row } from '@/lib/utils';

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
        <Field name="age_months" label="Age in months" type="number" defaultValue={pet?.age_months} hint="A 2-year-old is 24 months." />
        <Field name="weight_kg" label="Weight in kg" type="number" defaultValue={pet?.weight_kg} />
      </div>
      <TextArea name="temperament" label="Temperament" defaultValue={pet?.temperament} placeholder="Friendly, nervous around bikes, pulls on the leash…" />
      <TextArea name="dietary_notes" label="Dietary notes" defaultValue={pet?.dietary_notes} placeholder="Food, portions, allergies…" />
      <TextArea name="medical_notes" label="Medical notes" defaultValue={pet?.medical_notes} placeholder="Conditions, medication, things your partner must know…" />
      <div>
        <label htmlFor="photo" className="label">Photo</label>
        <input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand" />
        <p className="mt-1 text-xs text-gray-500">JPG, PNG or WebP, up to 5 MB.</p>
      </div>
      <button className="btn-primary">{submitLabel}</button>
    </form>
  );
}
