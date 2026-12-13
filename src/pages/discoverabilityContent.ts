import type { PageFaq, RelatedPage } from '../components/PageDiscoverability/PageDiscoverability';

type DiscoverabilityContent = {
  faqs: readonly PageFaq[];
  relatedPages: readonly RelatedPage[];
};

export const gramaBharathiDiscovery = {
  faqs: [
    {
      question: 'What is Grama Bharathi in Marriguda?',
      answer:
        'Grama Bharathi describes itself as a volunteer initiative that began in Marriguda in 1999 to support rural communities. Its published history describes local education and student-care work.',
    },
    {
      question: 'When was Acharya Nagarjuna Balura Awasam established?',
      answer:
        'Grama Bharathi’s published history gives 23 September 2007 as the establishment date in Marriguda. Check with the organization for current activities and services.',
    },
  ],
  relatedPages: [
    { label: 'Village history', to: '/history' },
    { label: 'About Marriguda village', to: '/about-village' },
    { label: 'Contact the village team', to: '/contact' },
  ],
} satisfies DiscoverabilityContent;

export const nriDiscovery = {
  faqs: [
    {
      question: 'How can Marriguda NRIs get involved in village development?',
      answer:
        'Use the registration form on this page to share your interests and ways you may be able to contribute. The form sends an enquiry; it does not create a donation or project commitment.',
    },
    {
      question: 'Are the NRI contribution profiles and impact figures verified?',
      answer:
        'Some profiles and figures on this page are explicitly marked as placeholders or sample statistics. Confirm names, contributions and impact with the village committee before relying on or republishing them.',
    },
  ],
  relatedPages: [
    { label: 'Grama Bharathi', to: '/grama-bharathi' },
    { label: 'Community news & updates', to: '/news-updates' },
    { label: 'Contact the village team', to: '/contact' },
  ],
} satisfies DiscoverabilityContent;

export const contactDiscovery = {
  faqs: [
    {
      question: 'How can I contact the Marriguda village team?',
      answer:
        'Use the contact form on this page to send a message. The email address and phone number shown here are sample values and should not be treated as verified contacts.',
    },
    {
      question: 'Can I share a village story, update or visitor question?',
      answer:
        'Yes. Use the form to share a question, a source-linked update or a story. Include relevant dates and context, and make sure you have permission to share any photographs or personal information.',
    },
  ],
  relatedPages: [
    { label: 'About Marriguda village', to: '/about-village' },
    { label: 'News & updates', to: '/news-updates' },
    { label: 'Frequently asked questions', to: '/faq' },
  ],
} satisfies DiscoverabilityContent;

export const faqDiscovery = {
  faqs: [
    {
      question: 'Where is Marriguda located?',
      answer:
        'Marriguda is a village in Marriguda mandal, Devarakonda revenue division, Nalgonda district, Telangana, India.',
    },
    {
      question: 'Where can I find official village and agriculture information?',
      answer:
        'Use the official Nalgonda district, Census of India and Telangana department resources linked from the relevant village profile and Farmers Corner pages. Confirm current details with the responsible office.',
    },
    {
      question: 'How can I get in touch with the village team?',
      answer:
        'Send a message using the contact form. The email address and phone number currently displayed on this starter site are sample values, not verified contacts.',
    },
  ],
  relatedPages: [
    { label: 'About Marriguda village', to: '/about-village' },
    { label: 'Farmers Corner', to: '/farmers-corner' },
    { label: 'Contact the village team', to: '/contact' },
  ],
} satisfies DiscoverabilityContent;
