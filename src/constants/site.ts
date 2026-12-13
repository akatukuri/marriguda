export const site = {
  name: 'Marriguda',
  tagline: 'A place to slow down',
  description: 'A village of open skies, living traditions and warm welcomes.',
  email: 'hello@marriguda.example',
  phone: '+91 00000 00000',
  address: 'Marriguda, Telangana, India',
  mapQuery: 'Marriguda, Telangana, India',
} as const;

export const navItems = [
  { label: 'About', to: '/about-village' },
  { label: 'News & Updates', to: '/news-updates' },
  { label: 'NRI', to: '/nri-contributions' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Tourism', to: '/tourism' },
  { label: 'Farmers Corner', to: '/farmers-corner' },
  { label: 'Grama Bharathi', to: '/grama-bharathi' },
] as const;

export const pagePaths = [
  '/',
  '/about-village',
  '/history',
  '/grama-bharathi',
  '/tourism',
  '/farmers-corner',
  '/nri-contributions',
  '/news-updates',
  '/faq',
  '/contact',
  '/about',
  '/attractions',
  '/culture',
  '/events',
  '/gallery',
  '/services',
  '/projects',
  '/nri',
  '/grama-bharathi',
  '/contact',
] as const;
