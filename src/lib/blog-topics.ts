import type { ComponentType } from 'react';
import { Bone, Building2, Cat, HeartHandshake, MapPin, PawPrint, Home as HomeIcon } from 'lucide-react';
import { slugify } from '@/lib/blog';

export type Topic = {
  /** Matches the Category field on the post in Admin. */
  category: string; slug: string; heading: string; metaTitle: string; description: string; intro: string;
  Icon: ComponentType<{ className?: string }>; tone: string;
  /** Reading order. Posts not named here follow, newest first. */
  order: string[];
};

export const TOPICS: Topic[] = [
  {
    category: 'Dog Care', slug: 'dog-care', heading: 'Dog care', metaTitle: 'Dog Care Guides: Puppies, Vaccines, Food and Health',
    description: 'Dog care guides for Indian homes: bringing a puppy home, vaccination dates, feeding by age, tick prevention and leaving your dog alone.',
    intro: 'Start with the first week at home, then use the vaccination and feeding charts as your puppy grows.',
    Icon: Bone, tone: 'bg-walk-soft text-walk',
    order: ['bringing-puppy-home-first-week', 'puppy-vaccination-schedule-india', 'puppy-feeding-chart-by-age-india', 'deworming-schedule-puppies-kittens-india', 'puppy-toilet-training-flat-india', 'ticks-on-dogs-monsoon-guide-india', 'how-long-can-dog-be-left-alone', 'dog-travel-train-india'],
  },
  {
    category: 'Cat Care', slug: 'cat-care', heading: 'Cat care', metaTitle: 'Cat Care Guides: Kittens, Vaccines and Safe Homes',
    description: 'Cat care guides for Indian flats: settling a new kitten, Tricat and rabies vaccine dates, and making balconies and windows safe.',
    intro: 'Help a new kitten settle in, keep vaccines on track and make your flat safe for a curious cat.',
    Icon: Cat, tone: 'bg-groom-soft text-groom',
    order: ['bringing-kitten-home-first-week', 'kitten-vaccination-schedule-india', 'kitten-litter-training-guide', 'cat-proof-balcony-windows-india'],
  },
  {
    category: 'Pet Safety & Rescue', slug: 'pet-safety-rescue', heading: 'Safety and rescue', metaTitle: 'Pet Safety, First Aid, Society Rules and Rescue',
    description: 'Bite and heatstroke first aid, calming pets during fireworks, pet rules in Indian apartments, and how short-term fostering helps rescued animals.',
    intro: 'What to do in an emergency, and how you can help an animal that needs a safe place to stay.',
    Icon: HeartHandshake, tone: 'bg-aasra-soft text-aasra',
    order: ['dog-cat-bite-first-aid-india', 'help-injured-street-dog-india', 'dog-heatstroke-signs-first-aid-india', 'keep-dogs-cats-calm-fireworks-india', 'pet-rules-apartments-societies-india', 'what-is-short-term-pet-fostering-aasra-ghar-india'],
  },
  {
    category: 'Pet Sitting & Walking', slug: 'pet-sitting-walking', heading: 'Sitting and walking', metaTitle: 'Pet Sitting and Dog Walking Advice',
    description: 'How to choose a dog walker or pet sitter in India, what to ask before you book, and how to prepare your home before a trip.',
    intro: 'Choose the right person, ask the right questions and leave your pet in good hands.',
    Icon: HomeIcon, tone: 'bg-sit-soft text-sit',
    order: ['questions-before-hiring-dog-walker-pet-sitter-india', 'pet-sitter-prep-checklist-traveling-without-pet'],
  },
  {
    category: 'City Guides', slug: 'city-guides', heading: 'City guides', metaTitle: 'City Pet Guides: Dog Licences, Rules and Local Care',
    description: 'Dog licence rules in Mumbai, Delhi NCR, Chennai, Hyderabad and Pune, plus winter smog care and moving to a new city with a pet.',
    intro: 'Licence rules, local weather and moving home, explained city by city.',
    Icon: Building2, tone: 'bg-sit-soft text-sit',
    order: ['dog-licence-india-city-wise', 'delhi-smog-pets-winter-care', 'dog-licence-delhi-gurugram-noida', 'dog-licence-mumbai-bmc', 'dog-licence-chennai-gcc', 'dog-licence-hyderabad-ghmc', 'dog-licence-pune-pmc', 'moving-city-with-pet-india'],
  },
  {
    category: 'Bengaluru Pet Care', slug: 'bengaluru', heading: 'Bengaluru guides', metaTitle: 'Bengaluru Pet Care Guides by Neighbourhood',
    description: 'Local pet care guides for Bengaluru: dog walking and pet sitting in HSR Layout, Koramangala, Whitefield and Sarjapur Road, plus monthly costs.',
    intro: 'Costs, comparisons and local advice for pet parents across the city.',
    Icon: MapPin, tone: 'bg-brand-soft text-brand-dark',
    order: ['dog-licence-bangalore', 'monthly-cost-of-dog-bangalore', 'dog-walker-pet-sitter-cost-bangalore', 'pet-sitting-vs-boarding-bangalore'],
  },
];

/** A category typed in Admin that is not in the list above still gets its own page. */
export function topicFor(category: string): Topic {
  return TOPICS.find((t) => t.category === category) ?? {
    category, slug: slugify(category), heading: category === 'General' ? 'More pet care advice' : category,
    metaTitle: `${category === 'General' ? 'Pet Care' : category} Guides`, description: `${category === 'General' ? 'Pet care' : category} guides and practical advice for pet parents in India, from the Petixa team.`,
    intro: 'Practical advice from the Petixa team.', Icon: PawPrint, tone: 'bg-sunken text-ink', order: [],
  };
}

export const topicHref = (t: Topic) => `/blog/topic/${t.slug}`;

/** Groups posts by topic: known topics first in the order above, then any others. */
export function groupByTopic<P extends { slug: string; category: string }>(posts: P[]) {
  const rest = [...new Set(posts.map((p) => p.category))].filter((c) => !TOPICS.some((t) => t.category === c)).sort();
  return [...TOPICS, ...rest.map(topicFor)]
    .map((topic) => {
      const rank = (s: string) => { const i = topic.order.indexOf(s); return i < 0 ? topic.order.length : i; };
      return { topic, posts: posts.filter((p) => p.category === topic.category).sort((a, b) => rank(a.slug) - rank(b.slug)) };
    })
    .filter((g) => g.posts.length > 0);
}

/** The three guides shown first on the blog. Missing ones are skipped. */
export const START_HERE = ['puppy-vaccination-schedule-india', 'bringing-kitten-home-first-week', 'dog-cat-bite-first-aid-india'];
