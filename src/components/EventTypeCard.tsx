import { Link } from "react-router-dom";
import type { EventType } from "../data/events";

interface Props {
  event: EventType;
  index: number;
}

export default function EventTypeCard({ event, index }: Props) {
  return (
    <Link
      to={`/${event.slug}`}
      className="glass rounded-2xl p-6 text-left transition-all duration-300 hover:scale-[1.02] block no-underline fade-in"
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: "both" }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: event.color }}
            />
            <span className="text-text-muted text-sm font-medium">
              {event.duration} min
            </span>
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            {event.title}
          </h3>
          <p className="text-text-secondary text-sm">{event.description}</p>
        </div>
        <div className="text-text-muted ml-4 mt-1">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
