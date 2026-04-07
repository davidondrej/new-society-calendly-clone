import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { getEvent } from "../data/events";
import BookingForm from "../components/BookingForm";

function formatDisplayDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
  });
}

function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${ampm}`;
}

export default function ConfirmPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const event = getEvent(slug || "");

  const state = location.state as { date: string; time: string } | null;

  if (!event || !state) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center fade-in">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Something went wrong</h2>
        <Link to="/" className="text-accent-cyan hover:underline">Start over</Link>
      </div>
    );
  }

  function handleSubmit(data: { name: string; email: string; notes: string }) {
    navigate("/booked", {
      state: {
        eventTitle: event!.title,
        duration: event!.duration,
        date: state!.date,
        time: state!.time,
        name: data.name,
        email: data.email,
      },
    });
  }

  return (
    <div className="max-w-lg mx-auto py-12 px-4 fade-in">
      <Link to={`/${slug}`} className="text-text-muted hover:text-text-secondary text-sm inline-flex items-center gap-1 mb-8 no-underline transition-colors">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back
      </Link>

      <div className="glass-static rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Confirm your booking</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-muted">Event</span>
            <span className="text-text-primary font-medium">{event.title}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Date</span>
            <span className="text-text-primary font-medium">{formatDisplayDate(state.date)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Time</span>
            <span className="text-text-primary font-medium">{formatTime(state.time)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Duration</span>
            <span className="text-text-primary font-medium">{event.duration} min</span>
          </div>
        </div>
      </div>

      <div className="glass-static rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Your details</h3>
        <BookingForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
