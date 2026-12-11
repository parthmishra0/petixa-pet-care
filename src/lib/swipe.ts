// The four services on the home screen, and the swipe flow behind three of them.

export type SwipeKey = 'pet-sitting' | 'dog-walking' | 'on-call-vet';
export type TileKey = SwipeKey | 'aasra-ghar';

export type SwipeService = {
  key: SwipeKey;
  type: 'pet_sitter' | 'dog_walker' | 'vet';
  title: string;
  short: string;
  blurb: string;
  // Literal Tailwind classes so the build keeps them.
  tile: string;
  ink: string;
  soft: string;
  solid: string;
};

export const SWIPE_SERVICES: Record<SwipeKey, SwipeService> = {
  'pet-sitting': {
    key: 'pet-sitting', type: 'pet_sitter', title: 'Pet sitting', short: 'Sitting',
    blurb: 'A trusted sitter at your home or theirs',
    tile: 'bg-sit-soft text-sit', ink: 'text-sit', soft: 'bg-sit-soft', solid: 'bg-sit',
  },
  'dog-walking': {
    key: 'dog-walking', type: 'dog_walker', title: 'Dog walking', short: 'Walking',
    blurb: 'Daily walks on a leash, with a photo after',
    tile: 'bg-walk-soft text-walk', ink: 'text-walk', soft: 'bg-walk-soft', solid: 'bg-walk',
  },
  'on-call-vet': {
    key: 'on-call-vet', type: 'vet', title: 'On-call vet', short: 'Vet',
    blurb: 'A vet who comes to you or calls you back',
    tile: 'bg-groom-soft text-groom', ink: 'text-groom', soft: 'bg-groom-soft', solid: 'bg-groom',
  },
};

export const TILES: Array<{ key: TileKey; title: string; blurb: string; href: string; tile: string }> = [
  { key: 'pet-sitting', title: 'Pet sitting', blurb: SWIPE_SERVICES['pet-sitting'].blurb, href: '/find/pet-sitting', tile: SWIPE_SERVICES['pet-sitting'].tile },
  { key: 'dog-walking', title: 'Dog walking', blurb: SWIPE_SERVICES['dog-walking'].blurb, href: '/find/dog-walking', tile: SWIPE_SERVICES['dog-walking'].tile },
  { key: 'on-call-vet', title: 'On-call vet', blurb: SWIPE_SERVICES['on-call-vet'].blurb, href: '/find/on-call-vet', tile: SWIPE_SERVICES['on-call-vet'].tile },
  { key: 'aasra-ghar', title: 'Aasra Ghar', blurb: 'Foster or adopt a rescued pet', href: '/aasra-ghar', tile: 'bg-aasra-soft text-aasra' },
];

export type DeckCard = {
  id: string;
  full_name: string;
  area: string;
  city: string;
  headline: string | null;
  bio: string | null;
  experience_years: number;
  starting_rate_inr: number;
  available_days: string[] | null;
  pet_types: string | null;
  photo_url: string | null;
  photos?: string[] | null;
  distance_km: number | null;
  sample?: boolean;
};

const S = (id: string, full_name: string, area: string, headline: string, bio: string, experience_years: number, starting_rate_inr: number, pet_types: string, days: string[]): DeckCard =>
  ({ id, full_name, area, city: 'Sample', headline, bio, experience_years, starting_rate_inr, available_days: days, pet_types, photo_url: null, distance_km: null, sample: true });

const ALL = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const WEEK = ['mon', 'tue', 'wed', 'thu', 'fri'];

// Sample profiles for the guided preview. They are clearly labelled and nothing is sent.
export const SAMPLE_CARDS: Record<SwipeKey, DeckCard[]> = {
  'pet-sitting': [
    S('s-sit-1', 'Sample sitter A', 'Indiranagar', 'Home stays for anxious dogs', 'Has looked after senior dogs and shy rescues for years. Sends a photo every evening.', 4, 600, 'both', ALL),
    S('s-sit-2', 'Sample sitter B', 'Koramangala', 'Cat-only sitter, calm home', 'Two cats of their own. Feeds on your schedule and cleans the litter twice a day.', 2, 450, 'cats', WEEK),
    S('s-sit-3', 'Sample sitter C', 'HSR Layout', 'Weekend and holiday stays', 'Big balcony, no other pets at home. Happy with puppies and medication.', 6, 800, 'dogs', ['fri', 'sat', 'sun']),
  ],
  'dog-walking': [
    S('s-walk-1', 'Sample walker A', 'Bandra West', 'Morning walks, 45 minutes', 'Always on a leash. Walks one dog at a time and shares the route after.', 3, 250, 'dogs', WEEK),
    S('s-walk-2', 'Sample walker B', 'Andheri East', 'Evening walks for big dogs', 'Comfortable with strong pullers and reactive dogs. Carries water and wipes.', 5, 300, 'dogs', ALL),
    S('s-walk-3', 'Sample walker C', 'Powai', 'Puppy potty walks', 'Short, frequent walks for puppies, with notes on what went well.', 1, 200, 'dogs', ['mon', 'wed', 'fri', 'sat']),
  ],
  'on-call-vet': [
    S('s-vet-1', 'Sample vet A', 'Saket', 'Home visits for dogs and cats', 'Vaccinations, check-ups and minor wounds at home. Calls back within the hour.', 8, 700, 'both', ALL),
    S('s-vet-2', 'Sample vet B', 'Dwarka', 'Phone and video advice', 'Helps you decide if a clinic visit is needed and what to do until then.', 5, 400, 'both', ALL),
    S('s-vet-3', 'Sample vet C', 'Vasant Kunj', 'Senior pet care', 'Long-term care for older pets, including blood tests at home.', 12, 900, 'both', WEEK),
  ],
};

export const SLOTS = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
] as const;
