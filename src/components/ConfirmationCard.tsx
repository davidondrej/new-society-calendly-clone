import { Link } from "react-router-dom";

interface Props {
  eventTitle: string;
  duration: number;
  date: string;
  time: string;
  name: string;
  email: string;
}

function formatDisplayDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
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

export default function ConfirmationCard({
  eventTitle,
  duration,
  date,
  time,
  name,
  email,
}: Props) {
  return (
    <div className="text-center fade-in">
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan mx-auto flex items-center justify-center mb-6">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-text-primary mb-2">You're booked!</h2>
      <p className="text-text-secondary mb-8">
        A confirmation email has been sent to <span className="text-accent-cyan">{email}</span>
      </p>

      <div className="glass-static rounded-2xl p-6 text-left space-y-4 mb-8">
        <Row label="Event" value={eventTitle} />
        <Row label="Duration" value={`${duration} minutes`} />
        <Row label="Date" value={formatDisplayDate(date)} />
        <Row label="Time" value={formatTime(time)} />
        <Row label="Name" value={name} />
        <Row label="Email" value={email} />
      </div>

      <Link
        to="/"
        className="gradient-btn inline-block text-white font-semibold py-3 px-8 rounded-xl text-sm no-underline"
      >
        Back to Home
      </Link>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-text-muted text-sm">{label}</span>
      <span className="text-text-primary text-sm font-medium">{value}</span>
    </div>
  );
}
