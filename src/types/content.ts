export type Attraction = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type VillageEvent = {
  slug: string;
  title: string;
  dateLabel: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type PageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  faqs?: { question: string; answer: string }[];
  relatedPages?: { label: string; to: string }[];
  highlights: { title: string; description: string; link?: string; linkLabel?: string }[];
};
