import type { ProviderType } from '@/lib/providers';

/** One colour per service, used on tiles, tags and icons across the site. */
export const TYPE_TONE: Record<ProviderType, { chip: string; icon: string; soft: string; text: string }> = {
  dog_walker: { chip: 'tone-walk', icon: 'bg-walk-soft text-walk', soft: 'bg-walk-soft', text: 'text-walk' },
  pet_sitter: { chip: 'tone-sit', icon: 'bg-sit-soft text-sit', soft: 'bg-sit-soft', text: 'text-sit' },
  groomer: { chip: 'tone-groom', icon: 'bg-groom-soft text-groom', soft: 'bg-groom-soft', text: 'text-groom' },
  vet: { chip: 'tone-groom', icon: 'bg-groom-soft text-groom', soft: 'bg-groom-soft', text: 'text-groom' },
};

/** Full-strength colour for each public service page, dark enough for white text. */
export const SOLID: Record<string, string> = {
  'dog-walking': '#0E7468', 'pet-sitting': '#0060A6', 'cat-sitting': '#7B3A93', 'pet-boarding': '#197037',
  'home-vet-visit': '#CF2B1A', 'pet-grooming': '#A81E5B', 'dog-training': '#4A0E14',
};

/** Header colour for the city pages, one per region of India. White text passes on all of them. */
export const REGION_COLOR: Record<string, string> = { South: '#0E7468', West: '#0060A6', North: '#CF2B1A', Central: '#7B3A93', 'East and North-East': '#197037' };
