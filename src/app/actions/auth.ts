'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { loginSchema, signupSchema, emailSchema, resetSchema, onboardingSchema, petSchema, firstError } from '@/lib/schemas';
import { fail, done, siteUrl, homeFor, safeNext, getSessionProfile } from '@/lib/utils';
import { sendEmail } from '@/lib/adapters';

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
  if (profile && !profile.onboarded) redirect('/onboarding');
  redirect(next || homeFor(profile?.role ?? 'pet_parent'));
}

export async function signup(formData: FormData) {
  const parsed = signupSchema.safeParse({
    full_name: str(formData, 'full_name'),
    email: str(formData, 'email'),
    password: str(formData, 'password'),
    phone: str(formData, 'phone'),
    city: str(formData, 'city'),
  });
  if (!parsed.success) fail('/signup', firstError(parsed.error));
  const v = parsed.data!;
  const supabase = await createClient();
  const origin = await siteUrl();
  const { data, error } = await supabase.auth.signUp({
    email: v.email,
    password: v.password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/onboarding`,
      data: { full_name: v.full_name, phone: v.phone, city: v.city },
    },
  });
  if (error) fail('/signup', error.message);
  if (data.session) redirect('/onboarding');
  done('/login', 'Account created. Check your email and tap the confirmation link to continue.');
}

export async function magicLink(formData: FormData) {
  const parsed = emailSchema.safeParse({ email: str(formData, 'email') });
  if (!parsed.success) fail('/login', firstError(parsed.error));
  const supabase = await createClient();
  const origin = await siteUrl();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data!.email,
    options: { emailRedirectTo: `${origin}/auth/callback`, shouldCreateUser: false },
  });
  if (error) fail('/login', 'We could not find an account with that email. Sign up first.');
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
  redirect('/');
}

export async function completeOnboarding(formData: FormData) {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user) redirect('/login');
  const parsed = onboardingSchema.safeParse({ phone: str(formData, 'phone'), city: str(formData, 'city') });
  if (!parsed.success) fail('/onboarding', firstError(parsed.error));
  const wantsHandler = formData.get('wants_handler') === 'on';

  const petName = str(formData, 'pet_name').trim();
  if (petName) {
    const pet = petSchema.safeParse({
      name: petName,
      species: str(formData, 'pet_species') || 'dog',
      breed: str(formData, 'pet_breed'),
      age_months: str(formData, 'pet_age_months') || undefined,
      weight_kg: undefined,
      vaccination_status: str(formData, 'pet_vaccination') || 'unknown',
    });
    if (!pet.success) fail('/onboarding', firstError(pet.error));
    const { error } = await supabase.from('pets').insert({
      owner_id: user!.id,
      name: pet.data!.name,
      species: pet.data!.species,
      breed: pet.data!.breed || null,
      age_months: pet.data!.age_months ?? null,
      vaccination_status: pet.data!.vaccination_status,
    });
    if (error) fail('/onboarding', 'Could not save your pet. Please try again.');
  }

  const { error } = await supabase
    .from('profiles')
    .update({ phone: parsed.data!.phone, city: parsed.data!.city, onboarded: true, wants_handler: wantsHandler })
    .eq('id', user!.id);
  if (error) fail('/onboarding', 'Could not save your details. Please try again.');

  if (profile?.email) {
    await sendEmail(
      profile.email,
      'Welcome to Petixa',
      `<p>Hi ${profile.full_name || 'there'},</p><p>Your Petixa account is ready. Every walk, stay and grooming session is done by a trained Petixa handler, and you get a check-in note with a photo each time.</p>`,
    );
  }
  revalidatePath('/', 'layout');
  redirect(wantsHandler && profile?.role === 'pet_parent' ? '/dashboard?message=Thanks. Our team will contact you about handler training.' : '/dashboard');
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
