import { ArrowUpRight } from 'lucide-react';
import { pages } from './content';
import { JsonLd } from '../components/JsonLd/JsonLd';
import { PageMeta } from '../components/PageMeta/PageMeta';
import { Reveal } from '../components/Reveal/Reveal';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { villageEvents } from '../features/home/content';
import { EventCard } from '../components/Cards/EventCard';
import { ParallaxImage } from '../components/ParallaxImage/ParallaxImage';
import { VillageProfile } from '../features/about/VillageProfile';
import {
  PageBreadcrumbs,
  PageRelatedContent,
} from '../components/PageDiscoverability/PageDiscoverability';
import { getCanonicalUrl } from '../utils/seo';

const galleryPhotos = [
  {
    src: 'photo-1470770841072-f978cf4d019e',
    alt: 'A calm lake framed by hills and open sky',
    caption: 'A little room to breathe',
  },
  {
    src: 'photo-1470252649378-9c29740c9fa8',
    alt: 'Soft morning light settling over the land',
    caption: 'The first light',
  },
  {
    src: 'photo-1500530855697-b586d89ba3ee',
    alt: 'A winding path across a wide rural landscape',
    caption: 'Take the longer way',
  },
  {
    src: 'photo-1464822759023-fed622ff2c3b',
    alt: 'Layers of hills disappearing into the distance',
    caption: 'On the horizon',
  },
  {
    src: 'photo-1511795409834-ef04bbd61622',
    alt: 'A shared table set for an outdoor gathering',
    caption: 'Gather around',
  },
];

export function ContentPage({ pageKey }: { pageKey: keyof typeof pages }) {
  const page = pages[pageKey];
  if (!page) throw new Error(`No page content configured for: ${pageKey}`);
  const pageUrl = getCanonicalUrl(window.location.pathname, window.location.origin);
  const touristAttractionStructuredData =
    pageKey === 'attractions'
      ? {
          '@context': 'https://schema.org',
          '@graph': page.highlights.map((highlight, index) => ({
            '@type': 'TouristAttraction',
            '@id': `${pageUrl}#tourist-attraction-${index + 1}`,
            name: highlight.title,
            description: highlight.description,
            url: pageUrl,
            mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
          })),
        }
      : null;

  return (
    <>
      <PageMeta title={page.title} description={page.intro} />
      {touristAttractionStructuredData && <JsonLd data={touristAttractionStructuredData} />}
      {page.faqs && page.relatedPages && (
        <PageBreadcrumbs title={page.title} description={page.intro} faqs={page.faqs} />
      )}
      <section className="page-hero">
        <ParallaxImage src={page.image} alt={page.imageAlt} fetchPriority="high" />
        <div className="page-hero__shade" />
        <div className="container page-hero__content">
          <Reveal variant="fade-up">
            <p className="eyebrow eyebrow--light">{page.eyebrow}</p>
            <h1 className="hero-heading">{page.title}</h1>
            <p>{page.intro}</p>
          </Reveal>
        </div>
      </section>
      {pageKey === 'about' && <VillageProfile />}
      {pageKey !== 'events' && (
        <section className="section-pad content-highlights">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow={pageKey === 'events' ? 'Village happenings' : 'A little to discover'}
                title={
                  pageKey === 'events'
                    ? 'Events, festivals & local notices'
                    : 'Key Officials & Offices of Marriguda'
                }
                description={
                  pageKey === 'events'
                    ? 'Community events and timely updates for residents and visitors.'
                    : undefined
                }
              />
            </Reveal>
            {pageKey === 'gallery' ? (
              <div className="curated-gallery">
                {galleryPhotos.map((photo, index) => (
                  <Reveal
                    key={photo.src}
                    delay={index * 0.05}
                    variant={index % 2 === 0 ? 'zoom-in' : 'fade-up'}
                  >
                    <figure
                      className={`curated-gallery__item${index === 0 ? ' curated-gallery__item--large' : ''}`}
                    >
                      <img
                        src={`https://images.unsplash.com/${photo.src}?auto=format&fit=crop&w=1200&q=82`}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption>{photo.caption}</figcaption>
                    </figure>
                  </Reveal>
                ))}
                <p className="content-note">
                  Photography shown is illustrative. Replace it with images selected and approved
                  by the village community.
                </p>
              </div>
            ) : pageKey === 'events' ? (
              <>
                <div className="event-grid content-events">
                  {villageEvents.map((event, index) => (
                    <Reveal
                      key={event.slug}
                      delay={index * 0.08}
                      variant={index % 2 === 0 ? 'slide-left' : 'slide-right'}
                    >
                      <EventCard item={event} />
                    </Reveal>
                  ))}
                </div>
                <p className="content-note">
                  Event names and dates are sample content. Confirm current information with local
                  organisers.
                </p>
              </>
            ) : (
              <div className="content-card-grid">
                {page.highlights.map((highlight, index) => (
                  <Reveal
                    key={highlight.title}
                    delay={index * 0.08}
                    variant={index % 2 === 0 ? 'fade-up' : 'zoom-in'}
                  >
                    <article className="content-card">
                      <h2>{highlight.title}</h2>
                      <p>{highlight.description}</p>
                      {highlight.link && (
                        <a
                          className="text-link"
                          href={highlight.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {highlight.linkLabel ?? 'Visit official website'}{' '}
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
            {pageKey === 'attractions' && (
              <Reveal className="detail-attractions" variant="slide-left">
                <p className="eyebrow">A few starting points</p>
                <div className="detail-attractions__list">
                  {['open-landscapes', 'village-paths', 'local-life'].map((slug) => (
                    <article id={slug} key={slug}>
                      <h3>{slug.replaceAll('-', ' ')}</h3>
                      <p>
                        Ask locally about access, the best time to visit and how to explore
                        respectfully.
                      </p>
                    </article>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}
      {pageKey !== 'events' && page.faqs && page.relatedPages && (
        <PageRelatedContent faqs={page.faqs} relatedPages={page.relatedPages} />
      )}
    </>
  );
}
