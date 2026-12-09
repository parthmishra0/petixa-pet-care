export const HOME_TYPES = { apartment: 'Apartment', independent_house: 'Independent house' } as const;
export const FOSTER_DURATIONS = {
  up_to_1_week: 'Up to 1 week',
  '1_to_2_weeks': '1 to 2 weeks',
  '2_to_4_weeks': '2 to 4 weeks',
  over_1_month: 'More than a month',
} as const;
export const FOSTER_ANIMALS = { dogs: 'Dogs', cats: 'Cats', both: 'Dogs and cats' } as const;
export const APP_STATUS = { pending: 'Pending', verified: 'Verified foster', active: 'Active', paused: 'Paused', rejected: 'Rejected' } as const;
export const ORG_TYPES = { ngo: 'NGO or rescue organisation', independent_rescuer: 'Independent rescuer' } as const;
export const RESCUER_STATUS = { new: 'Received', in_review: 'In review', foster_matched: 'Foster matched', closed: 'Closed' } as const;
export const URGENCY = { urgent: 'Urgent: within 24 hours', this_week: 'This week', flexible: 'Flexible' } as const;
export type AppStatus = keyof typeof APP_STATUS;
export const PHOTO_BUCKET = 'aasra-applications';
export const PHOTO_MIN = 3;
export const PHOTO_MAX = 6;
export const PHOTO_MAX_BYTES = 5 * 1024 * 1024;
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
/** Phone photos are shrunk in the browser before upload, so the raw file may be large. */
export const PHOTO_RAW_MAX_BYTES = 30 * 1024 * 1024;
export const PHOTO_EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
