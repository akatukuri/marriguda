import { useEffect } from 'react';
import { JsonLd } from '../JsonLd/JsonLd';
import { getCanonicalUrl } from '../../utils/seo';

export function PageMeta({ title, description }: { title: string; description: string }) {
  const pageTitle = title === 'మర్రిగూడ' ? title : `${title} | మర్రిగూడ`;
  const origin = window.location.origin;
  const canonicalUrl = getCanonicalUrl(window.location.pathname, origin);
  const organizationId = `${origin}/#village-portal`;
  const governmentId = `${origin}/#marriguda-gram-panchayat`;
  const websiteId = `${origin}/#website`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${origin}/`,
        name: 'Marriguda Village',
        description: 'Community information about Marriguda village in Nalgonda, Telangana.',
        publisher: { '@id': organizationId },
        inLanguage: ['en', 'te'],
      },
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'Marriguda Village Community Portal',
        description: 'A community information website about Marriguda village.',
        url: `${origin}/`,
      },
      {
        '@type': 'GovernmentOrganization',
        '@id': governmentId,
        name: 'Marriguda Gram Panchayat',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Marriguda',
          addressRegion: 'Telangana',
          postalCode: '508245',
          addressCountry: 'IN',
        },
        url: 'https://nalgonda.telangana.gov.in/village-panchayats/',
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description,
        isPartOf: { '@id': websiteId },
        about: { '@id': governmentId },
        inLanguage: 'en',
      },
    ],
  };

  useEffect(() => {
    document.title = pageTitle;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.append(meta);
    }
    meta.content = description;
    for (const property of ['og:title', 'og:description', 'og:url']) {
      let openGraph = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      if (!openGraph) {
        openGraph = document.createElement('meta');
        openGraph.setAttribute('property', property);
        document.head.append(openGraph);
      }
      openGraph.content =
        property === 'og:title'
          ? pageTitle
          : property === 'og:description'
            ? description
            : canonicalUrl;
    }
    for (const name of ['twitter:title', 'twitter:description']) {
      let twitter = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!twitter) {
        twitter = document.createElement('meta');
        twitter.name = name;
        document.head.append(twitter);
      }
      twitter.content = name === 'twitter:title' ? pageTitle : description;
    }
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;
  }, [canonicalUrl, description, pageTitle]);

  return <JsonLd data={structuredData} />;
}
