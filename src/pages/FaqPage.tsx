import { PageMeta } from '../components/PageMeta/PageMeta';
import {
  PageBreadcrumbs,
  PageRelatedContent,
} from '../components/PageDiscoverability/PageDiscoverability';
import { faqDiscovery } from './discoverabilityContent';

const title = 'Marriguda Village FAQs';
const description =
  'Answers to common questions about Marriguda village, official local information, agriculture resources and how to contact the village team.';

export function FaqPage() {
  return (
    <>
      <PageMeta title={title} description={description} />
      <PageBreadcrumbs title={title} description={description} faqs={faqDiscovery.faqs} />
      <section className="page-hero">
        <img
          className="page-hero__image"
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80"
          alt="Open rural landscape beneath a wide sky"
          fetchPriority="high"
          decoding="async"
        />
        <div className="page-hero__shade" />
        <div className="container page-hero__content">
          <p className="eyebrow eyebrow--light">Marriguda, Telangana</p>
          <h1 className="hero-heading">{title}</h1>
          <p>{description}</p>
        </div>
      </section>
      <PageRelatedContent faqs={faqDiscovery.faqs} relatedPages={faqDiscovery.relatedPages} />
    </>
  );
}
