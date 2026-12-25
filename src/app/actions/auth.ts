'use server';

import { lookupPin } from '@/lib/pincode';
import { redirect } from 'next/navigation';
import { uploadPetPhoto, checkPetBasics, monthsSince } from '@/lib/petPhoto';
import { getPartner } from '@/lib/jobs';
import { hasWaitingDraft } from '@/lib/join';
import { finishJoin } from '@/lib/join-save';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { loginSchema, signupSchema, emailSchema, resetSchema, onboardingSchema, petSchema, firstError } from '@/lib/schemas';
import { fail, done, siteUrl, homeFor, safeNext, getSessionProfile } from '@/lib/utils';
import { sendEmail, esc } from '@/lib/adapters';
import { saveLocationFromForm, flagLocationSync } from '@/lib/location';
import { googleEnabled } from '@/lib/googleAuth';

const str = (f: FormData, k: string) => String(f.get(k) ?? '');

export async function login(formData: FormData) {
  const next = safeNext(str(formData, 'next'), '');
  const back = `/login${next ? `?next=${encodeURIComponent(next)}` : ''}`;
  const parsed = loginSchema.safeParse({ email: str(formData, 'email'), password: str(formData, 'password') });
  if (!parsed.success) fail(back, firstError(parsed.error));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data!);
  if (error || !data.user) fail(back, error?.message === 'Email not confirmed' ? 'Please confirm your email first. Check your inbox for the link.' : 'Incorrect email or password');
  const { data: profile } = await supabase.from('profiles').select('role, onboarded').eq('id', data!.user!.id).maybeSingle();
  await flagLocationSync();
  // Registered as a partner by email, then opened the email link on another phone: finish that instead.
  if (next.startsWith('/join') || (await hasWaitingDraft(supabase, data!.user!))) redirect(await finishJoin());
  if (profile && !profile.onboarded) redirect(`/onboarding${next ? `?next=${encodeURIComponent(next)}` : ''}`);
  redirect(next || homeFor(profile?.role ?? 'pet_parent'));
}

export async function signup(formData: FormData) {
  // The form asks for the PIN code only. If the browser sent it before the city came back, look it up here.
  if (!str(formData, 'city').trim()) {
    const place = await lookupPin(str(formData, 'pincode').trim());
    if (place.ok) { formData.set('city', place.city); formData.set('state', place.state); }
  }
  const parsed = signupSchema.safeParse({
    full_name: str(formData, 'full_name'),
    email: str(formData, 'email'),
    password: str(formData, 'password'),
    phone: str(formData, 'phone'),
    city: str(formData, 'city'),
  });
  const next = safeNext(str(formData, 'next'), '');
  const nq = next ? `?next=${encodeURIComponent(next)}` : '';
  const pin = str(formData, 'pincode').trim();
  if (!/^[1-9][0-9]{5}$/.test(pin)) fail(`/signup${nq}`, 'Enter a valid 6-digit PIN code');
  if (!parsed.success) fail(`/signup${nq}`, firstError(parsed.error));
  const v = parsed.data!;
  const supabase = await createClient();
  const origin = await siteUrl();
  const { data, error } = await supabase.auth.signUp({
    email: v.email,
    password: v.password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(`/onboarding${nq}`)}`,
      data: { full_name: v.full_name, phone: v.phone, city: v.city, pincode: pin, state: str(formData, 'state').trim(), locality: str(formData, 'area').trim() },
    },
  });
  if (error) fail(`/signup${nq}`, error.message);
  if (data.session) {
    await saveLocationFromForm(supabase, formData);
    redirect(`/onboarding${nq}`);
  }
  done('/login', 'Account created. Check your email and tap the confirmation link to continue.');
}

/** Sign in or sign up with Google. New Google accounts finish their profile on the onboarding page. */
export async function googleSignIn(formData: FormData) {
  const next = safeNext(str(formData, 'next'), '');
  const from = safeNext(str(formData, 'from'), '/login');
  // Until Google is switched on in Supabase, show a plain message instead of Supabase's error page.
  if ((await googleEnabled(true)) === false) fail(from, 'Google sign-in is not switched on yet. Please use email for now.');
  const supabase = await createClient();
  const origin = await siteUrl();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${origin}/auth/callback${next ? `?next=${encodeURIComponent(next)}` : ''}`, queryParams: { prompt: 'select_account' } },
  });
  if (error || !data?.url) fail(from, 'Google sign-in is not switched on yet. Please use email for now.');
  redirect(data!.url);
}

export async function magicLink(formData: FormData) {
  const next = safeNext(str(formData, 'next'), '');
  const back = `/login${next ? `?next=${encodeURIComponent(next)}` : ''}`;
  const parsed = emailSchema.safeParse({ email: str(formData, 'email') });
  if (!parsed.success) fail(back, firstError(parsed.error));
  const supabase = await createClient();
  const origin = await siteUrl();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data!.email,
    options: { emailRedirectTo: `${origin}/auth/callback${next ? `?next=${encodeURIComponent(next)}` : ''}`, shouldCreateUser: false },
  });
  if (error) fail(back, 'We could not find an account with that email. Sign up first.');
  done('/login', 'Sign-in link sent. Check your email.');
}

export async function forgotPassword(formData: FormData) {
  const parsed = emailSchema.safeParse({ email: str(formData, 'email') });
  if (!parsed.success) fail('/forgot-password', firstError(parsed.error));
  const supabase = await createClient();
  const origin = await siteUrl();
  await supabase.auth.resetPasswordForEmail(parsed.data!.email, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  });
  done('/forgot-password', 'If that email has an account, a reset link is on its way.');
}

export async function resetPassword(formData: FormData) {
  const parsed = resetSchema.safeParse({ password: str(formData, 'password'), confirm: str(formData, 'confirm') });
  if (!parsed.success) fail('/reset-password', firstError(parsed.error));
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) fail('/forgot-password', 'Your reset link has expired. Request a new one.');
  const { error } = await supabase.auth.updateUser({ password: parsed.data!.password });
  if (error) fail('/reset-password', error.message);
  done('/dashboard', 'Password updated.');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/');
}

export async function completeOnboarding(formData: FormData) {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user) redirect('/login');
  const parsed = onboardingSchema.safeParse({ phone: str(formData, 'phone'), city: str(formData, 'city') });
  const next = safeNext(str(formData, 'next'), '');
  const nq = next ? `?next=${encodeURIComponent(next)}` : '';
  if (!parsed.success) fail(`/onboarding${nq}`, firstError(parsed.error));
  if (!/^[1-9][0-9]{5}$/.test(str(formData, 'pincode').trim())) fail(`/onboarding${nq}`, 'Enter a valid 6-digit PIN code');
  const isPartner = !!(await getPartner(supabase, user!.id));

  // Every pet parent adds their pet at sign-up: name, type, birth date, a mark to identify them and a photo.
  if (!isPartner) {
  const petName = str(formData, 'pet_name').trim();
  if (!petName) fail(`/onboarding${nq}`, 'Enter your pet’s name');
  const pet = petSchema.safeParse({
    name: petName,
    species: str(formData, 'pet_species') || 'dog',
    breed: str(formData, 'pet_breed'),
    age_months: undefined,
    weight_kg: undefined,
    vaccination_status: 'unknown',
  });
  if (!pet.success) fail(`/onboarding${nq}`, firstError(pet.error));
  const dob = str(formData, 'pet_dob').trim();
  const marks = str(formData, 'pet_marks').trim();
  const problem = checkPetBasics(dob, marks);
  if (problem) fail(`/onboarding${nq}`, problem);
  const photo = await uploadPetPhoto(supabase, user!.id, formData.get('pet_photo'));
  if (photo.error) fail(`/onboarding${nq}`, photo.error);
  if (!photo.url) fail(`/onboarding${nq}`, 'Add a photo of your pet');
  {
    const { error } = await supabase.from('pets').insert({
      owner_id: user!.id,
      name: pet.data!.name,
      species: pet.data!.species,
      breed: pet.data!.breed || null,
      age_months: monthsSince(dob),
      vaccination_status: 'unknown',
      date_of_birth: dob,
      identifying_marks: marks,
      photo_url: photo.url,
    });
    if (error) fail(`/onboarding${nq}`, 'Could not save your pet. Please try again.');
  }
  }

  const { error } = await supabase
    .from('profiles')
    .update({ phone: parsed.data!.phone, city: parsed.data!.city, onboarded: true })
    .eq('id', user!.id);
  if (error) fail(`/onboarding${nq}`, 'Could not save your details. Please try again.');
  await saveLocationFromForm(supabase, formData);

  if (profile?.email) {
    await sendEmail(
      profile.email,
      'Welcome to Petixa',
      `<p>Hi ${esc(profile.full_name || 'there')},</p><p>Your Petixa account is ready. Every walk, stay and grooming session is done by a trained Petixa partner, and you get a check-in note with a photo each time.</p>`,
    );
  }
  revalidatePath('/', 'layout');
  if (next) redirect(next);
  if (isPartner) redirect('/jobs');
  redirect('/dashboard');
}

export async function adminLogin(formData: FormData) {
  const parsed = loginSchema.safeParse({ email: str(formData, 'email'), password: str(formData, 'password') });
  if (!parsed.success) fail('/admin/login', firstError(parsed.error));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data!);
  if (error || !data.user) fail('/admin/login', 'Incorrect email or password');
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', data!.user!.id).maybeSingle();
  if (profile?.role !== 'admin') {
    await supabase.auth.signOut();
    fail('/admin/login', 'This account does not have admin access.');
  }
  redirect('/admin');
}

export async function adminSignOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}
