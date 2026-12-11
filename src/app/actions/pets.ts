'use server';

import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { petSchema, firstError } from '@/lib/schemas';
import { fail, done, requireUser } from '@/lib/utils';
import { checkPetBasics, monthsSince } from '@/lib/petPhoto';

const str = (f: FormData, k: string) => String(f.get(k) ?? '');
const opt = (f: FormData, k: string) => {
  const v = str(f, k).trim();
  return v === '' ? undefined : v;
};

async function uploadPhoto(supabase: Awaited<ReturnType<typeof requireUser>>['supabase'], userId: string, file: FormDataEntryValue | null, back: string) {
  if (!(file instanceof File) || file.size === 0) return null;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) fail(back, 'Photos must be JPG, PNG or WebP');
  if (file.size > 5 * 1024 * 1024) fail(back, 'Photo must be under 5 MB');
  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from('pets-and-rescues').upload(path, await file.arrayBuffer(), { contentType: file.type });
  if (error) fail(back, 'Could not upload the photo. Please try again.');
  return supabase.storage.from('pets-and-rescues').getPublicUrl(path).data.publicUrl;
}

function parsePet(formData: FormData, back: string) {
  const parsed = petSchema.safeParse({
    name: str(formData, 'name'),
    species: str(formData, 'species'),
    breed: str(formData, 'breed'),
    age_months: opt(formData, 'age_months'),
    weight_kg: opt(formData, 'weight_kg'),
    vaccination_status: str(formData, 'vaccination_status'),
    temperament: str(formData, 'temperament'),
    dietary_notes: str(formData, 'dietary_notes'),
    medical_notes: str(formData, 'medical_notes'),
  });
  if (!parsed.success) fail(back, firstError(parsed.error));
  const date_of_birth = str(formData, 'date_of_birth').trim();
  const identifying_marks = str(formData, 'identifying_marks').trim();
  const problem = checkPetBasics(date_of_birth, identifying_marks);
  if (problem) fail(back, problem);
  return { ...parsed.data!, date_of_birth, identifying_marks, age_months: monthsSince(date_of_birth) };
}

export async function createPet(formData: FormData) {
  const { supabase, user } = await requireUser('/pets/new');
  const v = parsePet(formData, '/pets/new');
  const photo = await uploadPhoto(supabase, user.id, formData.get('photo'), '/pets/new');
  if (!photo) fail('/pets/new', 'Add a photo of your pet');
  const { error } = await supabase.from('pets').insert({
    date_of_birth: v.date_of_birth,
    identifying_marks: v.identifying_marks,
    owner_id: user.id,
    name: v.name,
    species: v.species,
    breed: v.breed || null,
    age_months: v.age_months ?? null,
    weight_kg: v.weight_kg ?? null,
    vaccination_status: v.vaccination_status,
    temperament: v.temperament || null,
    dietary_notes: v.dietary_notes || null,
    medical_notes: v.medical_notes || null,
    photo_url: photo,
  });
  if (error) fail('/pets/new', 'Could not save your pet. Please try again.');
  revalidatePath('/pets');
  revalidatePath('/', 'layout');
  done('/pets', `${v.name} has been added.`);
}

export async function updatePet(formData: FormData) {
  const id = str(formData, 'id');
  const back = `/pets/${id}`;
  const { supabase, user } = await requireUser(back);
  const v = parsePet(formData, back);
  const photo = await uploadPhoto(supabase, user.id, formData.get('photo'), back);
  const patch: Record<string, unknown> = {
    date_of_birth: v.date_of_birth,
    identifying_marks: v.identifying_marks,
    name: v.name,
    species: v.species,
    breed: v.breed || null,
    age_months: v.age_months ?? null,
    weight_kg: v.weight_kg ?? null,
    vaccination_status: v.vaccination_status,
    temperament: v.temperament || null,
    dietary_notes: v.dietary_notes || null,
    medical_notes: v.medical_notes || null,
  };
  if (photo) patch.photo_url = photo;
  const { error } = await supabase.from('pets').update(patch).eq('id', id);
  if (error) fail(back, 'Could not update your pet. Please try again.');
  revalidatePath('/pets');
  done(back, 'Profile updated.');
}

export async function deletePet(formData: FormData) {
  const id = str(formData, 'id');
  const { supabase } = await requireUser('/pets');
  const { error } = await supabase.from('pets').delete().eq('id', id);
  if (error) fail(`/pets/${id}`, 'Could not delete this pet.');
  revalidatePath('/pets');
  revalidatePath('/', 'layout');
  done('/pets', 'Pet profile deleted.');
}

/** Quick "list your pet" step on /providers. Unlocks the nearby partner list as soon as it saves. */
export async function addFirstPet(formData: FormData) {
  const back = str(formData, 'back').startsWith('/') && !str(formData, 'back').startsWith('//') ? str(formData, 'back') : '/providers';
  const { supabase, user } = await requireUser(back);
  const species = str(formData, 'species') === 'cat' ? 'cat' : 'dog';
  const name = str(formData, 'name').trim();
  if (name.length < 1 || name.length > 80) fail(back, 'Enter your pet’s name');
  const years = opt(formData, 'age_years');
  const yearsN = years === undefined ? null : Number(years);
  if (yearsN !== null && (!Number.isFinite(yearsN) || yearsN < 0 || yearsN > 25)) fail(back, 'Enter your pet’s age in years, for example 3 or 0.5');
  const { error } = await supabase.from('pets').insert({
    owner_id: user.id,
    name,
    species,
    breed: opt(formData, 'breed')?.slice(0, 80) ?? null,
    age_months: yearsN === null ? null : Math.round(yearsN * 12),
    vaccination_status: 'unknown',
    temperament: opt(formData, 'temperament')?.slice(0, 500) ?? null,
  });
  if (error) fail(back, 'Could not save your pet. Please try again.');
  revalidatePath('/', 'layout');
  done(back, `${name} is listed. Here are care partners near your home.`);
}
