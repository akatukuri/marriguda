import { Mail, MapPin, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta/PageMeta';
import {
  PageBreadcrumbs,
  PageRelatedContent,
} from '../components/PageDiscoverability/PageDiscoverability';
import { ParallaxImage } from '../components/ParallaxImage/ParallaxImage';
import { Reveal } from '../components/Reveal/Reveal';
import { site } from '../constants/site';
import { contactDiscovery } from './discoverabilityContent';

const pageTitle = 'Contact Marriguda Village';
const pageDescription =
  'Contact the Marriguda village team with a question, visitor enquiry, community update or story to share.';

export function ContactPage() {
  return (
    <>
      <PageMeta title={pageTitle} description={pageDescription} />
      <PageBreadcrumbs
        title={pageTitle}
        description={pageDescription}
        faqs={contactDiscovery.faqs}
      />
      <section className="page-hero page-hero--contact">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=80"
          alt="Early morning light over a quiet countryside landscape"
          fetchPriority="high"
        />
        <div className="page-hero__shade" />
        <div className="container page-hero__content">
          <Reveal variant="fade-up">
            <p className="eyebrow eyebrow--light">We’re glad you’re here</p>
            <h1 className="hero-heading">
              Let’s start
              <br />a conversation.
            </h1>
            <p>Ask a question, share a story or tell us what brings you to Marriguda.</p>
          </Reveal>
        </div>
      </section>
      <section className="section-pad contact-section">
        <div className="container contact-grid">
          <Reveal className="contact-aside" variant="slide-left">
            <p className="eyebrow">Reach out</p>
            <h2>
              We’d love to
              <br />
              <em>hear from you.</em>
            </h2>
            <p>Use the contact details below to reach the village team directly.</p>
            <div className="contact-details">
              <a href={`mailto:${site.email}`}>
                <span>
                  <Mail size={18} />
                </span>
                <span>
                  <small>Email</small>
                  {site.email}
                </span>
              </a>
              <a href={`tel:${site.phone.replaceAll(' ', '')}`}>
                <span>
                  <Phone size={18} />
                </span>
                <span>
                  <small>Phone</small>
                  {site.phone}
                </span>
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <MapPin size={18} />
                </span>
                <span>
                  <small>Find us</small>
                  {site.address}
                </span>
              </a>
            </div>
            <p className="content-note">
              Contact details are sample values. Replace with verified village contacts before
              launch.
            </p>
          </Reveal>
        </div>
      </section>
      <PageRelatedContent
        faqs={contactDiscovery.faqs}
        relatedPages={contactDiscovery.relatedPages}
      />
    </>
  );
}
