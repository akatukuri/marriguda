import type { PageContent } from '../types/content';
import farmersCornerImage from '../assets/farmers_corner.jpg';

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=84`;

export const pages: Record<string, PageContent> = {
  about: {
    eyebrow: 'A warm welcome',
    title: 'Marriguda Village: About the Village',
    intro:
      'Marriguda invites you to take your time. Wander a little, meet the people who call this place home, and find the beauty in everyday moments.',
    image: image('photo-1500530855697-b586d89ba3ee'),
    imageAlt: 'Open countryside and a quiet path beneath a wide sky',
    faqs: [
      {
        question: 'Where is Marriguda village?',
        answer:
          'Marriguda is in Marriguda mandal, Devarakonda revenue division, Nalgonda district, Telangana, India.',
      },
      {
        question: 'What is the recorded population of Marriguda village?',
        answer:
          'The Census 2011 village directory records a population of 3,603. This is a historical village figure, not a current estimate or the population of the wider mandal.',
      },
    ],
    relatedPages: [
      { label: 'History & heritage', to: '/history' },
      { label: 'Visit Marriguda', to: '/tourism' },
      { label: 'Contact the village team', to: '/contact' },
    ],
    highlights: [
      {
        title: 'Tahsildar (Mandal Revenue Office)',
        description:
          'Sri B. Srinivasulu is the current Tahsildar of Marriguda mandal. The Tahsildar’s office is located in the mandal headquarters at Marriguda village.',
      },
      {
        title: 'Marriguda Police Station',
        description:
          'Sub-Inspector Bolisetti Rambabu is the current officer in charge of Marriguda Police Station.  Station contact: 8712680011 | sho-mrg-nlg@tspolice.gov.in (Near MRO Office, Marriguda to Mall Road, 508245) ',
      },
      {
        title: 'CHC Marriguda (Community Health Centre)',
        description:
          'Dr. Shankar Naik (Medical Superintendent) | chncmarrigudaa@yahoo.com (Nampally Road)',
      },
      {
        title: 'MPDO Office, Marriguda',
        description:
          'Mandal Parishad Development Officer office under Panchayat Raj & Rural Development. The MPDO is responsible for implementing government schemes and development programs in Marriguda mandal.',
      },
      {
        title: 'MEO Office, Marriguda',
        description:
          'Mandal Education Officer office under School Education Department. The MEO is responsible for overseeing educational programs and initiatives in Marriguda mandal.',
      },
      {
        title: 'Agriculture Officer (AO) Office, Marriguda',
        description:
          'Mandal Agriculture Officer office under Agriculture Department. The AO is responsible for providing agricultural support and guidance to farmers in Marriguda mandal.',
      },
    ],
  },
  history: {
    eyebrow: 'History & heritage',
    title: 'History & Heritage of Marriguda Village',
    intro:
      'The story of a village is held in its places, its language and its shared memories. Help us preserve Marriguda’s story by sharing what you know.',
    image: image('photo-1464822759023-fed622ff2c3b'),
    imageAlt: 'Layered hills and mountains in the distance',
    faqs: [
      {
        question: 'Where can I find documented information about Marriguda?',
        answer:
          'The village profile links to Census 2011 directories and Nalgonda district administration records. Historical village stories should be shared with a source or clearly identified as family and community memories.',
      },
      {
        question: 'How can I contribute a Marriguda memory or photograph?',
        answer:
          'Use the contact page to share a story, date, place name or photograph. Please include context and confirm that you have permission to share the material.',
      },
    ],
    relatedPages: [
      { label: 'About Marriguda village', to: '/about-village' },
      { label: 'Grama Bharathi', to: '/grama-bharathi' },
      { label: 'Contact the village team', to: '/contact' },
    ],
    highlights: [
      {
        title: 'Remembered places',
        description:
          'Every lane and gathering place has a story. Local memories help keep those stories alive.',
      },
      {
        title: 'Living heritage',
        description:
          'Customs remain meaningful when they are practiced, taught and welcomed into daily life.',
      },
      {
        title: 'Share a story',
        description:
          'Have a photograph or a memory to contribute? The village would love to hear from you.',
      },
    ],
  },
  attractions: {
    eyebrow: 'See it slowly',
    title: 'Tourism in Marriguda: A Visitor Guide',
    intro:
      'The best way to explore Marriguda is with curiosity and a little unhurried time. Start with the paths, landscapes and everyday places that make village life special.',
    image: image('photo-1470770841072-f978cf4d019e'),
    imageAlt: 'Quiet lake and green hills under an open sky',
    faqs: [
      {
        question: 'What can visitors do in Marriguda?',
        answer:
          'Explore village paths and landscapes at a respectful pace, and ask locally about access, transport and current visitor information. This site does not claim that illustrative images are specific registered attractions.',
      },
      {
        question: 'Should I check anything before travelling?',
        answer:
          'Check local weather, transport and any event or access notices before setting out. Contact the village team for general questions; confirm current arrangements locally.',
      },
    ],
    relatedPages: [
      { label: 'About Marriguda village', to: '/about-village' },
      { label: 'Village history', to: '/history' },
      { label: 'News & updates', to: '/news-updates' },
    ],
    highlights: [
      {
        title: 'Shivannaguda Balancing Reservoir',
        description:
          'The Shivannaguda Balancing Reservoir, popularly known as Cherlagudem Reservoir, is one of the largest and most important water bodies in the region. Built as part of the Dindi Lift Irrigation Scheme, the reservoir stores and distributes water for agriculture and drinking purposes across nearby areas.',
      },
      {
        title: 'Bugga Sri Lakshmi Narasimha Swamy Temple',
        description:
          'A well-known spiritual destination near Ajilapur village. The temple attracts devotees throughout the year and is surrounded by natural rocky landscapes that add to its beauty.',
      },
      {
        title: 'Bugga Waterfalls',
        description:
          'Located near the temple, Bugga Waterfalls is a seasonal attraction best visited during the monsoon. Flowing over natural rock formations, it offers a refreshing experience for nature lovers and photography enthusiasts.',
      },
    ],
  },
  culture: {
    eyebrow: 'Culture & traditions',
    title: 'Festivals of Marriguda',
    intro:
      'Marriguda is a vibrant village known for its rich cultural heritage, traditional values and festive celebrations. Festivals bring villagers together and strengthen unity, happiness and harmony. Apart from these major festivals, Marriguda celebrates many other religious, cultural and traditional occasions with equal passion. Marriguda — a village of rich traditions, vibrant celebrations and everlasting togetherness.',
    image: image('photo-1511795409834-ef04bbd61622'),
    imageAlt: 'A shared outdoor table set for a gathering',
    highlights: [
      {
        title: 'Dussehra (Vijayadashami)',
        description:
          'People of all ages wear new clothes, participate in traditional prayers and enjoy festive family meals. In the evening, villagers gather for Dandiya and Bathukamma celebrations before proceeding to the sacred Jammi tree near ZPHS for traditional rituals and greetings. Bathukamma is the special attraction of Dussehra in Marriguda.',
      },
      {
        title: 'Diwali (Festival of Lights)',
        description:
          'Villagers decorate homes with traditional lamps, colourful lights and rangoli designs. Families and friends celebrate with fireworks, sweets and festive greetings, illuminating the village with happiness and joy.',
      },
      {
        title: 'Sankranti (Pongal)',
        description:
          'Celebrated over Bhogi, Makara Sankranti and Kanuma, the harvest festival includes sports competitions, Muggu (Rangoli) competitions and traditional games that reflect Marriguda’s agricultural heritage.',
      },
      {
        title: 'Bonalu',
        description:
          'Women offer decorated Bonam pots to Goddess Mahankali and other local deities. The celebration represents Telangana’s cultural identity, spiritual beliefs and traditional sentiments.',
      },
      {
        title: 'Ganesh Chaturthi',
        description:
          'Residents of different colonies install decorated Lord Ganesha idols and organise daily poojas, devotional programmes, Dandiya and cultural activities for nine or eleven days. Ganesh Nimajjanam brings the community together in devotion and unity.',
      },
      {
        title: 'Raksha Bandhan (Rakhi)',
        description:
          'Families reunite to celebrate the bond between brothers and sisters. Sisters tie Rakhi, exchange gifts and express affection and commitment.',
      },
      {
        title: 'Holi (Festival of Colours)',
        description:
          'Villagers visit relatives, friends and neighbours to share colours, sweets and happiness. Holi symbolises friendship, hospitality, togetherness and harmonious relationships.',
      },
    ],
  },
  events: {
    eyebrow: 'Village news & updates',
    title: 'Marriguda Village News & Updates',
    intro:
      'Find community happenings, event notices and important local updates in one place. Confirm dates and official details with the listed organisers and source notices.',
    image: image('photo-1511795409834-ef04bbd61622'),
    imageAlt: 'A table prepared for an outdoor community gathering',
    faqs: [
      {
        question: 'Where can I find Marriguda village news and updates?',
        answer:
          'This page collects community information and source-linked notices. Event dates and names marked as sample content are illustrative; confirm current details with local organisers.',
      },
      {
        question: 'Does the RRR notice identify specific Marriguda land parcels?',
        answer:
          'The linked Nalgonda district listing names Marriguda in a Southern Regional Ring Road notice, but its searchable summary does not establish parcel-level details. Landowners should verify the full official schedule with the competent authority.',
      },
    ],
    relatedPages: [
      { label: 'About Marriguda village', to: '/about-village' },
      { label: 'Farmers Corner', to: '/farmers-corner' },
      { label: 'Contact the village team', to: '/contact' },
    ],
    highlights: [
      {
        title: 'Seasonal gatherings',
        description: 'Mark the changing seasons with food, conversation and time together.',
      },
      {
        title: 'Market mornings',
        description: 'Look out for local produce, handmade finds and a friendly start to the day.',
      },
      {
        title: 'Plan ahead',
        description:
          'Event information on this starter site is illustrative. Confirm dates with local organisers.',
      },
    ],
  },
  gallery: {
    eyebrow: 'Village gallery',
    title: 'A few moments of Marriguda',
    intro:
      'A collection of landscapes, quiet corners and community moments. The photographs shown here are visual placeholders for a locally curated gallery.',
    image: image('photo-1470252649378-9c29740c9fa8'),
    imageAlt: 'Soft morning light over fields and distant hills',
    highlights: [
      { title: 'Morning light', description: 'The day begins softly beneath wide, open skies.' },
      {
        title: 'Paths less hurried',
        description: 'A reminder to take the scenic route and notice what is close at hand.',
      },
      {
        title: 'Everyday beauty',
        description:
          'Small details make a place memorable. Bring a camera, and ask before photographing people.',
      },
    ],
  },
  services: {
    eyebrow: 'Agriculture & farmer services',
    title: 'Farmers Corner: Agriculture Support in Marriguda',
    intro:
      'Find practical starting points for Telangana agriculture, farmer welfare and horticulture programmes. Confirm eligibility, dates and local procedures with the relevant department or Mandal office.',
    image: farmersCornerImage,
    imageAlt: 'Green agricultural field and a working tractor',
    faqs: [
      {
        question: 'Where can Marriguda farmers check Telangana agriculture schemes?',
        answer:
          'Start with the official Telangana Agriculture Department and scheme links on this page. Confirm eligibility, current dates and application steps with the relevant department or Mandal office.',
      },
      {
        question: 'Does this page confirm a farmer’s eligibility for a scheme?',
        answer:
          'No. Programme rules and eligibility can change. Use official scheme guidance and ask the responsible local office to confirm your individual application.',
      },
    ],
    relatedPages: [
      { label: 'About Marriguda village', to: '/about-village' },
      { label: 'News & updates', to: '/news-updates' },
      { label: 'Contact the village team', to: '/contact' },
    ],
    highlights: [
      {
        title: 'Rythu Bharosa',
        description:
          'Telangana’s Rythu Bharosa programme provides financial assistance and access to agricultural resources, helping farmers obtain working capital at the beginning of each crop cycle. It complements schemes such as the crop-loan waiver.',
        link: 'https://rythubharosa.telangana.gov.in/',
        linkLabel: 'Visit Rythu Bharosa',
      },
      {
        title: 'Agriculture Department',
        description:
          'Use the Telangana Agriculture Department portal for official crop, programme, departmental and public-information updates. Farmers should verify seasonal advisories and application procedures locally.',
        link: 'https://agri.telangana.gov.in/',
        linkLabel: 'Visit Agriculture Department',
      },
      {
        title: 'Horticulture & allied support',
        description:
          'The Horticulture Department supports fruit, vegetable, flower and oil-palm activities, farmer field programmes, nurseries and centres of excellence. Its updates include crop demonstrations, farmer melas and horticulture exhibitions.',
        link: 'https://horticulture.tg.nic.in/',
        linkLabel: 'Visit Horticulture Department',
      },
      {
        title: 'Telangana agriculture at a glance',
        description:
          'Agriculture supports around 55% of Telangana’s population across roughly 1.43 crore acres of farmland. State and central welfare schemes continue to support farm livelihoods, while drought management and irrigation access remain important regional issues.',
      },
    ],
  },
  projects: {
    eyebrow: 'Community projects',
    title: 'A village grows when people grow together',
    intro:
      'Community ideas help care for shared places, welcome visitors and build a hopeful future. Discover a project or bring an idea of your own.',
    image: image('photo-1517486808906-6ca8b3f04846'),
    imageAlt: 'People gathering outdoors in warm evening light',
    highlights: [
      {
        title: 'Care for shared places',
        description:
          'Small acts of care can make paths, gathering spaces and village corners better for everyone.',
      },
      {
        title: 'Share local skills',
        description: 'Knowledge and time are powerful contributions to a stronger community.',
      },
      {
        title: 'Bring an idea',
        description: 'Get in touch with a practical idea, a question or an offer to help.',
      },
    ],
  },
};
