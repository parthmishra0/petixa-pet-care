import crypto from 'node:crypto';

/** Uploads a pet photo and returns its public address, or an error message. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function uploadPetPhoto(supabase: { storage: any }, userId: string, file: FormDataEntryValue | null): Promise<{ url: string | null; error?: string }> {
  if (!(file instanceof File) || file.size === 0) return { url: null };
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return { url: null, error: 'Photos must be JPG, PNG or WebP' };
  if (file.size > 5 * 1024 * 1024) return { url: null, error: 'Photo must be under 5 MB' };
  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from('pets-and-rescues').upload(path, await file.arrayBuffer(), { contentType: file.type });
  if (error) return { url: null, error: 'Could not upload the photo. Please try again.' };
  return { url: supabase.storage.from('pets-and-rescues').getPublicUrl(path).data.publicUrl };
}

/** Checks the three details every pet needs: birth date, a mark to identify them, and a photo. */
export function checkPetBasics(dob: string, marks: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return 'Enter your pet’s date of birth';
  const d = new Date(`${dob}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.getTime() > Date.now()) return 'The date of birth cannot be in the future';
  if (d.getUTCFullYear() < 1990) return 'Check the year of birth';
  if (marks.trim().length < 2) return 'Describe a mark that helps identify your pet, like a white patch on the chest';
  if (marks.trim().length > 300) return 'Keep the identifying mark under 300 characters';
  return null;
}

export const monthsSince = (dob: string) => {
  const d = new Date(`${dob}T00:00:00Z`);
  const n = new Date();
  return Math.max(0, Math.min(300, (n.getUTCFullYear() - d.getUTCFullYear()) * 12 + (n.getUTCMonth() - d.getUTCMonth())));
};
