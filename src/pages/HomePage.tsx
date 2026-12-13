import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenCheck,
  HandHeart,
  Landmark,
  Map,
  MapPin,
  School,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router';
import { apiRequest } from '../services/http';
import {
  attractions as fallbackAttractions,
  faqs,
  villageEvents as fallbackEvents,
} from '../features/home/content';
import type { Attraction, VillageEvent } from '../types/content';
import { PageMeta } from '../components/PageMeta/PageMeta';
import { GalleryCarousel } from '../components/GalleryCarousel/GalleryCarousel';
import { Reveal } from '../components/Reveal/Reveal';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { AttractionCard } from '../components/Cards/AttractionCard';
import { EventCard } from '../components/Cards/EventCard';
import { Stats } from '../components/Stats/Stats';
import { galleryShowcaseSlides } from '../features/gallery/content';
import madhuReddyPhoto from '../assets/grama_bharathi/madhu-reddy.jpeg';
import rrrTeaser from './RrrUpdateTeaser.module.scss';
import styles from './HomePage.module.scss';

type Collection<T> = { data: T[] };

type Contribution = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const contributions: Contribution[] = [
  {
    title: 'Grama Bharathi',
    description:
      'Donations supporting village development, education, community welfare and social activities.',
    icon: BookOpenCheck,
  },
  {
    title: 'Shivalayam',
    description:
      'Support for temple renovation, maintenance, spiritual activities and community gatherings.',
    icon: Landmark,
  },
  {
    title: 'Government High School',
    description:
      'Contributions toward school infrastructure, classrooms, learning resources and student welfare.',
    icon: School,
  },
  {
    title: 'Hare Rama Hare Krishna Activities',
    description:
      'Support for spiritual programs, religious events, community service and cultural activities.',
    icon: Sparkles,
  },
  {
    title: 'Support for Families & Village Homes',
    description:
      'Assistance with housing, home improvements and welfare support for families in need.',
    icon: HandHeart,
  },
];

const contributionImpact = [
  'Community Development',
  'Education Support',
  'Temple Development',
  'Social Welfare',
  'NRI Contributions',
];

const mapUrl =
  'https://www.google.com/maps/@16.9413985,78.8576199,1586m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D';

export function HomePage() {
  const attractionQuery = useQuery({
    queryKey: ['public', 'attractions'],
    queryFn: () => apiRequest<Collection<Attraction>>('/public/attractions'),
    select: (result) => result.data,
  });
  const eventQuery = useQuery({
    queryKey: ['public', 'events'],
    queryFn: () => apiRequest<Collection<VillageEvent>>('/public/events'),
    select: (result) => result.data,
  });
  const attractions = attractionQuery.data?.length
    ? attractionQuery.data.slice(0, 3)
    : fallbackAttractions;
  const events = eventQuery.data?.length ? eventQuery.data.slice(0, 2) : fallbackEvents;

  return (
    <>
      <PageMeta
        title="మర్రిగూడ"
        description="Discover the landscapes, heritage and welcoming community of Marriguda."
      />

      <GalleryCarousel
        slides={galleryShowcaseSlides}
        label="Marriguda village gallery highlights"
      />

      <div className={styles.quickLinksWrap}>
        <nav className={styles.quickLinks} aria-label="Quick links">
          <a className={styles.quickLink} href="/about#mandal-villages">
            <span className={styles.quickIcon}>
              <Landmark size={22} aria-hidden="true" />
            </span>
            <span className={styles.quickCopy}>
              <strong>Village directory</strong>
              <span>Find a village panchayat</span>
            </span>
            <ArrowRight className={styles.quickArrow} size={19} aria-hidden="true" />
          </a>
          <a className={styles.quickLink} href={mapUrl} target="_blank" rel="noreferrer">
            <span className={styles.quickIcon}>
              <Map size={22} aria-hidden="true" />
            </span>
            <span className={styles.quickCopy}>
              <strong>Find on the map</strong>
              <span>Get your bearings</span>
            </span>
            <ArrowUpRight className={styles.quickArrow} size={19} aria-hidden="true" />
          </a>
          <a className={styles.quickLink} href="/about#village-profile-title">
            <span className={styles.quickIcon}>
              <BookOpen size={22} aria-hidden="true" />
            </span>
            <span className={styles.quickCopy}>
              <strong>Local resources</strong>
              <span>Useful official links</span>
            </span>
            <ArrowRight className={styles.quickArrow} size={19} aria-hidden="true" />
          </a>
        </nav>
      </div>

      <section className="intro-section" id="discover">
        <div className="container intro-section__grid">
          <Reveal delay={0.1}>
            <div className="intro-section__copy">
              <h2>
                About<em>Marriguda</em>
              </h2>
              <p>
                Marriguda is a prominent village and Mandal headquarters in Nalgonda District,
                Telangana, located approximately 60 km from Hyderabad. Known for its rich cultural
                heritage, agricultural roots, and strong community values, Marriguda serves as an
                important administrative, educational, and social center for the surrounding
                villages. With a village population of around 5,000 residents and a mandal
                population of nearly 39,000 people, agriculture remains the primary occupation, with
                major crops including rice, cotton, jowar, and chilli. The village is also
                recognized for its commitment to education, with several government and private
                schools, colleges, and hostels serving students from across the region. Marriguda is
                home to important public institutions, healthcare facilities, banks, temples, and
                community organizations. The village celebrates traditional festivals such as
                Bathukamma, Dasara, Bonalu, Sankranti, Ganesh Chaturthi, and Diwali with great
                enthusiasm, reflecting the vibrant culture and unity of its people. Despite
                challenges such as water scarcity and fluoride-affected groundwater, Marriguda
                continues to grow and progress through education, agriculture, social service, and
                the support of residents living across India and abroad.
              </p>
              <Link className="text-link" to="/about">
                Meet Marriguda <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
          <Reveal className="intro-section__image" delay={0.15}>
            <img
              src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=84"
              alt="Early sunlight over a quiet countryside landscape"
              loading="lazy"
              decoding="async"
            />
            <span className="image-note">The day begins gently</span>
          </Reveal>
        </div>
      </section>

      <section className={rrrTeaser.section} aria-label="Regional Ring Road update">
        <div className="container">
          <Reveal>
            <Link className={rrrTeaser.card} to="/events#rrr-nalgonda">
              <span className={rrrTeaser.icon}>
                <MapPin size={21} />
              </span>
              <span className={rrrTeaser.copy}>
                <span className={rrrTeaser.eyebrow}>Marriguda infrastructure update</span>
                <strong>
                  Nalgonda district notice names Marriguda in the Southern RRR alignment
                </strong>
                <span>
                  Read what the official listing confirms and how to verify parcel details.
                </span>
              </span>
              <ArrowUpRight className={rrrTeaser.arrow} size={22} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="stats-band" aria-label="A village at a glance">
        <div className="container">
          <Reveal variant="zoom-in">
            <Stats />
          </Reveal>
        </div>
      </section>

      <section className="section-pad attractions-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Make your own way"
              title="A few places to begin"
              description="From open landscapes to familiar village paths, let curiosity lead the way."
            />
          </Reveal>
          <div className="attraction-grid">
            {attractions.map((item, index) => (
              <Reveal
                key={item.slug}
                delay={index * 0.08}
                variant={index % 2 === 0 ? 'slide-left' : 'slide-right'}
              >
                <AttractionCard item={item} />
              </Reveal>
            ))}
          </div>
          <div className="section-link-row">
            <Link className="text-link" to="/attractions">
              See all the village <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="service-strip section-pad">
        <div className={`container ${styles.contributionSection}`}>
          <Reveal>
            <SectionHeading
              eyebrow="Many hands, one hometown"
              title="Proud Contributors of Marriguda"
              description="Recognizing the generous individuals and organizations that helped shape our village development."
            />
          </Reveal>
          <Reveal variant="fade-up">
            <article className={styles.contributorFeature}>
              <div className={styles.contributorPortrait}>
                <img
                  src={madhuReddyPhoto}
                  alt="Madhu Reddy Gummakonda"
                  loading="lazy"
                  decoding="async"
                />
                <p>Madhu Reddy Gummakonda</p>
              </div>
              <div className={styles.contributorContent}>
                <p className="eyebrow">One contributor, many ways to serve</p>
                <h3 id="madhu-reddy-contributions">Madhu Reddy Gummakonda</h3>
                <p className={styles.contributorIntro}>
                  These contributions were donated by Madhu Reddy in support of Marriguda and its
                  people.
                </p>
                <ul className={styles.contributionList}>
                  {contributions.map(({ icon: Icon, title, description }) => (
                    <li key={title}>
                      <span className={styles.contributionListIcon} aria-hidden="true">
                        <Icon size={19} />
                      </span>
                      <span>
                        <strong>{title}</strong>
                        <small>{description}</small>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.contributionImpact}>
                <div className={styles.impactHeading}>
                  <p className="eyebrow">A growing legacy</p>
                  <h3>Impact across Marriguda</h3>
                  <p>Figures will be added after they are confirmed with the community.</p>
                </div>
                <div className={styles.impactGrid}>
                  {contributionImpact.map((label) => (
                    <div className={styles.impactItem} key={label}>
                      <strong aria-label={`${label}: figures to be confirmed`}>—</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="events-section section-pad">
        <div className="container">
          <Reveal>
            <div className="section-title-row">
              <SectionHeading
                eyebrow="Life together"
                title="Gather around"
                description="A little food, a few stories, and good company."
              />
              <Link className="text-link" to="/events">
                All events <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
          <div className="event-grid">
            {events.map((event, index) => (
              <Reveal
                key={event.slug}
                delay={index * 0.1}
                variant={index % 2 === 0 ? 'slide-left' : 'slide-right'}
              >
                <EventCard item={event} />
              </Reveal>
            ))}
          </div>
          <p className="content-note">
            Event names and dates are sample content. Please confirm local listings before
            travelling.
          </p>
        </div>
      </section>

      <section className="gallery-preview section-pad">
        <div className="container">
          <Reveal>
            <div className="section-title-row">
              <SectionHeading eyebrow="Through our eyes" title="Little things worth remembering" />
              <Link className="text-link" to="/gallery">
                Visit the gallery <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
          <div className="gallery-grid">
            <Reveal className="gallery-grid__large" variant="zoom-in">
              <img
                src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=82"
                alt="A quiet mountain lake and open green landscape"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <Reveal delay={0.08} variant="slide-right">
              <img
                src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=82"
                alt="Morning light over a calm rural landscape"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <Reveal delay={0.16} variant="slide-left">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82"
                alt="A path through green countryside"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>
          <p className="content-note">
            Photography shown is illustrative and will be replaced with locally approved images.
          </p>
        </div>
      </section>

      <section className="guest-note-section section-pad">
        <Reveal variant="zoom-in">
          <div className="container guest-note">
            <div className="guest-note__icon">
              <UsersRound size={25} />
            </div>
            <p className="eyebrow">A note for the journey</p>
            <blockquote>
              “The best memories are often the simplest — time outdoors, a welcoming hello, and
              nowhere else you need to be.”
            </blockquote>
            <p className="guest-note__byline">Sample visitor story</p>
          </div>
        </Reveal>
      </section>

      <section className="map-section section-pad">
        <div className="container map-section__grid">
          <Reveal>
            <div>
              <p className="eyebrow">Find your way here</p>
              <h2>
                Take the scenic <em>route.</em>
              </h2>
              <p>
                Come with a little time to spare. The best parts of a village visit rarely need a
                timetable.
              </p>
              <a
                className="text-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Marriguda, Telangana, India')}`}
                target="_blank"
                rel="noreferrer"
              >
                Open directions <ArrowUpRight size={17} />
              </a>
              <p className="content-note">
                Search result is approximate. Confirm the destination and route before travelling.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="map-frame">
              <a
                className="map-frame__link"
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Marriguda map in Google Maps (opens in a new tab)"
              >
                <span className="map-frame__marker" aria-hidden="true">
                  <MapPin size={42} />
                </span>
                <strong className="map-frame__title">Explore Marriguda</strong>
                <span className="map-frame__action">
                  Open the interactive map <ArrowUpRight size={17} aria-hidden="true" />
                </span>
                <span className="map-frame__label">
                  <MapPin size={15} aria-hidden="true" />
                  Marriguda, Telangana
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="faq-section section-pad">
        <div className="container faq-grid">
          <Reveal>
            <SectionHeading
              eyebrow="A few helpful things"
              title="Before you set off"
              description="A little planning leaves more room for the good stuff."
            />
          </Reveal>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 0.06}>
                <details className="faq-item">
                  <summary>
                    {faq.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
