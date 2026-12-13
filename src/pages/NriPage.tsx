import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Globe2, HeartHandshake, Info, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router';
import { JsonLd } from '../components/JsonLd/JsonLd';
import { PageMeta } from '../components/PageMeta/PageMeta';
import {
  PageBreadcrumbs,
  PageRelatedContent,
} from '../components/PageDiscoverability/PageDiscoverability';
import { GalleryCarousel } from '../components/GalleryCarousel/GalleryCarousel';
import type { GalleryCarouselSlide } from '../components/GalleryCarousel/GalleryCarousel';
import { Reveal } from '../components/Reveal/Reveal';
import {
  nriCategories,
  nriContributors,
  nriProjects,
  nriRecognitions,
  participationWays,
} from '../features/nri/content';
import type { NriContributor, NriProfileSource } from '../features/nri/content';
import { NriStats } from '../features/nri/NriStats';
import { nriDiscovery } from './discoverabilityContent';
import { getCanonicalUrl } from '../utils/seo';

const nriPageDescription =
  'Explore the Marriguda NRI Association and Telangana NRI Community, share NRI contributions to Marriguda, and help grow Marriguda Village Development through education, healthcare, culture and community projects.';

const pageTitle = 'NRI Marriguda | Marriguda Village Development';
const pageDescription = `${nriPageDescription} Marriguda NRI Association and Telangana NRI Community.`;

type NriContributorSection = (typeof nriContributors)[number]['sections'][number];

const createContributorSlides = (
  contributor: NriContributor,
  section: NriContributorSection,
): GalleryCarouselSlide[] => {
  const supportingProjects = nriProjects.slice(0, 3);
  if (supportingProjects.length !== 3 || section.points.length < 3) {
    throw new Error(
      'Contributor showcase requires three supporting project images and highlights.',
    );
  }

  return [
    {
      id: `${contributor.id}-profile`,
      image: contributor.photo,
      imageAlt: contributor.photoAlt,
      eyebrow: `${contributor.country} · Featured profile`,
      title: contributor.name,
      description: contributor.contributionArea,
    },
    ...supportingProjects.map((project, index) => {
      const point = section.points[index];
      if (!point) {
        throw new Error(`Contributor highlight ${index + 1} is missing.`);
      }

      return {
        id: `${contributor.id}-${project.id}`,
        image: project.image,
        imageAlt: project.imageAlt,
        eyebrow: `${project.category} · Illustrative image`,
        title: point.title,
        description:
          'Illustrative project image; see the contributor details below for more information.',
      };
    }),
  ];
};

export function NriPage() {
  const [activeProfileSource, setActiveProfileSource] = useState<NriProfileSource | null>(null);
  const [activeContributorSection, setActiveContributorSection] =
    useState<NriContributorSection | null>(null);
  const activeContributor = activeContributorSection
    ? nriContributors.find((person) => person.sections.includes(activeContributorSection))
    : null;
  if (activeContributorSection && !activeContributor) {
    throw new Error('The active contribution section does not belong to a contributor.');
  }
  const sourceDialogRef = useRef<HTMLDialogElement | null>(null);
  const contributorSectionDialogRef = useRef<HTMLDialogElement | null>(null);
  const previousScrollbarGutter = useRef('');
  const openProfileSource = (source: NriProfileSource) => {
    const dialog = sourceDialogRef.current;
    if (!dialog || dialog.open) return;
    const root = document.documentElement;
    previousScrollbarGutter.current = root.style.scrollbarGutter;
    root.style.scrollbarGutter = 'stable';
    setActiveProfileSource(source);
    dialog.showModal();
  };
  const closeProfileSource = () => {
    const dialog = sourceDialogRef.current;
    if (dialog?.open) dialog.close();
    else setActiveProfileSource(null);
  };
  const resetProfileSource = () => {
    document.documentElement.style.scrollbarGutter = previousScrollbarGutter.current;
    setActiveProfileSource(null);
  };
  const openContributorSection = (section: NriContributorSection, trigger: HTMLButtonElement) => {
    const dialog = contributorSectionDialogRef.current;
    if (!dialog || dialog.open) return;
    const triggerBounds = trigger.getBoundingClientRect();
    dialog.style.setProperty('--lollipop-x', `${triggerBounds.left + triggerBounds.width / 2}px`);
    dialog.style.setProperty('--lollipop-y', `${triggerBounds.top + triggerBounds.height / 2}px`);
    const root = document.documentElement;
    previousScrollbarGutter.current = root.style.scrollbarGutter;
    root.style.scrollbarGutter = 'stable';
    setActiveContributorSection(section);
    dialog.showModal();
  };
  const closeContributorSection = () => {
    const dialog = contributorSectionDialogRef.current;
    if (dialog?.open) dialog.close();
    else setActiveContributorSection(null);
  };
  const resetContributorSection = () => {
    document.documentElement.style.scrollbarGutter = previousScrollbarGutter.current;
    setActiveContributorSection(null);
  };
  const origin = window.location.origin;
  const nriPageUrl = getCanonicalUrl('/nri-contributions', origin);
  const personStructuredData = {
    '@context': 'https://schema.org',
    '@graph': nriContributors
      .filter((person) => !person.isSample)
      .map((person) => ({
        '@type': 'Person',
        '@id': `${nriPageUrl}#person-${person.id}`,
        name: person.name,
        url: `${nriPageUrl}#nri-contributor-${person.id}`,
        image: new URL(person.photo, origin).href,
        description: [person.contributionArea, ...person.biography].join(' '),
        jobTitle: person.profession,
        homeLocation: { '@type': 'Place', name: person.country },
        mainEntityOfPage: { '@id': `${nriPageUrl}#webpage` },
      })),
  };

  return (
    <>
      <PageMeta title={pageTitle} description={pageDescription} />
      <JsonLd data={personStructuredData} />
      <PageBreadcrumbs title={pageTitle} description={pageDescription} faqs={nriDiscovery.faqs} />

      <section className="nri-hero" aria-labelledby="nri-title">
        <img
          className="nri-hero__image"
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=82"
          alt="Friends meeting outdoors in a community gathering"
          fetchPriority="high"
          decoding="async"
        />
        <div className="nri-hero__veil" />
        <div className="container nri-hero__layout">
          <Reveal className="nri-hero__copy" variant="fade-up">
            <p className="nri-kicker">
              <Globe2 size={16} /> One village. A world of possibility.
            </p>
            <h1 id="nri-title" className="hero-heading">
              <span className="nri-hero__title-first">Marriguda</span>
              <span className="nri-hero__title-main">NRI Community</span>
            </h1>
            <p className="nri-hero__subtitle">
              Connecting Hearts Across the Globe, Building a Better Marriguda Together
            </p>
          </Reveal>
          <Reveal className="nri-hero__visual-wrap" variant="zoom-in" delay={0.12}>
            <div className="nri-hero__visual">
              <div className="nri-hero__visual-orbit" aria-hidden="true" />
              <div className="nri-hero__visual-mark">
                <Globe2 size={39} strokeWidth={1.4} />
              </div>
              <div className="nri-hero__visual-copy">
                <span>From Marriguda, to everywhere</span>
                <strong>Our roots travel with us.</strong>
              </div>
              <span className="nri-hero__spark nri-hero__spark--one" aria-hidden="true">
                <Sparkles size={19} />
              </span>
              <span className="nri-hero__spark nri-hero__spark--two" aria-hidden="true">
                <HeartHandshake size={20} />
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="about-nri" className="nri-intro section-pad" aria-labelledby="nri-intro-title">
        <div className="container nri-intro__grid">
          <Reveal variant="slide-left">
            <div className="nri-intro__heading">
              <p className="eyebrow">A connection that keeps growing</p>
              <h2 id="nri-intro-title">NRIs Supporting Marriguda’s Growth</h2>
            </div>
          </Reveal>
          <Reveal variant="slide-right">
            <div className="nri-intro__body">
              <p>
                Our NRI community has played an important role in supporting educational, social,
                cultural, and infrastructure development initiatives in Marriguda. Their continued
                connection with the village helps create opportunities for future generations.
              </p>
              <p>
                This space is for the Marriguda NRI Association, friends of the village and every
                person who wants to turn a lasting connection into community-led progress.
              </p>
              <a className="nri-inline-link" href="#participate">
                Find a way to take part <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="nri-stats-section" aria-label="NRI community impact sample statistics">
        <div className="container">
          <Reveal>
            <div className="nri-stats-section__heading">
              <p className="eyebrow eyebrow--light">Many hands, one hometown</p>
              <h2>A community with room to make a difference</h2>
              <p>Sample figures for layout only — replace with verified community data.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} variant="zoom-in">
            <NriStats />
          </Reveal>
        </div>
      </section>

      <section
        id="contributors"
        className="nri-contributors section-pad"
        aria-labelledby="contributors-title"
      >
        <div className="container">
          <Reveal>
            <div className="nri-section-heading">
              <p className="eyebrow">People who bring us closer</p>
              <h2 id="contributors-title">Meet our contributors</h2>
              <p>
                Meet community members whose work keeps Marriguda connected across generations and
                borders.
              </p>
            </div>
          </Reveal>
          <div className="nri-contributor-grid">
            {nriContributors.map((person, index) => (
              <Reveal key={person.id} delay={index * 0.08} variant="fade-up">
                <article className="nri-contributor-card" id={`nri-contributor-${person.id}`}>
                  <div className="nri-contributor-card__photo">
                    <img src={person.photo} alt={person.photoAlt} loading="lazy" decoding="async" />
                    {person.isSample && <span className="nri-sample-tag">Sample profile</span>}
                  </div>
                  <div className="nri-contributor-card__body">
                    <p className="nri-card-eyebrow">
                      {person.country} <span>·</span> {person.profession}
                    </p>
                    <h3>{person.name}</h3>
                    <p className="nri-contributor-card__area">{person.contributionArea}</p>
                    {person.biography.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <div className="nri-contributor-card__sections">
                      {person.sections.map((section) => (
                        <div className="nri-contributor-card__section" key={section.title}>
                          <button
                            className="nri-contributor-card__section-link"
                            type="button"
                            aria-haspopup="dialog"
                            aria-controls="nri-contributor-section-dialog"
                            onClick={(event) =>
                              openContributorSection(section, event.currentTarget)
                            }
                          >
                            {section.title} <ArrowUpRight size={15} aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                    {person.sources.length > 0 && (
                      <section
                        className="nri-contributor-card__sources"
                        aria-label="Profile sources"
                      >
                        <ul>
                          {person.sources.map((source) => (
                            <li key={source.url}>
                              <button
                                className="nri-contributor-card__source-button"
                                type="button"
                                aria-haspopup="dialog"
                                aria-controls="nri-profile-source-dialog"
                                onClick={() => openProfileSource(source)}
                              >
                                {source.label} <Info size={14} aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal variant="zoom-in" delay={0.1}>
              <article className="nri-contributor-invite">
                <span className="nri-icon-bubble">
                  <HeartHandshake size={24} />
                </span>
                <p className="eyebrow">Your story belongs here</p>
                <h3>Make your connection count.</h3>
                <p>Share your skills, your story or an idea for Marriguda’s future.</p>
                <a className="nri-inline-link" href="#nri-register">
                  Contact the committee <ArrowUpRight size={16} />
                </a>
              </article>
            </Reveal>
          </div>
          <dialog
            ref={sourceDialogRef}
            id="nri-profile-source-dialog"
            className="nri-source-dialog"
            aria-labelledby="nri-source-dialog-title"
            aria-describedby="nri-source-dialog-summary"
            onClose={resetProfileSource}
          >
            {activeProfileSource && (
              <div className="nri-source-dialog__content">
                <button
                  className="nri-source-dialog__close"
                  type="button"
                  aria-label="Close source details"
                  onClick={closeProfileSource}
                >
                  <X size={19} aria-hidden="true" />
                </button>
                <p className="eyebrow">{activeProfileSource.publisher}</p>
                <h2 id="nri-source-dialog-title">{activeProfileSource.label}</h2>
                <p id="nri-source-dialog-summary">{activeProfileSource.summary}</p>
                <ul className="nri-source-dialog__details">
                  {activeProfileSource.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <a
                  className="nri-source-dialog__link"
                  href={activeProfileSource.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open original source <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            )}
          </dialog>
          <dialog
            ref={contributorSectionDialogRef}
            id="nri-contributor-section-dialog"
            className="nri-source-dialog nri-contributor-section-dialog"
            aria-labelledby="nri-contributor-section-title"
            onClose={resetContributorSection}
          >
            {activeContributorSection && activeContributor && (
              <div className="nri-source-dialog__content nri-contributor-section-dialog__panel">
                <button
                  className="nri-source-dialog__close"
                  type="button"
                  aria-label="Close contribution details"
                  onClick={closeContributorSection}
                >
                  <X size={19} aria-hidden="true" />
                </button>
                <p className="eyebrow">{activeContributor.country} · Contribution highlights</p>
                <h2 id="nri-contributor-section-title">{activeContributorSection.title}</h2>
                <GalleryCarousel
                  slides={createContributorSlides(activeContributor, activeContributorSection)}
                  label={`${activeContributor.name} contribution gallery`}
                  variant="modal"
                />
                <section
                  className="nri-contributor-section-dialog__profile"
                  id="nri-contributor-section-details"
                  aria-labelledby="nri-contributor-profile-title"
                >
                  <div className="nri-contributor-section-dialog__identity">
                    <img
                      src={activeContributor.photo}
                      alt={activeContributor.photoAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <p className="eyebrow">
                        {activeContributor.country} · {activeContributor.profession}
                      </p>
                      <h3 id="nri-contributor-profile-title">{activeContributor.name}</h3>
                      <p>{activeContributor.contributionArea}</p>
                    </div>
                  </div>
                  <div className="nri-contributor-section-dialog__biography">
                    {activeContributor.biography.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="nri-contributor-section-dialog__highlights">
                    <h3>Achievements & village development activities</h3>
                    <ul className="nri-source-dialog__details nri-contributor-section-dialog__details">
                      {activeContributorSection.points.map((point) => (
                        <li key={point.title}>
                          <strong>{point.title}</strong>
                          <span>{point.description}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>
            )}
          </dialog>
        </div>
      </section>

      <section className="nri-categories section-pad" aria-labelledby="nri-categories-title">
        <div className="container">
          <Reveal>
            <div className="nri-section-heading nri-section-heading--center">
              <p className="eyebrow">Where support can take root</p>
              <h2 id="nri-categories-title">A contribution for every kind of future</h2>
              <p>Explore the areas where NRI support can help local ideas grow.</p>
            </div>
          </Reveal>
          <div className="nri-category-grid">
            {nriCategories.map(({ title, description, icon: Icon, tone }, index) => (
              <Reveal
                key={title}
                delay={index * 0.04}
                variant={index % 2 === 0 ? 'fade-up' : 'zoom-in'}
              >
                <article className={`nri-category-card nri-category-card--${tone}`}>
                  <span className="nri-icon-bubble">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="nri-projects section-pad" aria-labelledby="nri-projects-title">
        <div className="container">
          <Reveal>
            <div className="nri-projects__heading">
              <div className="nri-section-heading">
                <p className="eyebrow">Ideas made tangible</p>
                <h2 id="nri-projects-title">Development projects</h2>
                <p>
                  Project stories, images and impact details will be added as they are confirmed.
                </p>
              </div>
              <span className="nri-sample-note">Project gallery · placeholders</span>
            </div>
          </Reveal>
          <div className="nri-project-grid">
            {nriProjects.map((project, index) => (
              <Reveal
                key={project.id}
                delay={index * 0.08}
                variant={index % 2 === 0 ? 'zoom-in' : 'fade-up'}
              >
                <article className="nri-project-card">
                  <div className="nri-project-card__image">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{project.category}</span>
                  </div>
                  <div className="nri-project-card__body">
                    <p className="nri-card-eyebrow">{project.year}</p>
                    <h3>{project.name}</h3>
                    <p>{project.impact}</p>
                    <div className="nri-project-card__meta">
                      <span>Supported by</span>
                      <strong>{project.contributor}</strong>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="nri-recognition section-pad" aria-labelledby="nri-recognition-title">
        <div className="container">
          <Reveal>
            <div className="nri-recognition__heading">
              <span className="nri-recognition__seal" aria-hidden="true">
                <Sparkles size={25} />
              </span>
              <p className="eyebrow eyebrow--light">With gratitude</p>
              <h2 id="nri-recognition-title">Hall of Appreciation</h2>
              <p>A place to celebrate generosity, partnership and care for home.</p>
            </div>
          </Reveal>
          <div className="nri-recognition-grid">
            {nriRecognitions.map((person, index) => (
              <Reveal key={person.id} delay={index * 0.07} variant="zoom-in">
                <article className="nri-recognition-card">
                  <span className="nri-recognition-card__mark">0{index + 1}</span>
                  <img
                    className="nri-recognition-card__photo"
                    src={person.image}
                    alt={person.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <h3>{person.name}</h3>
                  <p className="nri-recognition-card__country">{person.country}</p>
                  <p>{person.contribution}</p>
                  <span className="nri-sample-tag">Recognition placeholder</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="participate"
        className="nri-participate section-pad"
        aria-labelledby="nri-participate-title"
      >
        <div className="container">
          <Reveal>
            <div className="nri-section-heading">
              <p className="eyebrow">Your roots. Your impact.</p>
              <h2 id="nri-participate-title">Together We Can Build a Better Marriguda</h2>
              <p>There are many ways to stay connected and help good ideas take shape.</p>
            </div>
          </Reveal>
          <div className="nri-participation-grid">
            {participationWays.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 0.05} variant="fade-up">
                <article className="nri-participation-card">
                  <Icon size={22} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal variant="zoom-in">
            <div className="nri-participate-banner">
              <div>
                <p className="eyebrow eyebrow--light">Let’s make a plan together</p>
                <h3>Have a skill, an idea or a little time to share?</h3>
              </div>
              <a className="button button--light" href="#nri-register">
                Start a conversation <ArrowRight size={17} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="nri-register"
        className="nri-register section-pad"
        aria-labelledby="nri-register-title"
      >
        <div className="container nri-register__grid">
          <Reveal variant="slide-left">
            <div className="nri-register__copy">
              <p className="eyebrow">Stay close to home</p>
              <h2 id="nri-register-title">Let’s keep Marriguda connected.</h2>
              <p>
                Interested in supporting Marriguda? Connect with the village committee directly to
                discuss community priorities and ways to get involved.
              </p>
              <div className="nri-register__promise">
                <Globe2 size={20} />
                <p>Built around real connections, local priorities and a shared love for home.</p>
              </div>
              <p className="nri-register__note">
                Contact details are sample values until the village committee confirms them.
              </p>
            </div>
          </Reveal>
          <Reveal variant="slide-right">
            <aside className="nri-register__contact">
              <span className="nri-icon-bubble" aria-hidden="true">
                <HeartHandshake size={24} />
              </span>
              <p className="eyebrow">Connect with the committee</p>
              <h3>Let’s talk about ways to contribute.</h3>
              <p>
                Reach out directly to share your ideas, ask questions or learn about community
                priorities.
              </p>
              <div>
                <Link className="nri-inline-link" to="/contact">
                  Contact Committee <ArrowUpRight size={16} />
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
      <PageRelatedContent faqs={nriDiscovery.faqs} relatedPages={nriDiscovery.relatedPages} />
    </>
  );
}
