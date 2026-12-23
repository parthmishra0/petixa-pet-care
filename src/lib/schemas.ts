import { z } from 'zod';


export const pincode = z.string().trim().regex(/^[1-9][0-9]{5}$/, 'Enter a valid 6-digit PIN code');
const cityName = z.string().trim().min(2, 'Enter your city or town').max(60);
const stateName = z.string().trim().max(60).optional().or(z.literal(''));

export const phone = z
  .string()
  // Accept spaces, dashes, a leading 0 and 91 with or without the plus. Saved as 9876543210 or +919876543210.
  .transform((v) => v.replace(/[\s()-]/g, '').replace(/^0(?=[6-9]\d{9}$)/, '').replace(/^91(?=[6-9]\d{9}$)/, '+91'))
  .pipe(z.string().regex(/^(\+91)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'));

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(1, 'Enter your password'),
});

export const signupSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name').max(80),
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
  phone,
  city: cityName,
});

export const emailSchema = z.object({ email: z.string().trim().email('Enter a valid email') });

export const resetSchema = z
  .object({ password: z.string().min(8, 'Password must be at least 8 characters').max(72), confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: 'Passwords do not match', path: ['confirm'] });

export const onboardingSchema = z.object({
  phone,
  city: cityName,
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
  city: cityName,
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
  city: cityName,
  story: z.string().trim().max(1000).optional().or(z.literal('')),
});

export function firstError(err: z.ZodError) {
  return err.issues[0]?.message ?? 'Please check the form and try again';
}

export const PROVIDER_TYPES = ['pet_sitter', 'dog_walker', 'groomer', 'vet'] as const;
export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

export const providerSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name').max(80),
  provider_type: z.enum(PROVIDER_TYPES, { errorMap: () => ({ message: 'Choose what you offer' }) }),
  pincode,
  state: stateName,
  city: cityName,
  area: z.string().trim().min(2, 'Enter your area or neighbourhood').max(80),
  headline: z.string().trim().max(120, 'Keep the headline under 120 characters').optional(),
  bio: z.string().trim().min(20, 'Tell us a little more about yourself (at least 20 characters)').max(1500),
  experience_years: z.coerce.number({ invalid_type_error: 'Enter your years of experience' }).int().min(0).max(60),
  starting_rate_inr: z.coerce.number({ invalid_type_error: 'Enter your starting rate' }).int().min(50, 'Rate must be at least ₹50').max(100000),
  phone,
  email: z.string().trim().email('Enter a valid email'),
  pet_types: z.enum(['dogs', 'cats', 'both'], { errorMap: () => ({ message: 'Choose which pets you look after' }) }),
  experience_with: z.array(z.enum(['reactive', 'pullers', 'young', 'senior'])).default([]),
  scenario_leash: z.string().trim().min(40, 'Describe your steps for a slipped collar or an aggressive reaction (at least 40 characters)').max(1500),
  scenario_sick: z.string().trim().min(40, 'Describe what you would do if a pet is sick, injured or refuses food (at least 40 characters)').max(1500),
  agrees_id_check: z.literal(true, { errorMap: () => ({ message: 'You must agree to government ID verification' }) }),
  emergency_vet: z.string().trim().min(3, 'Name the nearest emergency vet you know').max(200),
  backup_plan: z.string().trim().min(10, 'Tell us your backup plan if you are unavailable').max(500),
  agrees_no_offleash: z.literal(true, { errorMap: () => ({ message: 'You must agree to never walk dogs off-leash in public' }) }),
  agrees_updates: z.literal(true, { errorMap: () => ({ message: 'You must agree to send regular photo or video updates' }) }),
  agrees_training: z.literal(true, { errorMap: () => ({ message: 'You must confirm you understand the interview and mandatory training steps' }) }),
  reference_note: z.string().trim().max(600).optional(),
  available_days: z.array(z.enum(DAYS)).min(1, 'Choose at least one day you are available'),
  services: z
    .array(
      z.object({
        title: z.string().trim().min(2, 'Name each service').max(80),
        price_inr: z.coerce.number({ invalid_type_error: 'Enter a price for each service' }).int().min(50).max(100000),
        unit: z.string().trim().max(30),
      }),
    )
    .max(5),
});

export const inquirySchema = z.object({
  provider_id: z.string().uuid(),
  name: z.string().trim().min(2, 'Enter your name').max(80),
  phone,
  email: z.string().trim().email('Enter a valid email').optional().or(z.literal('')),
  pincode,
  state: stateName,
  city: cityName,
  locality: z.string().trim().max(80).optional(),
  pet_details: z.string().trim().max(300).optional(),
  preferred_date: z.string().optional(),
  message: z.string().trim().min(5, 'Write a short message for the partner').max(1000),
});

export const appointSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80),
  phone,
  email: z.string().trim().email('Enter a valid email').optional().or(z.literal('')),
  pincode,
  state: stateName,
  city: cityName,
  locality: z.string().trim().max(80).optional(),
  service_needed: z.enum(PROVIDER_TYPES, { errorMap: () => ({ message: 'Choose the service you need' }) }),
  pet_details: z.string().trim().min(2, 'Tell us about your pet').max(300),
  preferred_date: z.string().optional(),
  end_date: z.string().optional(),
  message: z.string().trim().max(1000).optional(),
});

export const aasraApplicationSchema = z
  .object({
    id: z.string().uuid(),
    full_name: z.string().trim().min(2, 'Enter your full name').max(80),
    phone,
    email: z.string().trim().email('Enter a valid email').max(120),
    pincode,
    state: stateName,
    city: cityName,
    area: z.string().trim().min(2, 'Enter your locality or area').max(80),
    home_type: z.enum(['apartment', 'independent_house'], { errorMap: () => ({ message: 'Choose your home type' }) }),
    indoor_space: z.string().trim().min(10, 'Describe the indoor space you could offer (at least 10 characters)').max(800),
    household_consent: z.literal(true, { errorMap: () => ({ message: 'Everyone you live with must agree before you apply' }) }),
    has_pets: z.boolean(),
    pets_note: z.string().trim().max(400).optional(),
    animals: z.enum(['dogs', 'cats', 'both'], { errorMap: () => ({ message: 'Choose which animals you can foster' }) }),
    duration: z.enum(['up_to_1_week', '1_to_2_weeks', '2_to_4_weeks', 'over_1_month'], { errorMap: () => ({ message: 'Choose how long you can host' }) }),
    medical_training: z.boolean(),
    medical_details: z.string().trim().max(600).optional(),
    rescue_experience: z.boolean(),
    rescue_details: z.string().trim().max(800).optional(),
    photo_paths: z.array(z.string()).min(3, 'Add at least 3 photos of your home').max(6, 'You can add up to 6 photos'),
  })
  .superRefine((v, ctx) => {
    if (v.medical_training && !v.medical_details) ctx.addIssue({ code: 'custom', path: ['medical_details'], message: 'Tell us about your medical or first-aid training' });
    if (v.rescue_experience && !v.rescue_details) ctx.addIssue({ code: 'custom', path: ['rescue_details'], message: 'Tell us about your rescue or fostering experience' });
  });

export const EXPERIENCE_WITH = {
  reactive: 'Reactive or anxious pets',
  pullers: 'Strong leash-pullers',
  young: 'Puppies and kittens',
  senior: 'Senior pets',
} as const;

export const rescuerRequestSchema = z.object({
  org_type: z.enum(['ngo', 'independent_rescuer'], { errorMap: () => ({ message: 'Choose whether you are an NGO or an independent rescuer' }) }),
  org_name: z.string().trim().min(2, 'Enter your NGO or rescuer name').max(120),
  contact_name: z.string().trim().min(2, 'Enter the contact person’s name').max(100),
  phone,
  email: z.string().trim().email('Enter a valid email').max(160),
  pincode,
  state: stateName,
  city: cityName,
  area: z.string().trim().max(80).optional(),
  animals: z.enum(['dogs', 'cats', 'both'], { errorMap: () => ({ message: 'Choose which animals need a foster' }) }),
  animal_count: z.coerce.number().int().min(1, 'How many animals need a foster?').max(50),
  days_needed: z.string().trim().min(1, 'How many days do you need?').max(60),
  urgency: z.enum(['urgent', 'this_week', 'flexible']),
  details: z.string().trim().min(10, 'Tell us a little about the animal and its needs (at least 10 characters)').max(1200),
});
