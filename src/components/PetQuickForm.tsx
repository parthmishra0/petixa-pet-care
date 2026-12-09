import { addFirstPet } from '@/app/actions/pets';
import { Field, TextArea } from '@/components/ui';
import { Dog, Cat } from 'lucide-react';

/** Step 2 of the unlock flow: one short form, right on the providers page. */
export default function PetQuickForm({ back = '/providers' }: { back?: string }) {
  return (
    <form action={addFirstPet} className="space-y-4">
      <input type="hidden" name="back" value={back} />
      <Field name="name" label="Pet's name" required placeholder="Bruno" />
      <fieldset>
        <legend className="label">Dog or cat</legend>
        <div className="grid grid-cols-2 gap-3">
          {([['dog', 'Dog', Dog], ['cat', 'Cat', Cat]] as const).map(([k, l, I], i) => (
            <label key={k} className="press flex cursor-pointer items-center gap-3 rounded-[var(--r-card)] border border-line p-3.5 font-semibold has-[:checked]:border-brand has-[:checked]:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand">
              <input type="radio" name="species" value={k} defaultChecked={i === 0} className="sr-only" />
              <I className="h-6 w-6" aria-hidden />{l}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="breed" label="Breed" placeholder="Labrador, Indie, Persian…" />
        <div><label htmlFor="age_years" className="label">Age in years</label><input id="age_years" name="age_years" type="number" inputMode="decimal" step="0.5" min="0" max="25" placeholder="3" className="input" /></div>
      </div>
      <TextArea name="temperament" label="Temperament or special needs" rows={3} placeholder="Friendly with people, pulls on the leash, needs medicine at 8 pm…" />
      <button className="btn-primary btn-lg w-full sm:w-auto">Add pet and unlock nearby providers</button>
    </form>
  );
}
