import ProfileCard from "../components/ProfileCard";
import EventTypeCard from "../components/EventTypeCard";
import { eventTypes } from "../data/events";

export default function HomePage() {
  return (
    <div className="max-w-lg mx-auto py-16 px-4">
      <ProfileCard />
      <div className="mt-10 flex flex-col gap-4">
        {eventTypes.map((event, i) => (
          <EventTypeCard key={event.slug} event={event} index={i} />
        ))}
      </div>
    </div>
  );
}
