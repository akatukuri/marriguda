import { Link } from 'react-router';
import { PageMeta } from '../components/PageMeta/PageMeta';
import { Reveal } from '../components/Reveal/Reveal';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <PageMeta
        title="Page not found"
        description="We couldn’t find that page. Return to Marriguda’s home page."
      />
      <Reveal variant="zoom-in">
        <p className="eyebrow">Nothing to see here</p>
        <h1>We took a wrong turn.</h1>
        <p>That page isn’t here. Let’s find our way back.</p>
        <Link className="button button--primary" to="/">
          Back to home
        </Link>
      </Reveal>
    </section>
  );
}
