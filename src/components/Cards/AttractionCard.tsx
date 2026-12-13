import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import type { Attraction } from '../../types/content';

export function AttractionCard({ item }: { item: Attraction }) {
  return (
    <Link className="attraction-card group" to={`/attractions#${item.slug}`}>
      <div className="attraction-card__image-wrap">
        <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
        <span className="attraction-card__category">{item.category}</span>
      </div>
      <div className="attraction-card__body">
        <div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        <span className="circle-arrow" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </Link>
  );
}
