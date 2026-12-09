import { z } from 'zod';

export const CITY_LIST = ['Bengaluru', 'Bhilai', 'Raipur'] as const;

const phone = z
  .string()
  .trim()
  .regex(/^(\+91)?[\s-]?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number');

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(1, 'Enter your password'),
});

export const signupSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name').max(80),
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
  phone,
  city: z.enum(CITY_LIST, { errorMap: () => ({ message: 'Choose your city' }) }),
});

export const emailSchema = z.object({ email: z.string().trim().email('Enter a valid email') });

export const resetSchema = z
  .object({ password: z.string().min(8, 'Password must be at least 8 characters').max(72), confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: 'Passwords do not match', path: ['confirm'] });

export const onboardingSchema = z.object({
  phone,
  city: z.enum(CITY_LIST, { errorMap: () => ({ message: 'Choose your city' }) }),
});

export const petSchema = z.object({
  name: z.string().trim().min(1, 'Enter your pet’s name').max(80),
  species: z.enum(['dog', 'cat', 'other']),
  breed: z.string().trim().max(80).optional().or(z.literal('')),
  age_months: z.coerce.number().int().min(0, 'Age cannot be negative').max(300).optional(),
  weight_kg: z.coerce.number().positive('Weight must be above zero').max(149).optional(),
  vaccination_status: z.enum(['up_to_date', 'due_soon', 'overdue', 'unknown']),
  temperament: z.string().trim().max(500).optional().or(z.literal('')),
  dietary_notes: z.string().trim().max(500).optional().or(z.literal('')),
  medical_notes: z.string().trim().max(1000).optional().or(z.literal('')),
});

export const bookingSchema = z.object({
  service_id: z.string().uuid('Choose a service'),
  pet_id: z.string().uuid('Choose a pet'),
  scheduled_at: z.string().min(1, 'Choose a date and time'),
  address: z.string().trim().min(10, 'Enter the full address for the visit').max(300),
  special_instructions: z.string().trim().max(500).optional().or(z.literal('')),
  method: z.enum(['upi_qr', 'razorpay', 'cash']),
});

export const fosterSchema = z.object({
  rescue_id: z.string().uuid(),
  home_type: z.enum(['apartment', 'independent_house', 'farm_house', 'other']),
  experience_notes: z.string().trim().min(20, 'Tell us a little more (at least 20 characters)').max(1000),
});

export const b2bSchema = z.object({
  brand_name: z.string().trim().min(2).max(120),
  contact_name: z.string().trim().min(2).max(120),
  contact_email: z.string().trim().email(),
  city: z.enum(CITY_LIST),
  campaign_type: z.string().trim().min(3).max(160),
  budget_inr: z.coerce.number().int().min(0).optional(),
  status: z.enum(['lead', 'active', 'completed']).default('lead'),
});

export const rescueSchema = z.object({
  animal_name: z.string().trim().min(1).max(80),
  species: z.enum(['dog', 'cat', 'other']),
  breed_mix: z.string().trim().max(80).optional().or(z.literal('')),
  age_estimate: z.string().trim().max(60).optional().or(z.literal('')),
  health_status: z.string().trim().max(300).optional().or(z.literal('')),
  city: z.enum(CITY_LIST),
  story: z.string().trim().max(1000).optional().or(z.literal('')),
});

export function firstError(err: z.ZodError) {
  return err.issues[0]?.message ?? 'Please check the form and try again';
}
