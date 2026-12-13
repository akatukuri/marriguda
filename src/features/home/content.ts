import type { Attraction, VillageEvent } from '../../types/content';

const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const attractions: Attraction[] = [
  {
    slug: 'open-landscapes',
    name: 'Open landscapes',
    category: 'Outdoors',
    description: 'Take the long way through fields, shade trees and wide village skies.',
    image: photo('photo-1470770841072-f978cf4d019e'),
    imageAlt: 'Mountain lake and green landscape beneath a soft sky',
  },
  {
    slug: 'village-paths',
    name: 'Village paths',
    category: 'Slow travel',
    description: 'Find a gentler pace along familiar lanes and everyday places.',
    image: photo('photo-1500530855697-b586d89ba3ee'),
    imageAlt: 'A winding path through a green countryside landscape',
  },
  {
    slug: 'local-life',
    name: 'Everyday moments',
    category: 'Community',
    description: 'Meet the people and small traditions that make a place feel like home.',
    image: photo('photo-1470252649378-9c29740c9fa8'),
    imageAlt: 'Warm sunrise over a peaceful landscape',
  },
];

export const villageEvents: VillageEvent[] = [
  {
    slug: 'seasonal-gathering',
    title: 'Seasonal gathering',
    dateLabel: 'Dates to be announced',
    category: 'Community',
    description: 'A chance to share food, music and stories as the season turns.',
    image: photo('photo-1511795409834-ef04bbd61622', 900),
    imageAlt: 'Long outdoor table set for a community celebration',
  },
  {
    slug: 'market-morning',
    title: 'Market morning',
    dateLabel: 'Check local listings',
    category: 'Local life',
    description: 'Meet local makers and discover the things grown and made nearby.',
    image: photo('photo-1488459716781-31db52582fe9', 900),
    imageAlt: 'Fresh seasonal produce arranged at a local market',
  },
];

export const faqs = [
  {
    question: 'When is a good time to visit?',
    answer:
      'Each season has its own pace. Check local weather and event notices before you travel.',
  },
  {
    question: 'How do I get around the village?',
    answer:
      'The village is best explored at a relaxed pace. Ask locally about routes and transport.',
  },
  {
    question: 'Can I take part in a community event?',
    answer:
      'Visitors are welcome at public events. Please check the event listing for current details.',
  },
] as const;
