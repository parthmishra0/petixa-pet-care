export const HOME_TYPES = { apartment: 'Apartment', independent_house: 'Independent house' } as const;
export const FOSTER_DURATIONS = {
  up_to_1_week: 'Up to 1 week',
  '1_to_2_weeks': '1 to 2 weeks',
  '2_to_4_weeks': '2 to 4 weeks',
  over_1_month: 'More than a month',
} as const;
export const FOSTER_ANIMALS = { dogs: 'Dogs', cats: 'Cats', both: 'Dogs and cats' } as const;
export const APP_STATUS = { pending: 'Pending', verified: 'Verified foster', active: 'Active', paused: 'Paused', rejected: 'Rejected' } as const;
export type AppStatus = keyof typeof APP_STATUS;
export const PHOTO_BUCKET = 'aasra-applications';
export const PHOTO_MIN = 3;
export const PHOTO_MAX = 6;
export const PHOTO_MAX_BYTES = 5 * 1024 * 1024;
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const PHOTO_EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
