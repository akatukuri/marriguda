import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Droplets,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Landmark,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Sprout,
  Sun,
  UsersRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router';
import { PageMeta } from '../components/PageMeta/PageMeta';
import {
  PageBreadcrumbs,
  PageRelatedContent,
} from '../components/PageDiscoverability/PageDiscoverability';
import { GalleryCarousel } from '../components/GalleryCarousel/GalleryCarousel';
import { ParallaxImage } from '../components/ParallaxImage/ParallaxImage';
import { Reveal } from '../components/Reveal/Reveal';
import gramaBharathiImage from '../assets/grama_bharathi/grama_bharathi.jpg';
import { galleryShowcaseSlides } from '../features/gallery/content';
import styles from './GramaBharathiPage.module.scss';
import { gramaBharathiDiscovery } from './discoverabilityContent';

const pageTitle = 'Grama Bharathi Marriguda | Community, Culture & Village Vision';
const pageDescription =
  'Discover Grama Bharathi in Marriguda: its community mission, the Acharya Nagarjuna Balura Awasam, village development priorities and ways to participate.';

const organizationHome = 'https://marriguda.weebly.com/';
const organizationDetails = 'https://marriguda.weebly.com/objects.html';

type Initiative = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const visionItems: Initiative[] = [
  {
    icon: Sprout,
    title: 'Sustainable development',
    description:
      'Care for shared resources and build progress that serves residents for generations.',
  },
  {
    icon: BookOpen,
    title: 'Education for all',
    description: 'Help every child learn, grow in confidence and find a path to opportunity.',
  },
  {
    icon: Leaf,
    title: 'Clean and green',
    description:
      'Bring neighbours together for cleaner streets, tree planting and water stewardship.',
  },
  {
    icon: Lightbulb,
    title: 'A connected village',
    description:
      'Make digital information and public services easier for every household to reach.',
  },
];

const documentedWork: Initiative[] = [
  {
    icon: GraduationCap,
    title: 'Learning and student care',
    description:
      'The organization’s published history describes the Acharya Nagarjuna Balura Awasam as providing education alongside food, clothing and shelter for children in need.',
  },
  {
    icon: UsersRound,
    title: 'Skills and wellbeing',
    description:
      'Its account also describes a stitching centre, free tuition, yoga and health check-up camps. Confirm which activities are currently available before referring families.',
  },
  {
    icon: Leaf,
    title: 'Learning through agriculture',
    description:
      'The organization’s page describes growing fruits, flowers and vegetables at the campus and introducing children to agriculture and nutrition.',
  },
  {
    icon: HeartHandshake,
    title: 'Culture and community',
    description:
      'The Awasam account describes celebrating cultural and national occasions with students through music, yoga, arts and other activities.',
  },
];

const welfareGroups: Initiative[] = [
  {
    icon: HeartHandshake,
    title: 'Women and self-help groups',
    description:
      'Ask the Grama Panchayat or relevant department about current livelihood, health and group-support programmes.',
  },
  {
    icon: Lightbulb,
    title: 'Youth and skills',
    description:
      'Check with official local offices for current training, career guidance, apprenticeships and digital learning opportunities.',
  },
  {
    icon: Sprout,
    title: 'Farmers and rural livelihoods',
    description:
      'Confirm seasonal agricultural support, water programmes and eligibility with the responsible agriculture or revenue office.',
  },
  {
    icon: HandHeart,
    title: 'Older adults and families needing support',
    description:
      'For pensions, essential services or assistance, contact the Panchayat or the appropriate government office for current criteria.',
  },
];

const participationItems: Initiative[] = [
  {
    icon: Landmark,
    title: 'Take part in Gram Sabha',
    description:
      'Attend announced meetings, listen to local priorities and share practical suggestions.',
  },
  {
    icon: Leaf,
    title: 'Care for the village',
    description:
      'Join cleanliness drives, tree planting and activities that protect common spaces.',
  },
  {
    icon: BookOpen,
    title: 'Share time and knowledge',
    description: 'Volunteer to mentor students, support learning or contribute a useful skill.',
  },
];

const roadmapItems: Initiative[] = [
  {
    icon: Sun,
    title: 'Renewable energy',
    description: 'Explore feasible clean-energy options for public facilities and community needs.',
  },
  {
    icon: GraduationCap,
    title: 'Stronger learning spaces',
    description: 'Work toward accessible classrooms, digital learning and support for students.',
  },
  {
    icon: Droplets,
    title: 'Water-wise Marriguda',
    description: 'Prioritise conservation, local water stewardship and resilient agriculture.',
  },
  {
    icon: ShieldCheck,
    title: 'Digital public services',
    description: 'Make trustworthy service information, applications and updates easier to find.',
  },
];

type InitiativeGridProps = Readonly<{
  items: readonly Initiative[];
  variant?: 'cream' | 'white';
}>;

function InitiativeGrid({ items, variant = 'cream' }: InitiativeGridProps) {
  return (
    <div
      className={`${styles.initiativeGrid} ${variant === 'white' ? styles.initiativeGridWhite : ''}`}
    >
      {items.map(({ icon: Icon, title, description }, index) => (
        <Reveal key={title} delay={index * 0.055} variant={index % 2 === 0 ? 'fade-up' : 'zoom-in'}>
          <article className={styles.initiativeCard}>
            <span className={styles.initiativeIcon}>
              <Icon size={21} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function GramaBharathiPage() {
  return (
    <div className={styles.page}>
      <PageMeta title={pageTitle} description={pageDescription} />
      <PageBreadcrumbs
        title={pageTitle}
        description={pageDescription}
        faqs={gramaBharathiDiscovery.faqs}
      />

      <section className={`page-hero ${styles.banner}`} aria-labelledby="grama-bharathi-hero-title">
        <ParallaxImage
          src={gramaBharathiImage}
          alt="Grama Bharathi community members gathered outdoors"
          fetchPriority="high"
          parallax={false}
        />
        <div className="page-hero__shade" />
        <div className="container page-hero__content">
          <Reveal variant="fade-up">
            <p className="eyebrow eyebrow--light">Community · Marriguda</p>
            <h1 className="hero-heading" id="grama-bharathi-hero-title">
              Grama Bharathi: a village grows together.
            </h1>
            <p>
              A volunteer spirit rooted in Marriguda, with a shared commitment to opportunity,
              education and community wellbeing.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.about} id="about-grama-bharathi">
        <div className={`container ${styles.aboutGrid}`}>
          <Reveal>
            <p className={styles.eyebrow}>A community movement</p>
            <h2>About Grama Bharathi</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className={styles.aboutCopy}>
              <p>
                The Grama Bharathi organization describes itself as a volunteer initiative that
                began in Marriguda in 1999 to support rural communities and strengthen opportunity
                for villagers. One of its best-known local efforts is the Acharya Nagarjuna Balura
                Awasam, established in Marriguda on 23 September 2007 to support children from
                economically difficult circumstances.
              </p>
              <p>
                Rural development is strongest when residents, families, local institutions,
                volunteers and public services work together. Education, health, safe water,
                livelihoods, culture and care for shared places all contribute to a village where
                people can thrive.
              </p>
              <a
                className={styles.inlineLink}
                href={organizationHome}
                target="_blank"
                rel="noreferrer"
              >
                Read Grama Bharathi’s published history <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.vision} aria-labelledby="vision-title">
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>A shared direction</p>
              <h2 id="vision-title">The vision for Marriguda</h2>
              <p>
                A hopeful future is built through practical, inclusive steps and the participation
                of the whole community.
              </p>
            </div>
          </Reveal>
          <InitiativeGrid items={visionItems} variant="white" />
        </div>
      </section>

      <section className={styles.heritage}>
        <div className={`container ${styles.heritageGrid}`}>
          <Reveal className={styles.heritageCarousel} variant="zoom-in">
            <GalleryCarousel
              slides={galleryShowcaseSlides}
              label="Marriguda heritage and community highlights"
              variant="featured"
              controlsClassName={styles.heritageCarouselControls}
              showContent={false}
            />
          </Reveal>
          <Reveal>
            <p className={styles.eyebrow}>Heritage &amp; culture</p>
            <h2>Traditions that bring neighbours together</h2>
            <p>
              Marriguda’s heritage lives in the stories residents carry, the customs families
              preserve and the occasions people celebrate together. Grama Bharathi’s published
              account describes students taking part in cultural and national celebrations through
              music, yoga, arts and other activities.
            </p>
            <p>
              This section welcomes locally verified memories, photographs and festival details. Add
              dates, names and historical claims only after checking them with residents or
              community records, so the village’s story is shared with care and accuracy.
            </p>
            <Link className={styles.inlineLink} to="/history">
              Explore village heritage <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className={styles.development} id="documented-work">
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>Community work and village priorities</p>
              <h2>Development that reaches everyday life</h2>
              <p>
                The organization’s website describes work at the Awasam. Broader village
                improvements below are shared priorities, not claims that projects are complete.
              </p>
            </div>
          </Reveal>
          <InitiativeGrid items={documentedWork} />
          <Reveal>
            <div className={styles.priorityBand}>
              <span className={styles.priorityIcon}>
                <Droplets size={22} />
              </span>
              <div>
                <p className={styles.eyebrow}>Village-wide priorities</p>
                <h3>Build the essentials together</h3>
                <p>
                  Reliable roads, safe drinking water, sanitation, strong schools, accessible
                  healthcare, agricultural support and helpful digital public services are important
                  goals for a thriving village.
                </p>
              </div>
              <Link to="/projects" className={styles.inlineLink}>
                See community projects <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
          <p className={styles.sourceNote}>
            Activities in the cards are described on Grama Bharathi’s published pages; their current
            status should be confirmed with the organization.
          </p>
        </div>
      </section>

      <section className={styles.welfare}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>Government schemes &amp; welfare</p>
              <h2>Helping residents find the right support</h2>
              <p>
                Scheme names, benefits and eligibility can change. Residents should confirm current
                information with the Grama Panchayat and the responsible government department
                before applying.
              </p>
            </div>
          </Reveal>
          <InitiativeGrid items={welfareGroups} variant="white" />
          <p className={styles.welfareNote}>
            <ShieldCheck size={17} /> This page is a community information guide; it does not
            process applications or guarantee eligibility.
          </p>
        </div>
      </section>

      <section className={styles.participation}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>Your village, your voice</p>
              <h2>Citizen participation makes progress lasting</h2>
              <p>
                Every resident can contribute time, ideas, skills or care for the places and people
                Marriguda shares.
              </p>
            </div>
          </Reveal>
          <InitiativeGrid items={participationItems} />
          <Reveal>
            <div className={styles.participationCta}>
              <div>
                <UsersRound size={24} />
                <p>Take part. Share an idea. Help a neighbour.</p>
              </div>
              <Link className="button button--primary" to="/contact">
                Volunteer or get in touch <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.achievements}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>Achievements &amp; shared pride</p>
              <h2>Recognising effort, learning and care</h2>
              <p>
                These historical details are reported on Grama Bharathi’s published website. The
                source does not give dates for every achievement, so confirm details before treating
                them as current.
              </p>
            </div>
          </Reveal>
          <div className={styles.achievementGrid}>
            <Reveal>
              <article className={styles.achievementCard}>
                <span className={styles.achievementYear}>1999</span>
                <h3>A volunteer effort begins</h3>
                <p>
                  The organization’s home page says Grama Bharathi began in Marriguda to support
                  rural development and villagers.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.07}>
              <article className={styles.achievementCard}>
                <span className={styles.achievementYear}>2007</span>
                <h3>Balura Awasam established</h3>
                <p>
                  The published history dates the Awasam’s start to 23 September 2007 and says it
                  began with ten students.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.14}>
              <article className={styles.achievementCard}>
                <span className={styles.achievementYear}>Student recognition</span>
                <h3>Learning beyond the classroom</h3>
                <p>
                  An older organization page reports district-level Bhagavad Gita chanting
                  placements and a national fourth-place result. The year is not stated.
                </p>
              </article>
            </Reveal>
          </div>
          <p className={styles.sourceNote}>
            The organization’s details page also gives a student count that may be historical. We
            have not presented it as current enrollment.{' '}
            <a href={organizationDetails} target="_blank" rel="noreferrer">
              Check the published details <ArrowUpRight size={14} />
            </a>
          </p>
        </div>
      </section>

      <section className={styles.roadmap} id="future-roadmap">
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>Looking ahead</p>
              <h2>A future shaped by the community</h2>
              <p>
                These are forward-looking ideas for discussion and planning—not announced or funded
                projects.
              </p>
            </div>
          </Reveal>
          <InitiativeGrid items={roadmapItems} variant="white" />
        </div>
      </section>

      <section className={styles.closing}>
        <div className="container">
          <Reveal className={styles.closingCard}>
            <span className={styles.closingMark}>
              <Sprout size={30} />
            </span>
            <p className={styles.eyebrow}>Grama Bharathi · Marriguda</p>
            <h2>Strong Villages, Strong Nation.</h2>
            <p>
              Every act of learning, service and participation helps Marriguda move forward. Let’s
              build a village where every generation can belong, contribute and flourish.
            </p>
            <Link className="button button--primary" to="/contact">
              Be part of the journey <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>
      <PageRelatedContent
        faqs={gramaBharathiDiscovery.faqs}
        relatedPages={gramaBharathiDiscovery.relatedPages}
      />
    </div>
  );
}
