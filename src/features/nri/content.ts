import type { LucideIcon } from 'lucide-react';
import {
  BookOpenCheck,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Lightbulb,
  School,
  UsersRound,
} from 'lucide-react';
import madhuReddyPhoto from '../../assets/grama_bharathi/madhu-reddy.jpeg';

const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export type NriContributor = {
  id: string;
  name: string;
  country: string;
  profession: string;
  contributionArea: string;
  biography: readonly string[];
  sections: readonly {
    title: string;
    points: readonly {
      title: string;
      description: string;
    }[];
  }[];
  photo: string;
  photoAlt: string;
  isSample: boolean;
  sources: readonly NriProfileSource[];
};

export type NriProfileSource = {
  label: string;
  publisher: string;
  summary: string;
  details: readonly string[];
  url: string;
};

export const nriContributors: NriContributor[] = [
  {
    id: 'madhu-reddy-gummakonda',
    name: 'Madhu Reddy Gummakonda',
    country: 'USA',
    profession: 'Entrepreneur, real estate & philanthropist',
    contributionArea: 'Marriguda roots, education, community welfare & Indian arts',
    biography: [
      'Madhu Reddy Gummakonda, also known as Madhusudhan Reddy, is a US-based Non-Resident Indian entrepreneur, real estate and philanthropist originally from Marriguda in Nalgonda district, Telangana.',
    ],
    sections: [
      {
        title: 'Philanthropy & Rural Development in Telangana',
        points: [
          {
            title: 'Grama Bharathi & child welfare',
            description:
              'Grama Bharathi identifies him as a patron and credits him with donating more than 20 acres in Marriguda to support the organization and Acharya Nagarjuna Balura Awasam. The initiative provides shelter, food, education and agricultural learning for children from underprivileged backgrounds.',
          },
          {
            title: 'Education & community support',
            description:
              'His community contributions include higher-education sponsorship for economically disadvantaged students, support for families in need, an ancestral home gifted to the local Gram Panchayat, and land donated to the Nalgonda Blind School.',
          },
          {
            title: 'Spiritual & heritage projects',
            description:
              'In November 2026, he donated 20 acres in Mall, Telangana, for the planned Mayura Kshetram, an eco-friendly campus envisioned with a goshala, gurukula and organic farming. He is also supporting the construction of a Shiva temple in Marriguda.',
          },
        ],
      },
    ],
    photo: madhuReddyPhoto,
    photoAlt: 'Portrait of Marriguda-born NRI contributor Madhu Reddy Gummakonda',
    isSample: false,
    sources: [],
  },
];

export type NriCategory = {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: 'orange' | 'green' | 'blue' | 'gold';
};

export const nriCategories: NriCategory[] = [
  {
    title: 'Education support',
    description: 'Learning resources, scholarships and brighter pathways for students.',
    icon: School,
    tone: 'orange',
  },
  {
    title: 'Healthcare initiatives',
    description: 'Community health, wellbeing and access to essential care.',
    icon: HeartPulse,
    tone: 'green',
  },
  {
    title: 'Infrastructure development',
    description: 'Thoughtful improvements to shared village facilities and spaces.',
    icon: Landmark,
    tone: 'blue',
  },
  {
    title: 'Temple & cultural activities',
    description: 'Celebrating living traditions, local arts and community gatherings.',
    icon: HeartHandshake,
    tone: 'gold',
  },
  {
    title: 'Youth development programs',
    description: 'Mentorship, skills and opportunities for the next generation.',
    icon: Lightbulb,
    tone: 'orange',
  },
  {
    title: 'Community welfare projects',
    description: 'Practical, community-led support for families across Marriguda.',
    icon: UsersRound,
    tone: 'green',
  },
];

export type NriProject = {
  id: string;
  name: string;
  year: string;
  contributor: string;
  impact: string;
  image: string;
  imageAlt: string;
  category: string;
};

export const nriProjects: NriProject[] = [
  {
    id: 'school-project',
    name: 'Project details coming soon',
    year: 'Year to be added',
    contributor: 'Contributor to be confirmed',
    impact: 'Add verified outcomes and the community impact here.',
    image: photo('photo-1509062522246-3755977927d7', 900),
    imageAlt: 'Placeholder image for a future education project',
    category: 'Education',
  },
  {
    id: 'community-project',
    name: 'A community initiative to be shared',
    year: 'Year to be added',
    contributor: 'Contributor to be confirmed',
    impact: 'Project goals and results will be added after verification.',
    image: photo('photo-1593113598332-cd288d649433', 900),
    imageAlt: 'Placeholder image for a future community development project',
    category: 'Community',
  },
  {
    id: 'village-project',
    name: 'More Marriguda stories ahead',
    year: 'Year to be added',
    contributor: 'Contributor to be confirmed',
    impact: 'Share the project’s reach and outcomes once they are confirmed.',
    image: photo('photo-1488521787991-ed7bbaae773c', 900),
    imageAlt: 'Placeholder image for a future village welfare project',
    category: 'Village welfare',
  },
];

export type NriRecognition = {
  id: string;
  name: string;
  country: string;
  contribution: string;
  image: string;
  imageAlt: string;
};

export const nriRecognitions: NriRecognition[] = [
  {
    id: 'recognition-education',
    name: 'Contributor name to be added',
    country: 'Country to be added',
    contribution: 'Recognition for supporting education and opportunity in Marriguda.',
    image: photo('photo-1500648767791-00dcc994a43e', 240),
    imageAlt: 'Sample portrait placeholder for an NRI recognition profile',
  },
  {
    id: 'recognition-culture',
    name: 'Honoree profile coming soon',
    country: 'Country to be added',
    contribution: 'A story of generosity, culture and connection will be shared here.',
    image: photo('photo-1534528741775-53994a69daeb', 240),
    imageAlt: 'Sample portrait placeholder for an NRI recognition profile',
  },
  {
    id: 'recognition-community',
    name: 'Community supporter to be named',
    country: 'Country to be added',
    contribution: 'Add a verified summary of this contribution and its community impact.',
    image: photo('photo-1506794778202-cad84cf45f1d', 240),
    imageAlt: 'Sample portrait placeholder for an NRI recognition profile',
  },
];

export const nriStats = [
  { value: 48, suffix: '+', label: 'NRI contributors' },
  { value: 12, suffix: '', label: 'Countries represented' },
  { value: 23, suffix: '', label: 'Development projects' },
  { value: 620, suffix: '+', label: 'Beneficiary families' },
] as const;

export const participationWays = [
  {
    title: 'Volunteer opportunities',
    description: 'Share your time, experience or specialist skills with a local initiative.',
    icon: HeartHandshake,
  },
  {
    title: 'Sponsorship programs',
    description: 'Help sustain a project, learning opportunity or community event.',
    icon: BookOpenCheck,
  },
  {
    title: 'Village development fund',
    description: 'Explore transparent, community-led ways to support village priorities.',
    icon: Landmark,
  },
  {
    title: 'Mentorship programs',
    description: 'Encourage young people through guidance, networks and shared knowledge.',
    icon: Lightbulb,
  },
];
