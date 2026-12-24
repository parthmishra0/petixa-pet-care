import type { ProviderType } from '@/lib/providers';

/** Tag and icon classes per service. All services share one calm palette (tailwind.config.ts). */
export const TYPE_TONE: Record<ProviderType, { chip: string; icon: string; soft: string; text: string }> = {
  dog_walker: { chip: 'tone-walk', icon: 'bg-walk-soft text-walk', soft: 'bg-walk-soft', text: 'text-walk' },
  pet_sitter: { chip: 'tone-sit', icon: 'bg-sit-soft text-sit', soft: 'bg-sit-soft', text: 'text-sit' },
  groomer: { chip: 'tone-groom', icon: 'bg-groom-soft text-groom', soft: 'bg-groom-soft', text: 'text-groom' },
  vet: { chip: 'tone-groom', icon: 'bg-groom-soft text-groom', soft: 'bg-groom-soft', text: 'text-groom' },
};
