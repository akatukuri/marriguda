import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { Link } from 'react-router';
import type { VillageEvent } from '../../types/content';

export function EventCard({ item }: { item: VillageEvent }) {
  return (
    <article className="event-card">
      <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
      <div className="event-card__body">
        <span className="eyebrow">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="event-card__footer">
          <span>
            <CalendarDays size={15} aria-hidden="true" />
            {item.dateLabel}
          </span>
          <Link to="/events" aria-label={`More about ${item.title}`}>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}
