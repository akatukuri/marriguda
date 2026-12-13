import { Link, useLocation } from 'react-router';
import { JsonLd } from '../JsonLd/JsonLd';
import { getCanonicalUrl } from '../../utils/seo';

export type PageFaq = {
  question: string;
  answer: string;
};

export type RelatedPage = {
  label: string;
  to: string;
};

type PageDiscoverabilityProps = {
  title: string;
  description: string;
  faqs: readonly PageFaq[];
  relatedPages: readonly RelatedPage[];
};

function getBreadcrumbLabel(pathname: string, title: string) {
  if (pathname === '/') return 'Home';
  return title;
}

function createStructuredData(
  pathname: string,
  title: string,
  description: string,
  faqs: readonly PageFaq[],
) {
  const origin = window.location.origin;
  const pageUrl = getCanonicalUrl(pathname, origin);
  const breadcrumb = [
    { name: 'Home', item: `${origin}/` },
    { name: title, item: pageUrl },
  ];
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumb.map(({ name, item }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item,
      })),
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      description,
      mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function PageBreadcrumbs({
  title,
  description,
  faqs,
}: Pick<PageDiscoverabilityProps, 'title' | 'description' | 'faqs'>) {
  const { pathname } = useLocation();
  const label = getBreadcrumbLabel(pathname, title);
  const structuredData = createStructuredData(pathname, title, description, faqs);

  return (
    <>
      <JsonLd data={structuredData} />
      <nav className="page-breadcrumbs container" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{label}</span>
      </nav>
    </>
  );
}

export function PageRelatedContent({
  faqs,
  relatedPages,
}: Pick<PageDiscoverabilityProps, 'faqs' | 'relatedPages'>) {
  return (
    <>
      {faqs.length > 0 && (
        <section className="section-pad faq-section" aria-labelledby="page-faq-title">
          <div className="container faq-grid">
            <div>
              <p className="eyebrow">Good to know</p>
              <h2 id="page-faq-title">Frequently asked questions</h2>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }) => (
                <details className="faq-item" key={question}>
                  <summary>
                    {question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
      <nav className="section-pad page-related" aria-label="Related Marriguda pages">
        <div className="container">
          <p className="eyebrow">Explore Marriguda</p>
          <ul>
            {relatedPages.map(({ label, to }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
