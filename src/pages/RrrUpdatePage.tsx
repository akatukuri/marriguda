import { ArrowRight, ArrowUpRight, FileText, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router';
import { JsonLd } from '../components/JsonLd/JsonLd';
import { Reveal } from '../components/Reveal/Reveal';
import { getCanonicalUrl } from '../utils/seo';
import styles from './RrrUpdatePage.module.scss';

const noticeUrl =
  'https://nalgonda.telangana.gov.in/notice/land-acquisition-nalgonda-district-chandur-division-acquisition-of-lands-for-construction-of-southern-part-of-regional-ring-road-rrr-alignment-passing-through-6/';
const gazetteUrl =
  'https://cdn.s3waas.gov.in/s374071a673307ca7459bcf75fbd024e09/uploads/2026/11/17957739426105.pdf';
const hmdaAlignmentUrl =
  'https://www.hmda.gov.in/proposed-alignment-of-100m-wide-regional-ring-road/';
const landActUrl =
  'https://www.indiacode.nic.in/bitstream/123456789/13035/1/right_to_fair_compensation_act_2013.pdf#page=16';

const faqs = [
  {
    question: 'Which Marriguda lands are listed for the RRR acquisition?',
    answer:
      'The district notice page identifies Marriguda village and mandal, but its linked Gazette is a scanned Telugu PDF. We could not reliably transcribe the survey-number schedule or land extent. Check the complete official schedule with the Nalgonda district administration before drawing conclusions about a parcel.',
  },
  {
    question: 'What dates does the Nalgonda notice page show?',
    answer:
      'The district portal displays Start Date 27 November 2026 and End Date 30 November 2027, and says the page was updated on 27 November 2026. The portal does not explain whether those listing fields are statutory dates, so do not treat them as an objection deadline or legal validity period.',
  },
  {
    question: 'Does the notice confirm a new RRR junction or interchange at Marriguda?',
    answer:
      'No junction location is confirmed by the searchable notice page. Use the official alignment materials for corridor context and obtain current, parcel-specific confirmation from the competent authority before making plans.',
  },
  {
    question: 'Does the RRR notice guarantee higher property values near Marriguda?',
    answer:
      'No. A land-acquisition notice describes a government process; it does not guarantee construction timing, access points, zoning changes, infrastructure delivery or property-price growth.',
  },
];

const sections = [
  {
    id: 'notice-summary',
    eyebrow: 'What the notice says',
    title: 'A Southern Regional Ring Road notice for Marriguda',
    paragraphs: [
      'The Nalgonda district website lists a land-acquisition notice for construction of the Southern Part of the Regional Ring Road (RRR). Its title identifies Chandur Division and says the alignment passes through Marriguda Village and Marriguda Mandal in Nalgonda district, Telangana.',
      'That is the reliable location-level summary available from the searchable district page. It establishes that Marriguda is named in a notice connected with the southern RRR works. It does not, by itself, show the exact route on the ground, the width or area of each parcel, the compensation amount, or a construction schedule.',
    ],
  },
  {
    id: 'nearby-notices',
    eyebrow: 'Wider Nalgonda coverage',
    title: 'Related notices cover other villages too',
    paragraphs: [
      'The Nalgonda land-acquisition notice category also lists separate RRR-related entries for nearby villages, including Metichandapur, Sarampeta, Vattipally, Dhamera Bheemanapally and Bhatlapally. This places the Marriguda notice within a wider district-level infrastructure story and gives residents more official records to follow.',
      'Each village notice has its own location details and land schedule. A survey number, date, extent or legal condition in one notice must not be carried over to another village. Landowners should open the notice that names their own village and match its schedule to their records; the district category page is an index, not a combined acquisition map.',
    ],
  },
  {
    id: 'dates-and-documents',
    eyebrow: 'Dates & documents',
    title: 'Read the portal dates in context',
    paragraphs: [
      'The official notice listing displays a Start Date of 27 November 2026 and an End Date of 30 November 2027. The page also shows that it was last updated on 27 November 2026. These appear as portal listing fields; the page does not define them as the Gazette publication date, a period of legal effect, or the deadline to file an objection.',
      'The linked Gazette is a ten-page scanned Telugu document. Its text could not be extracted reliably, so the notification date visible in the scan, its full legal wording, and its schedules should be checked against a legible official copy. Anyone facing a possible land impact should obtain the complete notice and confirm the dates directly with the district administration.',
    ],
  },
  {
    id: 'survey-numbers',
    eyebrow: 'Land & survey numbers',
    title: 'Parcel impacts need the official schedule',
    paragraphs: [
      'No survey numbers or acquired extent can be responsibly confirmed from the readable portion of the district page. The unavailable schedule matters: a village name alone cannot establish that a particular plot, house, farm, layout or road frontage is affected. It is also not enough to compare a property with a broad alignment map or a broker-shared screenshot.',
      'Landowners should match the official schedule with their survey number, subdivision, village map and current land records. Ask the competent land-acquisition authority or Collectorate for the notification, map and parcel schedule, and keep copies of any representation or acknowledgement. If the complete notice is a preliminary notification under Section 11 of the Right to Fair Compensation and Transparency in Land Acquisition, Rehabilitation and Resettlement Act, 2013, Section 15 describes objections and the Act provides a 60-day period from publication. Confirm the notice section and applicable date in the official document before relying on that period.',
    ],
  },
  {
    id: 'alignment',
    eyebrow: 'RRR alignment context',
    title: 'Use corridor maps for context, not parcel decisions',
    paragraphs: [
      'The notice title connects Marriguda to the Southern Regional Ring Road alignment, but the searchable summary does not specify a chainage, village entry point, junction, interchange or exact centerline. The Hyderabad Metropolitan Development Authority separately publishes proposed 100-metre-wide RRR alignment material. That broader reference can help readers understand the corridor, but it is not a substitute for the village-specific acquisition schedule or a current parcel-level demarcation.',
      'For a property decision, compare only current official maps and signed records. Confirm that map versions match the notification, ask whether the line is proposed or final, and check whether later corrigenda or amendments have been issued. A drawn corridor can change as approvals and detailed surveys progress.',
    ],
  },
  {
    id: 'why-it-matters',
    eyebrow: 'Why local readers should care',
    title: 'A planning signal for households and businesses',
    paragraphs: [
      'For landowners, the immediate task is verification: identify the notified parcel, read the complete schedule and understand the formal process before transferring, developing or contesting land. Do not rely on this summary for legal or compensation advice.',
      'For residents and developers, a road corridor may affect future travel patterns, access, utilities and land-use planning. The notice is useful for tracking public infrastructure in the area, but it does not promise that a road segment will open on a particular date or that a specific site will receive direct access.',
      'For real estate and commercial investors, infrastructure can influence where activity concentrates over time. Outcomes depend on final alignment, junction locations, approvals, supporting roads, land-use rules, delivery dates and demand. Assess those fundamentals and verify title and zoning independently; do not treat a notice as a forecast of appreciation or a recommendation to buy.',
    ],
  },
  {
    id: 'departments',
    eyebrow: 'Authorities & next steps',
    title: 'Confirm responsibility with the official record',
    paragraphs: [
      'The published listing is hosted by the Nalgonda District Administration and names Chandur Division and Marriguda. Its searchable text does not clearly identify the requiring body or the competent land-acquisition officer. We have therefore not attributed this specific acquisition to HMDA or another agency. HMDA’s alignment page is a separate source for proposed corridor material, not proof of which authority issued this village notice.',
      'For an authoritative answer, ask the Collectorate or the officer named in the full Gazette for the notification number, applicable Act and section, requiring body, village map, survey schedule, extent, public-hearing or objection process, and any later corrigendum. Keep the response with your land records.',
    ],
  },
];

export function RrrUpdateArticle() {
  const origin = window.location.origin;
  const pageUrl = getCanonicalUrl('/events', origin);
  const articleUrl = `${pageUrl}#rrr-nalgonda`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        '@id': articleUrl,
        headline: 'RRR Nalgonda: Marriguda Land Acquisition Notice and Updates',
        description:
          'A source-led guide to the Nalgonda district land-acquisition notice for the Southern Regional Ring Road alignment through Marriguda.',
        datePublished: '2026-12-04',
        dateModified: '2026-12-04',
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
        url: articleUrl,
        publisher: { '@id': `${origin}/#village-portal` },
      },
    ],
  };

  return (
    <div className={styles.page} id="rrr-nalgonda">
      <JsonLd data={structuredData} />

      <section className={styles.hero} aria-labelledby="rrr-title">
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/events">News &amp; Updates</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">RRR notice</span>
          </nav>
          <Reveal>
            <p className={styles.kicker}>
              <span /> Telangana infrastructure update
            </p>
            <h2 id="rrr-title" className="hero-heading">
              RRR Nalgonda: Marriguda land acquisition notice
            </h2>
            <p className={styles.lede}>
              A careful guide to the official notice for the Southern Regional Ring Road alignment
              through Marriguda, what the published page confirms, and what landowners still need to
              verify.
            </p>
          </Reveal>
          <div className={styles.heroMeta}>
            <span>
              <MapPin size={16} /> Marriguda, Nalgonda district
            </span>
            <span>
              <FileText size={16} /> District notice updated 27 November 2026
            </span>
          </div>
        </div>
      </section>

      <section className={styles.summarySection} aria-label="Notice at a glance">
        <div className={`container ${styles.summaryGrid}`}>
          <Reveal className={styles.summaryCard}>
            <span className={styles.summaryIcon}>
              <MapPin size={20} />
            </span>
            <div>
              <strong>Location named</strong>
              <span>Marriguda Village &amp; Mandal, Chandur Division, Nalgonda</span>
            </div>
          </Reveal>
          <Reveal className={styles.summaryCard} delay={0.06}>
            <span className={styles.summaryIcon}>
              <FileText size={20} />
            </span>
            <div>
              <strong>Project</strong>
              <span>Southern Part of the Regional Ring Road (RRR)</span>
            </div>
          </Reveal>
          <Reveal className={styles.summaryCard} delay={0.12}>
            <span className={styles.summaryIcon}>
              <ShieldCheck size={20} />
            </span>
            <div>
              <strong>Schedule status</strong>
              <span>Survey numbers and extent not verified from the scan</span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className={`container ${styles.layout}`}>
        <article className={styles.article}>
          <div className={styles.noticeBox}>
            <div className={styles.noticeBoxIcon}>
              <ShieldCheck size={21} />
            </div>
            <div>
              <h3>What is confirmed—and what is not</h3>
              <p>
                The Nalgonda district page names the project and Marriguda. Its linked Gazette is a
                scanned Telugu PDF, so survey numbers, parcel extents and legal deadlines are not
                reproduced here without a legible schedule.
              </p>
            </div>
          </div>

          {sections.map((section, index) => (
            <Reveal key={section.id} delay={index % 2 === 0 ? 0 : 0.04}>
              <section className={styles.articleSection} id={section.id}>
                <p className={styles.eyebrow}>{section.eyebrow}</p>
                <h3>{section.title}</h3>
                {section.id === 'why-it-matters' ? (
                  <>
                    <h4>For landowners</h4>
                    <p>{section.paragraphs[0]}</p>
                    <h4>For residents and developers</h4>
                    <p>{section.paragraphs[1]}</p>
                    <h4>For property and commercial investors</h4>
                    <p>{section.paragraphs[2]}</p>
                  </>
                ) : (
                  section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                )}
              </section>
            </Reveal>
          ))}

          <div className={styles.referencesLayout}>
            <section className={styles.faqSection} aria-labelledby="rrr-faq-title">
              <p className={styles.eyebrow}>Common questions</p>
              <h3 id="rrr-faq-title">Marriguda RRR notice FAQs</h3>
              <div className={styles.faqList}>
                {faqs.map((faq) => (
                  <details key={faq.question} className={styles.faqItem}>
                    <summary>
                      {faq.question}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className={styles.sources} aria-labelledby="rrr-sources-title">
              <p className={styles.eyebrow}>Primary sources</p>
              <h3 id="rrr-sources-title">Check the original records</h3>
              <ul>
                <li>
                  <a href={noticeUrl} target="_blank" rel="noreferrer">
                    Nalgonda District notice page <ArrowUpRight size={15} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://nalgonda.nic.in/notice_category/land-acquisition/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Nalgonda land-acquisition notice index <ArrowUpRight size={15} />
                  </a>
                </li>
                <li>
                  <a href={gazetteUrl} target="_blank" rel="noreferrer">
                    Linked Gazette scan (PDF) <ArrowUpRight size={15} />
                  </a>
                </li>
                <li>
                  <a href={hmdaAlignmentUrl} target="_blank" rel="noreferrer">
                    HMDA proposed RRR alignment materials <ArrowUpRight size={15} />
                  </a>
                </li>
                <li>
                  <a href={landActUrl} target="_blank" rel="noreferrer">
                    India Code: RFCTLARR Act, 2013, Sections 11 and 15 <ArrowUpRight size={15} />
                  </a>
                </li>
              </ul>
              <p className={styles.sourceNote}>
                Portal dates and location are transcribed from the district listing. The Gazette
                scan could not be reliably text-extracted; verify the current signed notice,
                schedule and applicable dates with the authorities before acting.
              </p>
            </section>
          </div>
        </article>

        <aside className={styles.sidebar} aria-label="Related Marriguda information">
          <div className={styles.sidebarCard}>
            <p className={styles.eyebrow}>Explore Marriguda</p>
            <h3>More local context</h3>
            <Link to="/about">
              About the village <ArrowRight size={16} />
            </Link>
            <Link to="/projects">
              Community projects <ArrowRight size={16} />
            </Link>
            <Link to="/contact">
              Contact the village team <ArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.sidebarNote}>
            <FileText size={20} />
            <p>
              For property or compensation decisions, use the complete official record and qualified
              local advice.
            </p>
          </div>
        </aside>
      </div>

      <section className={styles.cta}>
        <div className="container">
          <Reveal className={styles.ctaInner}>
            <div>
              <p className={styles.eyebrow}>Keep the village connected</p>
              <h3>Have an official Marriguda update to share?</h3>
            </div>
            <Link className="button button--primary" to="/contact">
              Contact the village team <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
