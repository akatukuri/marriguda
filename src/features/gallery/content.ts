export type GalleryCategory = 'highlights' | 'agriculture' | 'culture' | 'infrastructure';

export type GalleryImage = {
  id: string;
  image: string;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
};

export type GalleryGroup = {
  id: GalleryCategory;
  anchorId: string;
  title: string;
  description: string;
  eyebrow: string;
};

const image = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const galleryGroups: readonly GalleryGroup[] = [
  {
    id: 'highlights',
    anchorId: 'village-highlights',
    title: 'Village Highlights',
    eyebrow: 'Village life, together',
    description:
      'Featured moments from village development, Panchayat activities and the events that bring the community together.',
  },
  {
    id: 'agriculture',
    anchorId: 'agriculture-gallery',
    title: 'Agriculture Gallery',
    eyebrow: 'Rooted in the land',
    description:
      'Farming, crop cultivation, irrigation and the people whose knowledge helps the land thrive.',
  },
  {
    id: 'culture',
    anchorId: 'festivals-culture',
    title: 'Festivals & Culture',
    eyebrow: 'Traditions we share',
    description:
      'Village festivals, cultural celebrations, traditional events and community gatherings.',
  },
  {
    id: 'infrastructure',
    anchorId: 'infrastructure-development',
    title: 'Infrastructure Development',
    eyebrow: 'Building for tomorrow',
    description:
      'Roads and transport, schools, water facilities and the public projects that support daily life.',
  },
];

export const galleryImages: readonly GalleryImage[] = [
  {
    id: 'village-horizon',
    image: image('photo-1470770841072-f978cf4d019e'),
    alt: 'Illustrative village landscape under a wide open sky',
    title: 'A village in every view',
    caption: 'A placeholder for a locally photographed Marriguda landscape.',
    category: 'highlights',
  },
  {
    id: 'community-activities',
    image: image('photo-1517486808906-6ca8b3f04846'),
    alt: 'Illustrative community gathering outdoors',
    title: 'People make a place',
    caption: 'A placeholder for Panchayat activities and community events.',
    category: 'highlights',
  },
  {
    id: 'shared-moments',
    image: image('photo-1529156069898-49953e39b3ac'),
    alt: 'Illustrative group of friends spending time together outside',
    title: 'Better, together',
    caption: 'A placeholder for locally approved village gathering photos.',
    category: 'highlights',
  },
  {
    id: 'community-table',
    image: image('photo-1511795409834-ef04bbd61622'),
    alt: 'Illustrative shared table prepared for a community meal',
    title: 'Gather around',
    caption: 'A placeholder for celebrations and shared community moments.',
    category: 'highlights',
  },
  {
    id: 'rice-cultivation',
    image: image('photo-1648102796336-0a5f2c417770'),
    alt: 'Illustrative farmers planting rice seedlings in a green paddy field',
    title: 'The work of a season',
    caption: 'Illustrative stock photography; replace with a Marriguda farming photo.',
    category: 'agriculture',
  },
  {
    id: 'crop-fields',
    image: image('photo-1464226184884-fa280b87c399'),
    alt: 'Illustrative fresh crops and vegetables',
    title: 'Cultivated with care',
    caption: 'A placeholder for crop cultivation and harvest stories.',
    category: 'agriculture',
  },
  {
    id: 'fields-at-sunrise',
    image: image('photo-1500382017468-9049fed747ef'),
    alt: 'Illustrative green fields in soft morning light',
    title: 'First light on the fields',
    caption: 'A placeholder for local fields and farmer success stories.',
    category: 'agriculture',
  },
  {
    id: 'local-harvest',
    image: image('photo-1488459716781-31db52582fe9'),
    alt: 'Illustrative fresh vegetables gathered for a market',
    title: 'A harvest to share',
    caption: 'A placeholder for produce, irrigation and local farming work.',
    category: 'agriculture',
  },
  {
    id: 'festival-lights',
    image: image('photo-1514525253161-7a46d19cd819'),
    alt: 'Illustrative festival lights glowing at an evening event',
    title: 'A night to remember',
    caption: 'A placeholder for photographs from a locally confirmed festival.',
    category: 'culture',
  },
  {
    id: 'colorful-celebration',
    image: image('photo-1533174072545-7a4b6ad7a6c3'),
    alt: 'Illustrative crowd celebrating together outdoors',
    title: 'Made for celebration',
    caption: 'A placeholder for village celebrations and cultural events.',
    category: 'culture',
  },
  {
    id: 'arts-gathering',
    image: image('photo-1501386761578-eac5c94b800a'),
    alt: 'Illustrative live music event with an audience',
    title: 'A shared rhythm',
    caption: 'A placeholder for local music, arts and traditional performances.',
    category: 'culture',
  },
  {
    id: 'friends-at-festival',
    image: image('photo-1517486808906-6ca8b3f04846'),
    alt: 'Illustrative group enjoying an outdoor community gathering',
    title: 'Together for the occasion',
    caption: 'A placeholder for traditional events and community gatherings.',
    category: 'culture',
  },
  {
    id: 'village-road',
    image: image('photo-1759738102800-0af1fc5cca5e'),
    alt: 'Illustrative paved pathway running through a green village',
    title: 'Paths that bring us closer',
    caption: 'A placeholder for locally photographed roads and transport projects.',
    category: 'infrastructure',
  },
  {
    id: 'school-learning',
    image: image('photo-1509062522246-3755977927d7'),
    alt: 'Illustrative classroom with students learning together',
    title: 'A place to learn',
    caption: 'A placeholder for Marriguda school and education facilities.',
    category: 'infrastructure',
  },
  {
    id: 'village-water',
    image: image('photo-1470770841072-f978cf4d019e'),
    alt: 'Illustrative lake and green landscape representing village water resources',
    title: 'Water for every season',
    caption: 'A placeholder for locally photographed water and irrigation facilities.',
    category: 'infrastructure',
  },
  {
    id: 'community-place',
    image: image('photo-1500530855697-b586d89ba3ee'),
    alt: 'Illustrative path through a quiet rural landscape',
    title: 'Places for everyday life',
    caption: 'A placeholder for public infrastructure and village development projects.',
    category: 'infrastructure',
  },
];

export const galleryShowcaseSlides = galleryGroups.map((group) => {
  const featuredPhoto = galleryImages.find((photo) => photo.category === group.id)!;
  return {
    id: group.id,
    image: featuredPhoto.image.replace('w=1400', 'w=2200'),
    imageAlt: featuredPhoto.alt,
    eyebrow: group.eyebrow,
    title: group.title,
    description: group.description,
  };
});
